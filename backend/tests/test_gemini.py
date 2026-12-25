from io import BytesIO
from types import SimpleNamespace
import wave

import pytest
from fastapi import HTTPException

from config import Settings
from gemini import Gemini
from schemas import Generation, LessonContent


def test_missing_gemini_key():
    adapter = Gemini(Settings(gemini_api_key=""))
    with pytest.raises(HTTPException) as failure:
        adapter.generate(Generation(
            grade=1, domain="literacy", outcome_id="sample", learning_outcome="Recognize a letter."
        ))
    assert failure.value.status_code == 503


def test_invalid_generated_draft(monkeypatch):
    adapter = Gemini(Settings())
    monkeypatch.setattr(adapter, "request", lambda *args: SimpleNamespace(text='{"title":"Incomplete"}'))
    with pytest.raises(HTTPException) as failure:
        adapter.generate(Generation(
            grade=1, domain="literacy", outcome_id="sample", learning_outcome="Recognize a letter."
        ))
    assert failure.value.status_code == 502


def test_narration_is_wav_and_excludes_answers(monkeypatch):
    adapter = Gemini(Settings())
    pcm = b"\x01\x00" * 240

    def synthesize(_model, prompt, _config):
        assert "How many pencils?" in prompt
        assert "Teacher-only answer" not in prompt
        return SimpleNamespace(parts=[SimpleNamespace(inline_data=SimpleNamespace(data=pcm))])

    monkeypatch.setattr(adapter, "request", synthesize)
    lesson = LessonContent(
        title="Counting", objectives=["Count to five."], steps=["Count each pencil."],
        activities=["Practice counting."], quiz=[{"question": "How many pencils?", "answer": "Teacher-only answer"}],
    )
    with wave.open(BytesIO(adapter.narrate(lesson))) as wav:
        assert (wav.getframerate(), wav.getnchannels(), wav.getsampwidth()) == (24_000, 1, 2)
        assert wav.readframes(240) == pcm
