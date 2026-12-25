# Backend architecture and build order

Keep a single FastAPI application and PostgreSQL database. A teacher can manage lessons, students and progress in one transaction boundary. Separate routers let each area evolve without adding network calls or deployment infrastructure.

## Current boundaries

- main.py assembles settings, middleware, database sessions, teacher identity, lesson ownership, auth, lessons, audio and static hosting. Register API routers before the frontend fallback.
- routers/classroom.py handles /api/students, /api/progress and /api/dashboard/summary. It receives the existing session and ownership dependencies from the app factory.
- schemas.py validates request bodies. models.py defines persisted data. Every model change needs a matching Alembic revision under migrations/versions.
- gemini.py isolates generation and narration. Keep generated Santali content in draft until an educator approves the current revision.

## Recommended sequence

1. Verify revision 0003_classroom on fresh and upgraded disposable PostgreSQL databases. Test two teachers with synthetic rosters. Reject links to another teacher's lesson or student and verify no row was inserted.
2. Connect src/services classroom calls to the API. Map camelCase response fields to snake_case request fields explicitly. Verify create, edit, refresh, and failed saves. Keep demo data separate.
3. Define progress reporting before adding more charts. Today each mastered attempt counts and an old low score can flag a student indefinitely. Recommend using the latest result per student and outcome for current status, retaining history for trends. Confirm mastery thresholds with educators. Move aggregation into a reporting service and query counts in PostgreSQL.
4. Replace mock sync with a teacher-scoped operation ID and a unique database constraint. Commit the operation receipt and write together. Remove only confirmed items from IndexedDB. Test lost responses, replay, stale lesson revisions and account changes.
5. Extract auth and lesson routers using the classroom pattern. Keep revision checks and approval in a lesson service shared by editing and narration. Add background processing only if measured narration delays justify it.

Release checks include isolated PostgreSQL integration tests, educator review, real provider failure handling and offline replay. No live database changes are implied by this plan.
