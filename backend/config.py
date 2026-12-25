from pathlib import Path

from pydantic import Field, SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import make_url


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=Path(__file__).with_name(".env"), extra="ignore")

    database_url: SecretStr = SecretStr("")
    gemini_api_key: SecretStr = SecretStr("")
    frontend_origin: str = "http://localhost:5173"
    gemini_lesson_model: str = "gemini-3.1-flash-lite"
    gemini_tts_model: str = "gemini-3.8-flash-lite-tts"
    session_cookie_secure: bool = False
    session_hours: int = Field(default=12, ge=1, le=168)
    audio_dir: Path = Path(__file__).parent / "var" / "audio"
    palash_web_dir: Path | None = None

    def postgres_url(self):
        raw = self.database_url.get_secret_value()
        if not raw:
            raise ValueError("DATABASE_URL is required. Configure a Supabase Postgres connection.")
        url = make_url(raw)
        if url.drivername not in {"postgres", "postgresql", "postgresql+psycopg"}:
            raise ValueError("DATABASE_URL must point to PostgreSQL.")
        return url.set(drivername="postgresql+psycopg")
