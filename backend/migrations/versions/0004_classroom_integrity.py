"""Enforce classroom ownership and valid school data on every write."""
from alembic import op

revision = "0004_classroom_integrity"
down_revision = "0003_classroom"

students = "palash_students"
lessons = "palash_lessons"
progress = "palash_student_progress"


def upgrade():
    op.execute("ALTER TABLE palash_students ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE palash_student_progress ENABLE ROW LEVEL SECURITY")
    op.create_check_constraint("ck_student_grade", students, "grade BETWEEN 1 AND 5")
    op.create_check_constraint("ck_student_language", students, "language IN ('sat', 'hi', 'en')")
    op.create_check_constraint("ck_progress_score", progress, "score BETWEEN 0 AND 100")
    op.create_unique_constraint("uq_student_owner", students, ["teacher_id", "id"])
    op.create_unique_constraint("uq_lesson_owner", lessons, ["teacher_id", "id"])
    op.create_foreign_key("fk_progress_student_owner", progress, students,
                          ["teacher_id", "student_id"], ["teacher_id", "id"], ondelete="CASCADE")
    # The original single-column FK clears lesson_id when a lesson is deleted.
    op.create_foreign_key("fk_progress_lesson_owner", progress, lessons,
                          ["teacher_id", "lesson_id"], ["teacher_id", "id"],
                          deferrable=True, initially="IMMEDIATE")
    op.create_index("ix_progress_history", progress, ["teacher_id", "student_id", "recorded_at"])


def downgrade():
    # Keep RLS enabled on downgrade to avoid exposing classroom data.
    op.drop_index("ix_progress_history", table_name=progress)
    op.drop_constraint("fk_progress_lesson_owner", progress, type_="foreignkey")
    op.drop_constraint("fk_progress_student_owner", progress, type_="foreignkey")
    op.drop_constraint("uq_lesson_owner", lessons, type_="unique")
    op.drop_constraint("uq_student_owner", students, type_="unique")
    op.drop_constraint("ck_progress_score", progress, type_="check")
    op.drop_constraint("ck_student_language", students, type_="check")
    op.drop_constraint("ck_student_grade", students, type_="check")

