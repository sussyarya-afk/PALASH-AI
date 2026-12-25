from datetime import timedelta
from hashlib import sha256
from pathlib import Path
from secrets import token_urlsafe
from tempfile import NamedTemporaryFile
from uuid import UUID

from argon2 import PasswordHasher, Type
from argon2.exceptions import VerificationError
from fastapi import Depends, FastAPI, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import create_engine, delete, select
from sqlalchemy.exc import OperationalError
from sqlalchemy.orm import Session

from config import Settings
from gemini import Gemini
from models import Lesson, Narration, Teacher, TeacherSession, now
from schemas import Edit, Generation, LessonContent, Login, Revision
from routers.classroom import classroom_router


COOKIE = "palash_session"
passwords = PasswordHasher(type=Type.ID)
DUMMY_HASH = passwords.hash(token_urlsafe(32))


def digest(token: str):
    return sha256(token.encode()).hexdigest()


def teacher_json(teacher: Teacher):
    return {"id": teacher.id, "name": teacher.name, "email": teacher.email, "role": "teacher",
            "preferredLanguage": "sat", "createdAt": teacher.created_at.isoformat()}


def lesson_json(lesson: Lesson):
    return {
        "id": lesson.id,
        "authorId": lesson.teacher_id,
        "grade": lesson.grade,
        "domain": lesson.domain,
        "learningOutcomeId": lesson.outcome_id,
        "languageId": lesson.language,
        "revision": lesson.revision,
        "status": "approved" if lesson.approved_revision == lesson.revision else "draft",
        "content": lesson.content,
        "createdAt": lesson.created_at.isoformat(),
        "updatedAt": lesson.updated_at.isoformat(),
    }


