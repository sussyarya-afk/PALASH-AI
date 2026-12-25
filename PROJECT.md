# Palash AI — Project Blueprint

## Vision

Help primary-school teachers deliver curriculum-aligned learning in children's familiar languages, including classrooms with unreliable internet connectivity.

## Problem

Limited localized resources and manual lesson preparation can make foundational literacy and numeracy harder to teach. Palash AI aims to address these barriers through teacher-reviewed lessons, assessments and offline-first resources.

## Target users

- Teachers: create, review and deliver lessons.
- Children: practice literacy and numeracy through accessible activities.
- Administrators: view aggregate progress in a future release.

## Target workflow

```mermaid
flowchart TD
  A[Select grade and outcome] --> B[Choose language]
  B --> C[Generate draft]
  C --> D[Teacher review]
  D --> E[Deliver lesson]
  E --> F[Assess learning]
  F --> G[Track progress]
```

## Module status

| Module | Current implementation | Target |
|---|---|---|
| Login | FastAPI teacher sessions and optional frontend demo mode | Operational rollout |
| Dashboard | Sample teacher overview | Live classroom data |
| Lessons | Santali generation, persisted drafts, revision review and search | Educator-validated regional content |
| Students | Demo roster and search | Functional roster management |
| Assessments | Type and service foundations | Interactive activities and feedback |
| Progress | Prototype reports | Actual recorded mastery |
| Offline | IndexedDB lesson and narration downloads | Cold-start access and server synchronization |
| Settings | Prototype form | Persistent preferences |

## Architecture

The teacher release can serve the React build and API from a single FastAPI
container behind HTTPS. Supabase holds records and a persistent volume holds
lesson narration. Student and progress demo screens are excluded when the
live API is enabled.

```mermaid
flowchart TD
  UI[React frontend] --> S[Service layer]
  S --> M[Demo data]
  S --> I[IndexedDB]
  S --> B[FastAPI backend]
  B --> DB[Supabase Postgres]
  B --> AI[Gemini drafts and narration]
```

The frontend uses React, TypeScript, Vite, React Router and Tailwind CSS. Shared models cover users, students, lessons, learning outcomes, activities, assessments, progress and sync items. IndexedDB provides local persistence utilities.

FastAPI uses Supabase Postgres for teacher accounts, sessions, lesson drafts, and narration metadata. Gemini is configured to draft Santali lessons in Ol Chiki and narrate approved revisions. A fluent educator should verify the text and pronunciation. Frontend-only mode uses Santali lesson placeholders.

## Product principles

- Teacher oversight and reviewable AI content.
- Child privacy, accessibility and age-appropriate design.
- Regional-language accuracy and low-bandwidth access.
- Honest distinction between demo and real capabilities.

## Roadmap

1. Stabilize functional frontend flows and persistence.
2. Complete activities, assessment and progress tracking.
3. Build authenticated backend and database.
4. Integrate AI and validated localized content.
5. Complete offline synchronization, testing and deployment preparation.

See [TODO.md](TODO.md) for priorities.

## Backend modules

See [backend architecture and build order](backend/ARCHITECTURE.md) for current boundaries and planned work.

Classroom records use composite foreign keys for teacher ownership. Deleting a student cascades to their progress. Deleting a lesson preserves progress with an empty lesson link. See migration 0004_classroom_integrity.
