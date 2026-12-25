from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from sqlalchemy.pool import StaticPool

from models import Lesson, Student, StudentProgress, Teacher
from routers.classroom import classroom_router


def test_progress_checks_lesson_before_write():
    engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
    Lesson.__table__.create(engine)
    Student.__table__.create(engine)
    StudentProgress.__table__.create(engine)

    def session():
        with Session(engine) as db:
            yield db

    def reject_lesson(db, teacher, lesson_id):
        assert teacher.id == "teacher" and lesson_id == "foreign"
        raise HTTPException(404, "Lesson not found.")

    app = FastAPI()
    app.include_router(classroom_router(session, lambda: Teacher(id="teacher"), reject_lesson))
    with TestClient(app) as client:
        student = client.post("/api/students", json={"name": "Demo", "grade": 2}).json()
        data = {"student_id": student["id"], "outcome_id": "count", "score": 90}
        assert client.post("/api/progress", json=dict(data, lesson_id="foreign")).status_code == 404
        assert client.get("/api/progress").json() == []
        assert client.post("/api/progress", json=data).status_code == 201
        assert client.get("/api/progress").json()[0]["studentId"] == student["id"]
        assert client.get("/api/dashboard/summary").json()["outcomesMastered"] == 1



def test_database_constraints_and_history():
    import pytest
    from sqlalchemy import event, select
    from sqlalchemy.exc import IntegrityError
    from models import Base, Lesson, StudentProgress

    engine = create_engine("sqlite://")

    @event.listens_for(engine, "connect")
    def enable_fk(connection, _):
        connection.execute("PRAGMA foreign_keys=ON")

    Base.metadata.create_all(engine)
    with Session(engine) as db:
        for key in ("a", "b"):
            db.add(Teacher(id=key, name=key, email=f"{key}@example.test", password_hash="unused"))
        db.commit()
        db.add(Student(id="s", teacher_id="a", name="Sample", grade=1))
        for key in ("a", "b"):
            db.add(Lesson(id=key, teacher_id=key, grade=1, language="sat", domain="numeracy",
                          outcome_id="count", content={}))
        db.commit()
        row = dict(teacher_id="a", student_id="s", outcome_id="count", score=80)
        for invalid in ({"teacher_id": "b"}, {"lesson_id": "b"}, {"score": -1}, {"score": 101}):
            db.add(StudentProgress(**{**row, **invalid}))
            with pytest.raises(IntegrityError):
                db.commit()
            db.rollback()
        db.add(StudentProgress(**row, lesson_id="a"))
        db.commit()
        db.delete(db.get(Lesson, "a"))
        db.commit()
        assert db.scalars(select(StudentProgress)).one().lesson_id is None
        db.delete(db.get(Student, "s"))
        db.commit()
        assert db.scalar(select(StudentProgress)) is None
