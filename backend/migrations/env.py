from alembic import context
from sqlalchemy import create_engine
from sqlalchemy.pool import NullPool

from config import Settings
from models import Base


def migrate(connection):
    context.configure(connection=connection, target_metadata=Base.metadata,
                      version_table="palash_alembic_version")
    with context.begin_transaction():
        context.run_migrations()


url = Settings().postgres_url()
if context.is_offline_mode():
    context.configure(url=url, target_metadata=Base.metadata, literal_binds=True,
                      version_table="palash_alembic_version")
    with context.begin_transaction():
        context.run_migrations()
else:
    engine = create_engine(url, poolclass=NullPool, hide_parameters=True)
    with engine.connect() as connection:
        migrate(connection)
    engine.dispose()
