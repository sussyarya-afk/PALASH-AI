"""Track lesson language and retain preexisting English records."""
import sqlalchemy as sa
from alembic import op

revision = "0002_lesson_language"
down_revision = "0001_teacher_lessons"


def upgrade():
    op.add_column(
        "palash_lessons",
        sa.Column("language", sa.String(8), nullable=False, server_default="en"),
    )
    op.alter_column("palash_lessons", "language", server_default=None)


def downgrade():
    op.drop_column("palash_lessons", "language")
