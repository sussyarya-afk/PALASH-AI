import os
from pathlib import Path

import pytest
from alembic import command
from alembic.config import Config
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from config import Settings
from main import create_app, passwords
from models import Lesson, Teacher
from schemas import LessonContent


class FakeGemini:
    def __init__(self):
        self.spoken = []

    def generate(self, request):
        assert request.language == "sat"
        return LessonContent(
            title="Counting to five",
            objectives=["Count five objects."],
            steps=["Count each object aloud."],
            activities=["Count five pencils."],
            quiz=[{"question": "How many pencils did you count?", "answer": "Five."}],
        )

    def narrate(self, content):
        self.spoken.append(content.title)
        return b"sample narration"


GENERATION = {
    "grade": 1, "domain": "numeracy", "outcome_id": "sample-1",
    "learning_outcome": "Count five objects.",
}


@pytest.fixture(scope="module")
def database(tmp_path_factory):
    url = os.environ.get("TEST_DATABASE_URL")
    if not url:
        pytest.skip("Set TEST_DATABASE_URL to an isolated PostgreSQL database.")
    settings = Settings(database_url=url, audio_dir=tmp_path_factory.mktemp("narration"))
    engine = create_engine(settings.postgres_url())
    with engine.connect() as connection:
        existing = connection.exec_driver_sql(
            "SELECT tablename FROM pg_tables WHERE schemaname = current_schema() AND tablename LIKE 'palash_%%'"
        ).all()
        if existing:
            pytest.fail("TEST_DATABASE_URL must point to a fresh database without Palash tables.")
    with pytest.MonkeyPatch.context() as patch:
        patch.setenv("DATABASE_URL", url)
        config = Config(str(Path(__file__).resolve().parents[1] / "alembic.ini"))
        command.upgrade(config, "head")
        try:
            with Session(engine) as db:
                for name in ("first", "second"):
                    db.add(Teacher(name=name, email=f"{name}@example.test",
                                   password_hash=passwords.hash("synthetic-test-password")))
                db.commit()
            yield settings
        finally:
            command.downgrade(config, "base")
            with engine.begin() as connection:
                connection.exec_driver_sql("DROP TABLE palash_alembic_version")
            engine.dispose()


def sign_in(client, name="first"):
    return client.post("/api/auth/login", json={
        "email": f"{name}@example.test", "password": "synthetic-test-password",
    })


def test_missing_database_configuration():
    with TestClient(create_app(Settings(database_url=""))) as client:
        result = client.get("/api/auth/me")
        assert result.status_code == 503
        assert "DATABASE_URL" in result.json()["detail"]


def test_api_only_root_redirects_to_development_frontend():
    settings = Settings(database_url="", frontend_origin="http://localhost:5173", palash_web_dir=None)
    with TestClient(create_app(settings)) as client:
        response = client.get("/", follow_redirects=False)
        assert response.status_code == 307
        assert response.headers["location"] == settings.frontend_origin
        assert client.get("/api/missing").status_code == 404


def test_same_origin_web_build_keeps_api_and_assets_separate(tmp_path):
    (tmp_path / "index.html").write_text("<html>Palash release</html>", encoding="utf-8")
    assets = tmp_path / "assets"
    assets.mkdir()
    (assets / "index-test.js").write_text("console.log('palash');", encoding="utf-8")
    settings = Settings(database_url="", palash_web_dir=tmp_path)
    with TestClient(create_app(settings)) as client:
        for path in ("/", "/login", "/lessons/123"):
            response = client.get(path)
            assert response.status_code == 200
            assert "Palash release" in response.text
            assert response.headers["cache-control"] == "no-cache"
        assert "console.log" in client.get("/assets/index-test.js").text
        assert client.get("/assets/missing.js").status_code == 404
        assert client.get("/api/missing").status_code == 404
        assert client.get("/api/health").status_code == 503


def test_login_and_logout(database):
    with TestClient(create_app(database, FakeGemini())) as client:
        assert client.get("/api/auth/me").status_code == 401
        assert client.post("/api/auth/login", json={"email": "first@example.test", "password": "wrong"}).status_code == 401
        login = sign_in(client)
        assert login.status_code == 200
        assert "HttpOnly" in login.headers["set-cookie"]
        assert client.get("/api/auth/me").json()["email"] == "first@example.test"
        cookie = client.cookies.get("palash_session")
        assert client.post("/api/auth/logout", headers={"Origin": "https://other.example"}).status_code == 403
        assert client.post("/api/auth/logout").status_code == 204
        assert client.get("/api/auth/me", headers={"Cookie": f"palash_session={cookie}"}).status_code == 401


