"""Add the teacher roster and assessment history."""
import sqlalchemy as sa
from alembic import op

revision = "0003_classroom"
down_revision = "0002_lesson_language"


def upgrade():
    op.create_table(
        "palash_students",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("teacher_id", sa.String(36), sa.ForeignKey("palash_teachers.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("name", sa.String(120), nullable=False),
        sa.Column("grade", sa.Integer, nullable=False),
        sa.Column("language", sa.String(8), nullable=False),
        sa.Column("notes", sa.Text, nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_table(
        "palash_student_progress",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("teacher_id", sa.String(36), sa.ForeignKey("palash_teachers.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("student_id", sa.String(36), sa.ForeignKey("palash_students.id", ondelete="CASCADE"), nullable=False, index=True),
        sa.Column("lesson_id", sa.String(36), sa.ForeignKey("palash_lessons.id", ondelete="SET NULL")),
        sa.Column("outcome_id", sa.String(120), nullable=False),
        sa.Column("score", sa.Integer, nullable=False),
        sa.Column("mastered", sa.Boolean, nullable=False),
        sa.Column("gap_note", sa.Text, nullable=False),
        sa.Column("recorded_at", sa.DateTime(timezone=True), nullable=False),
    )


def downgrade():
    op.drop_table("palash_student_progress")
    op.drop_table("palash_students")
