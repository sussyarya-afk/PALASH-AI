from datetime import datetime, timezone
from uuid import uuid4

from sqlalchemy import CheckConstraint, ForeignKeyConstraint, Index, UniqueConstraint
from sqlalchemy import DateTime, ForeignKey, JSON, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


def now():
    return datetime.now(timezone.utc)


def new_id():
    return str(uuid4())


class Base(DeclarativeBase):
    pass


class Teacher(Base):
    __tablename__ = "palash_teachers"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_id)
    email: Mapped[str] = mapped_column(String(254), unique=True)
    name: Mapped[str] = mapped_column(String(120))
    password_hash: Mapped[str] = mapped_column(Text)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)


class TeacherSession(Base):
    __tablename__ = "palash_sessions"
    digest: Mapped[str] = mapped_column(String(64), primary_key=True)
    teacher_id: Mapped[str] = mapped_column(ForeignKey("palash_teachers.id", ondelete="CASCADE"), index=True)
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), index=True)


class Lesson(Base):
    __tablename__ = "palash_lessons"
    __table_args__ = (UniqueConstraint("teacher_id", "id", name="uq_lesson_owner"),)
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_id)
    teacher_id: Mapped[str] = mapped_column(ForeignKey("palash_teachers.id"), index=True)
    grade: Mapped[int]
    domain: Mapped[str] = mapped_column(String(80))
    outcome_id: Mapped[str] = mapped_column(String(120))
    language: Mapped[str] = mapped_column(String(8))
    content: Mapped[dict] = mapped_column(JSON().with_variant(JSONB(), "postgresql"))
    revision: Mapped[int] = mapped_column(default=1)
    approved_revision: Mapped[int | None]
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)


class Narration(Base):
    __tablename__ = "palash_narrations"
    lesson_id: Mapped[str] = mapped_column(ForeignKey("palash_lessons.id", ondelete="CASCADE"), primary_key=True)
    revision: Mapped[int] = mapped_column(primary_key=True)
    filename: Mapped[str] = mapped_column(String(100))


class Student(Base):
    __tablename__ = "palash_students"
    __table_args__ = (
        UniqueConstraint("teacher_id", "id", name="uq_student_owner"),
        CheckConstraint("grade BETWEEN 1 AND 5", name="ck_student_grade"),
        CheckConstraint("language IN ('sat', 'hi', 'en')", name="ck_student_language"),
    )
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_id)
    teacher_id: Mapped[str] = mapped_column(ForeignKey("palash_teachers.id", ondelete="CASCADE"), index=True)
    name: Mapped[str] = mapped_column(String(120))
    grade: Mapped[int]
    language: Mapped[str] = mapped_column(String(8), default="sat")
    notes: Mapped[str] = mapped_column(Text, default="")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)


class StudentProgress(Base):
    __tablename__ = "palash_student_progress"
    __table_args__ = (
        CheckConstraint("score BETWEEN 0 AND 100", name="ck_progress_score"),
        ForeignKeyConstraint(["teacher_id", "student_id"], ["palash_students.teacher_id", "palash_students.id"],
                             name="fk_progress_student_owner", ondelete="CASCADE"),
        ForeignKeyConstraint(["teacher_id", "lesson_id"], ["palash_lessons.teacher_id", "palash_lessons.id"],
                             name="fk_progress_lesson_owner", deferrable=True, initially="IMMEDIATE"),
        Index("ix_progress_history", "teacher_id", "student_id", "recorded_at"),
    )
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=new_id)
    teacher_id: Mapped[str] = mapped_column(ForeignKey("palash_teachers.id", ondelete="CASCADE"), index=True)
    student_id: Mapped[str] = mapped_column(ForeignKey("palash_students.id", ondelete="CASCADE"), index=True)
    lesson_id: Mapped[str | None] = mapped_column(ForeignKey("palash_lessons.id", ondelete="SET NULL"), nullable=True)
    outcome_id: Mapped[str] = mapped_column(String(120))
    score: Mapped[int]
    mastered: Mapped[bool] = mapped_column(default=False)
    gap_note: Mapped[str] = mapped_column(Text, default="")
    recorded_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=now)