def test_draft_review_and_audio_revision(database):
    provider = FakeGemini()
    app = create_app(database, provider)
    with TestClient(app) as teacher, TestClient(app) as other:
        assert sign_in(teacher).status_code == 200
        assert sign_in(other, "second").status_code == 200
        language_error = teacher.post("/api/lessons/generate", json={**GENERATION, "language": "en"})
        assert language_error.status_code == 422
        assert "Only Santali" in language_error.text
        generated = teacher.post("/api/lessons/generate", json=GENERATION)
        assert generated.status_code == 201
        draft = generated.json()
        assert (draft["status"], draft["languageId"], draft["revision"]) == ("draft", "sat", 1)
        assert draft["content"]["quiz"][0]["answer"] == "Five."
        path = f"/api/lessons/{draft['id']}"
        revision = {"revision": 1}
        edit = {**revision, "content": {**draft["content"], "title": "Count five objects"}}
        assert teacher.get("/api/lessons").json()[0]["id"] == draft["id"]
        engine = create_engine(database.postgres_url())
        try:
            with Session(engine) as db:
                legacy = Lesson(
                    teacher_id=draft["authorId"], grade=1, domain="numeracy",
                    outcome_id="legacy", language="en", content=draft["content"],
                )
                db.add(legacy)
                db.commit()
                legacy_id = legacy.id
        finally:
            engine.dispose()
        assert [lesson["id"] for lesson in teacher.get("/api/lessons").json()] == [draft["id"]]
        assert teacher.get(f"/api/lessons/{legacy_id}").status_code == 404
        assert other.get("/api/lessons").json() == []
        assert other.get(path).status_code == 404
        assert other.patch(path, json=edit).status_code == 404
        assert other.post(f"{path}/approve", json=revision).status_code == 404
        assert other.post(f"{path}/audio", json=revision).status_code == 404
        assert other.get(f"{path}/audio?revision=1").status_code == 404
        assert teacher.post(f"{path}/audio", json=revision).status_code == 409
        assert teacher.post(f"{path}/approve", json=revision).json()["status"] == "approved"
        for _ in range(2):
            audio = teacher.post(f"{path}/audio", json=revision)
            assert audio.status_code == 200
            assert audio.headers["content-type"] == "audio/wav"
        assert teacher.get(f"{path}/audio?revision=1").content == audio.content
        assert provider.spoken == ["Counting to five"]
        edited = teacher.patch(path, json=edit).json()
        assert (edited["status"], edited["revision"]) == ("draft", 2)
        assert teacher.patch(path, json=edit).status_code == 409
        assert teacher.get(f"{path}/audio?revision=1").status_code == 409
        assert teacher.post(f"{path}/audio", json={"revision": 2}).status_code == 409
        assert teacher.post(f"{path}/approve", json={"revision": 2}).status_code == 200
        assert teacher.post(f"{path}/audio", json={"revision": 2}).status_code == 200
        assert provider.spoken == ["Counting to five", "Count five objects"]


def test_classroom_isolation(database):
    from sqlalchemy.exc import IntegrityError
    from models import StudentProgress

    app = create_app(database, FakeGemini())
    with TestClient(app) as first, TestClient(app) as second:
        assert sign_in(first).status_code == 200
        assert sign_in(second, "second").status_code == 200
        student = first.post("/api/students", json={"name": "Sample", "grade": 2}).json()
        other_lesson = second.post("/api/lessons/generate", json=GENERATION).json()
        row = {"student_id": student["id"], "outcome_id": "sample-1", "score": 90}
        assert second.post("/api/progress", json=row).status_code == 404
        assert first.post("/api/progress", json=dict(row, lesson_id=other_lesson["id"])).status_code == 404
        assert first.post("/api/progress", json=row).status_code == 201
        assert second.get("/api/progress").json() == []
        owner = first.get("/api/auth/me").json()["id"]
        other = second.get("/api/auth/me").json()["id"]
        engine = create_engine(database.postgres_url())
        try:
            with Session(engine) as db:
                for change, constraint in [
                    ({"teacher_id": other}, "fk_progress_student_owner"),
                    ({"lesson_id": other_lesson["id"]}, "fk_progress_lesson_owner"),
                    ({"score": 101}, "ck_progress_score"),
                ]:
                    with pytest.raises(IntegrityError) as error:
                        db.add(StudentProgress(**{**row, "teacher_id": owner, **change}))
                        db.flush()
                    db.rollback()
                    assert error.value.orig.diag.constraint_name == constraint
        finally:
            engine.dispose()
        assert first.delete(f"/api/students/{student['id']}").status_code == 204
        assert first.get("/api/progress").json() == []
