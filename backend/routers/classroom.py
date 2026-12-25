from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from models import Lesson, Student, StudentProgress, Teacher
from schemas import ProgressCreate, StudentCreate, StudentUpdate


def classroom_router(db_session, current_teacher, owned_lesson):
    router = APIRouter(tags=["Classroom"])

    def student_json(student: Student):
        return {
            "id": student.id,
            "name": student.name,
            "grade": student.grade,
            "language": student.language,
            "notes": student.notes,
            "createdAt": student.created_at.isoformat(),
        }

    def progress_json(entry: StudentProgress):
        return {
            "id": entry.id,
            "studentId": entry.student_id,
            "lessonId": entry.lesson_id,
            "outcomeId": entry.outcome_id,
            "score": entry.score,
            "mastered": entry.mastered,
            "gapNote": entry.gap_note,
            "recordedAt": entry.recorded_at.isoformat(),
        }

    @router.get("/api/students")
    def list_students(teacher: Teacher = Depends(current_teacher), db: Session = Depends(db_session)):
        rows = db.scalars(
            select(Student).where(Student.teacher_id == teacher.id).order_by(Student.created_at.desc())
        ).all()
        return [student_json(s) for s in rows]

    @router.post("/api/students", status_code=201)
    def create_student(payload: StudentCreate, teacher: Teacher = Depends(current_teacher),
                       db: Session = Depends(db_session)):
        student = Student(
            teacher_id=teacher.id,
            name=payload.name,
            grade=payload.grade,
            language=payload.language,
            notes=payload.notes,
        )
        db.add(student)
        db.commit()
        db.refresh(student)
        return student_json(student)

    @router.patch("/api/students/{student_id}")
    def update_student(student_id: UUID, payload: StudentUpdate, teacher: Teacher = Depends(current_teacher),
                       db: Session = Depends(db_session)):
        student = db.scalar(select(Student).where(Student.id == str(student_id), Student.teacher_id == teacher.id))
        if student is None:
            raise HTTPException(404, "Student not found.")
        if payload.name is not None:
            student.name = payload.name
        if payload.grade is not None:
            student.grade = payload.grade
        if payload.language is not None:
            student.language = payload.language
        if payload.notes is not None:
            student.notes = payload.notes
        db.commit()
        db.refresh(student)
        return student_json(student)

    @router.delete("/api/students/{student_id}", status_code=204)
    def delete_student(student_id: UUID, teacher: Teacher = Depends(current_teacher),
                       db: Session = Depends(db_session)):
        student = db.scalar(select(Student).where(Student.id == str(student_id), Student.teacher_id == teacher.id))
        if student is None:
            raise HTTPException(404, "Student not found.")
        db.delete(student)
        db.commit()

    @router.get("/api/progress")
    def list_progress(student_id: UUID | None = None, teacher: Teacher = Depends(current_teacher),
                      db: Session = Depends(db_session)):
        query = select(StudentProgress).where(StudentProgress.teacher_id == teacher.id)
        if student_id is not None:
            query = query.where(StudentProgress.student_id == str(student_id))
        rows = db.scalars(query.order_by(StudentProgress.recorded_at.desc())).all()
        return [progress_json(p) for p in rows]

    @router.post("/api/progress", status_code=201)
    def record_progress(payload: ProgressCreate, teacher: Teacher = Depends(current_teacher),
                        db: Session = Depends(db_session)):
        student = db.scalar(
            select(Student).where(Student.id == payload.student_id, Student.teacher_id == teacher.id)
        )
        if student is None:
            raise HTTPException(404, "Student not found.")
        if payload.lesson_id is not None:
            owned_lesson(db, teacher, payload.lesson_id)
        entry = StudentProgress(
            teacher_id=teacher.id,
            student_id=student.id,
            lesson_id=payload.lesson_id,
            outcome_id=payload.outcome_id,
            score=payload.score,
            mastered=payload.mastered or payload.score >= 80,
            gap_note=payload.gap_note,
        )
        db.add(entry)
        db.commit()
        db.refresh(entry)
        return progress_json(entry)

    @router.get("/api/dashboard/summary")
    def dashboard_summary(teacher: Teacher = Depends(current_teacher), db: Session = Depends(db_session)):
        students = db.scalars(select(Student).where(Student.teacher_id == teacher.id)).all()
        lessons = db.scalars(select(Lesson).where(Lesson.teacher_id == teacher.id)).all()
        progress = db.scalars(select(StudentProgress).where(StudentProgress.teacher_id == teacher.id)).all()
        mastered = sum(1 for p in progress if p.mastered)
        needing_support = len({p.student_id for p in progress if not p.mastered and p.score < 60})
        return {
            "activeStudents": len(students),
            "lessonsCreated": len(lessons),
            "outcomesMastered": mastered,
            "needingSupport": needing_support,
        }

    return router
