"""Create teacher accounts, sessions, lessons and narration."""
import sqlalchemy as sa
from alembic import op
from sqlalchemy.dialects.postgresql import JSONB

revision = "0001_teacher_lessons"
down_revision = None


def upgrade():
    op.create_table(
        "palash_teachers",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("email", sa.String(254), nullable=False, unique=True),
        sa.Column("name", sa.String(120), nullable=False),
        sa.Column("password_hash", sa.Text(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_table(
        "palash_sessions",
        sa.Column("digest", sa.String(64), primary_key=True),
        sa.Column("teacher_id", sa.String(36), sa.ForeignKey("palash_teachers.id", ondelete="CASCADE"), nullable=False),
        sa.Column("expires_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_palash_sessions_teacher_id", "palash_sessions", ["teacher_id"])
    op.create_index("ix_palash_sessions_expires_at", "palash_sessions", ["expires_at"])
    op.create_table(
        "palash_lessons",
        sa.Column("id", sa.String(36), primary_key=True),
        sa.Column("teacher_id", sa.String(36), sa.ForeignKey("palash_teachers.id"), nullable=False),
        sa.Column("grade", sa.Integer(), nullable=False),
        sa.Column("domain", sa.String(80), nullable=False),
        sa.Column("outcome_id", sa.String(120), nullable=False),
        sa.Column("content", JSONB(), nullable=False),
        sa.Column("revision", sa.Integer(), nullable=False),
        sa.Column("approved_revision", sa.Integer()),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_palash_lessons_teacher_id", "palash_lessons", ["teacher_id"])
    op.create_table(
        "palash_narrations",
        sa.Column("lesson_id", sa.String(36), sa.ForeignKey("palash_lessons.id", ondelete="CASCADE"), primary_key=True),
        sa.Column("revision", sa.Integer(), primary_key=True),
        sa.Column("filename", sa.String(100), nullable=False),
    )
    for table in ("palash_teachers", "palash_sessions", "palash_lessons", "palash_narrations"):
        op.execute(f"ALTER TABLE {table} ENABLE ROW LEVEL SECURITY")


def downgrade():
    for table in ("palash_narrations", "palash_lessons", "palash_sessions", "palash_teachers"):
        op.drop_table(table)