def create_app(settings: Settings | None = None, provider=None):
    settings = settings or Settings()
    engine = create_engine(settings.postgres_url(), pool_pre_ping=True, hide_parameters=True) if (
        settings.database_url.get_secret_value()
    ) else None
    provider = provider or Gemini(settings)
    app = FastAPI(title="Palash AI")

    @app.middleware("http")
    async def protect_requests(request: Request, call_next):
        origin = request.headers.get("origin")
        if request.method not in {"GET", "HEAD", "OPTIONS"} and origin and origin != settings.frontend_origin:
            return JSONResponse({"detail": "Request origin is not allowed."}, status_code=403)
        response = await call_next(request)
        if request.url.path.startswith("/api/"):
            response.headers["Cache-Control"] = "no-store"
        return response

    app.add_middleware(CORSMiddleware, allow_origins=[settings.frontend_origin],
                       allow_credentials=True, allow_methods=["GET", "POST", "PATCH", "DELETE"],
                       allow_headers=["Content-Type"])

    @app.exception_handler(OperationalError)
    async def database_unavailable(_request, _exception):
        return JSONResponse({"detail": "The database is unavailable."}, status_code=503)

    @app.exception_handler(RequestValidationError)
    async def invalid_request(_request, exception):
        first = exception.errors()[0]
        field = ".".join(str(part) for part in first["loc"][1:])
        return JSONResponse({"detail": f"{field}: {first['msg']}"}, status_code=422)

    def db_session():
        if engine is None:
            raise HTTPException(503, "DATABASE_URL is not configured on the server.")
        with Session(engine) as db:
            yield db

    @app.get("/api/health", include_in_schema=False)
    def health(db: Session = Depends(db_session)):
        if not settings.gemini_api_key.get_secret_value():
            raise HTTPException(503, "GEMINI_API_KEY is not configured on the server.")
        db.execute(select(Lesson.language).limit(0))
        return {"status": "ready"}

    def current_teacher(request: Request, db: Session = Depends(db_session)):
        token = request.cookies.get(COOKIE)
        if token:
            teacher = db.scalar(
                select(Teacher).join(TeacherSession, TeacherSession.teacher_id == Teacher.id)
                .where(TeacherSession.digest == digest(token), TeacherSession.expires_at > now())
            )
            if teacher:
                return teacher
        raise HTTPException(401, "Sign in to continue.")

    def owned_lesson(db: Session, teacher: Teacher, lesson_id: UUID, lock=False):
        query = select(Lesson).where(
            Lesson.id == str(lesson_id), Lesson.teacher_id == teacher.id, Lesson.language == "sat"
        )
        lesson = db.scalar(query.with_for_update() if lock else query)
        if lesson is None:
            raise HTTPException(404, "Lesson not found.")
        return lesson

    @app.post("/api/auth/login")
    def login(payload: Login, request: Request, response: Response, db: Session = Depends(db_session)):
        teacher = db.scalar(select(Teacher).where(Teacher.email == payload.email.casefold()))
        try:
            passwords.verify(teacher.password_hash if teacher else DUMMY_HASH, payload.password)
        except VerificationError:
            raise HTTPException(401, "Invalid email or password.") from None
        if teacher is None:
            raise HTTPException(401, "Invalid email or password.")
        old_token = request.cookies.get(COOKIE)
        if old_token:
            db.execute(delete(TeacherSession).where(TeacherSession.digest == digest(old_token)))
        db.execute(delete(TeacherSession).where(TeacherSession.expires_at <= now()))
        token = token_urlsafe(32)
        lifetime = timedelta(hours=settings.session_hours)
        db.add(TeacherSession(digest=digest(token), teacher_id=teacher.id, expires_at=now() + lifetime))
        db.commit()
        response.set_cookie(COOKIE, token, max_age=int(lifetime.total_seconds()), httponly=True,
                            secure=settings.session_cookie_secure, samesite="lax", path="/api")
        return teacher_json(teacher)

    @app.post("/api/auth/logout", status_code=204)
    def logout(request: Request, db: Session = Depends(db_session)):
        token = request.cookies.get(COOKIE)
        if token:
            db.execute(delete(TeacherSession).where(TeacherSession.digest == digest(token)))
            db.commit()
        response = Response(status_code=204)
        response.delete_cookie(COOKIE, path="/api", secure=settings.session_cookie_secure,
                               httponly=True, samesite="lax")
        return response

    @app.get("/api/auth/me")
    def me(teacher: Teacher = Depends(current_teacher)):
        return teacher_json(teacher)

    @app.post("/api/lessons/generate", status_code=201)
    def generate(payload: Generation, teacher: Teacher = Depends(current_teacher),
                 db: Session = Depends(db_session)):
        teacher_id = teacher.id
        db.rollback()
        content = provider.generate(payload)
        lesson = Lesson(teacher_id=teacher_id, grade=payload.grade, domain=payload.domain,
                        outcome_id=payload.outcome_id, language=payload.language, content=content.model_dump())
        db.add(lesson)
        db.commit()
        return lesson_json(lesson)

    @app.get("/api/lessons")
    def list_lessons(teacher: Teacher = Depends(current_teacher), db: Session = Depends(db_session)):
        query = (
            select(Lesson)
            .where(Lesson.teacher_id == teacher.id, Lesson.language == "sat")
            .order_by(Lesson.updated_at.desc())
        )
        return [lesson_json(lesson) for lesson in db.scalars(query)]

    @app.get("/api/lessons/{lesson_id}")
    def get_lesson(lesson_id: UUID, teacher: Teacher = Depends(current_teacher),
                   db: Session = Depends(db_session)):
        return lesson_json(owned_lesson(db, teacher, lesson_id))

    @app.patch("/api/lessons/{lesson_id}")
    def edit(lesson_id: UUID, payload: Edit, teacher: Teacher = Depends(current_teacher),
             db: Session = Depends(db_session)):
        lesson = owned_lesson(db, teacher, lesson_id, lock=True)
        if lesson.revision != payload.revision:
            raise HTTPException(409, "This lesson changed. Reload it before editing.")
        lesson.content = payload.content.model_dump()
        lesson.revision += 1
        lesson.approved_revision = None
        lesson.updated_at = now()
        db.commit()
        return lesson_json(lesson)

    @app.post("/api/lessons/{lesson_id}/approve")
    def approve(lesson_id: UUID, payload: Revision, teacher: Teacher = Depends(current_teacher),
                db: Session = Depends(db_session)):
        lesson = owned_lesson(db, teacher, lesson_id, lock=True)
        if lesson.revision != payload.revision:
            raise HTTPException(409, "This lesson changed. Reload it before approving.")
        lesson.approved_revision = lesson.revision
        lesson.updated_at = now()
        db.commit()
        return lesson_json(lesson)

    def narration_path(db, lesson, revision):
        if revision != lesson.revision or lesson.approved_revision != revision:
            raise HTTPException(409, "Approve the current lesson revision before requesting audio.")
        clip = db.get(Narration, (lesson.id, revision))
        path = settings.audio_dir / f"{lesson.id}-{revision}.wav"
        return clip, path

    @app.post("/api/lessons/{lesson_id}/audio")
    def create_audio(lesson_id: UUID, payload: Revision, teacher: Teacher = Depends(current_teacher),
                     db: Session = Depends(db_session)):
        # Lock the lesson while generating to serialize writes and avoid duplicate provider calls.
        lesson = owned_lesson(db, teacher, lesson_id, lock=True)
        clip, path = narration_path(db, lesson, payload.revision)
        if clip is None or not path.is_file():
            audio = provider.narrate(LessonContent.model_validate(lesson.content))
            path.parent.mkdir(parents=True, exist_ok=True)
            with NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
                temp_path = Path(temporary.name)
                try:
                    temporary.write(audio)
                except OSError:
                    temporary.close()
                    temp_path.unlink(missing_ok=True)
                    raise
            try:
                temp_path.replace(path)
            finally:
                temp_path.unlink(missing_ok=True)
            if clip is None:
                db.add(Narration(lesson_id=lesson.id, revision=payload.revision, filename=path.name))
            db.commit()
        return FileResponse(path, media_type="audio/wav")

    @app.get("/api/lessons/{lesson_id}/audio")
    def get_audio(lesson_id: UUID, revision: int, teacher: Teacher = Depends(current_teacher),
                  db: Session = Depends(db_session)):
        lesson = owned_lesson(db, teacher, lesson_id)
        clip, path = narration_path(db, lesson, revision)
        if clip is None or not path.is_file():
            raise HTTPException(404, "Narration has not been generated.")
        return FileResponse(path, media_type="audio/wav")

    app.include_router(classroom_router(db_session, current_teacher, owned_lesson))

    if settings.palash_web_dir:
        web = settings.palash_web_dir.resolve()
        index = web / "index.html"
        if not index.is_file():
            raise RuntimeError("Build the frontend before configuring PALASH_WEB_DIR.")
        for directory in ("assets", "images", "videos"):
            if (web / directory).is_dir():
                app.mount(f"/{directory}", StaticFiles(directory=web / directory), name=directory)

        @app.get("/{path:path}", include_in_schema=False)
        def web_page(path: str):
            if path == "api" or path.startswith("api/"):
                raise HTTPException(404, "API endpoint not found.")
            if path in {"favicon.svg", "icons.svg"} and (web / path).is_file():
                return FileResponse(web / path)
            if Path(path).suffix:
                raise HTTPException(404, "File not found.")
            return FileResponse(index, headers={"Cache-Control": "no-cache"})

    else:
        @app.get("/", include_in_schema=False)
        def frontend_redirect():
            return RedirectResponse(settings.frontend_origin, status_code=307)

    return app


app = create_app()
