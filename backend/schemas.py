from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator


Label = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=180)]
LessonText = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=1200)]


class Login(BaseModel):
    email: Annotated[str, StringConstraints(strip_whitespace=True, min_length=3, max_length=254)]
    password: str = Field(min_length=1, max_length=256)


class Generation(BaseModel):
    model_config = ConfigDict(extra="forbid")
    grade: int = Field(ge=1, le=5)
    domain: Literal["literacy", "numeracy"]
    outcome_id: str = Field(min_length=1, max_length=120)
    learning_outcome: LessonText
    language: str = "sat"

    @field_validator("language")
    @classmethod
    def santali_only(cls, value: str):
        if value.strip().casefold() not in {"sat", "santali", "sat-olck", "ᱥᱟᱱᱛᱟᱲᱤ"}:
            raise ValueError("Only Santali lessons are supported.")
        return "sat"


class QuizQuestion(BaseModel):
    question: LessonText
    answer: LessonText


class LessonContent(BaseModel):
    title: Label
    objectives: list[LessonText] = Field(min_length=1, max_length=6)
    steps: list[LessonText] = Field(min_length=1, max_length=8)
    activities: list[LessonText] = Field(min_length=1, max_length=6)
    quiz: list[QuizQuestion] = Field(min_length=1, max_length=8)


class Revision(BaseModel):
    revision: int = Field(ge=1)


class Edit(Revision):
    content: LessonContent


class StudentCreate(BaseModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
    grade: int = Field(ge=1, le=5)
    language: Literal["sat", "hi", "en"] = "sat"
    notes: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] = ""


class StudentUpdate(BaseModel):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)] | None = None
    grade: int | None = Field(default=None, ge=1, le=5)
    language: Literal["sat", "hi", "en"] | None = None
    notes: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] | None = None


class ProgressCreate(BaseModel):
    student_id: str
    lesson_id: str | None = None
    outcome_id: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]
    score: int = Field(ge=0, le=100)
    mastered: bool = False
    gap_note: Annotated[str, StringConstraints(strip_whitespace=True, max_length=500)] = ""
