# Palash AI — Development Backlog

## Existing baseline

- [x] React and TypeScript architecture
- [x] Demo teacher login and dashboard
- [x] Curriculum-based lesson creation and simulated generation
- [x] Lesson preview, search and status filter
- [x] Student list and name search
- [x] IndexedDB storage utilities

## P0 — Functional frontend

- [ ] Persist generated lessons across refreshes without duplicates.
- [x] List and open downloaded lessons and audio from IndexedDB in backend mode.
- [ ] Implement student addition, filters and profile controls.
- [ ] Implement settings save and preferences.
- [ ] Correct corrupted regional-language strings with educator review.
- [ ] Resolve remaining lint warnings and verify every route.

Acceptance: important controls work, data persists, and failures are clearly handled.

## P1 — Learning experience

- [ ] Implement accessible child activities and assessments.
- [ ] Record attempts and progress by student and learning outcome.
- [ ] Calculate reports from actual assessment data.
- [x] Implement teacher review and revision approval for Santali lessons.
- [x] Add teacher-led quiz answer reveal and separate text and audio downloads.
- [ ] Add consistent loading, empty and error states.

Acceptance: a teacher creates and reviews a lesson, a synthetic student completes an activity, and progress reflects recorded results.

## P2 — Backend and AI

- [x] Define teacher, lesson and narration API contracts and database models.
- [x] Implement FastAPI teacher sessions and lesson ownership checks.
- [ ] Connect persistent lesson, student and assessment endpoints.
- [x] Implement structured Gemini lesson drafting and narration adapters.
- [ ] Verify live lesson drafting and narration with configured Supabase and Gemini credentials.
- [ ] Validate translation coverage and teacher review requirements.
- [ ] Acknowledge sync only after verified server confirmation.

Acceptance: data access is authorized, failures are recoverable, and AI output is reviewable.

## P3 — Offline and quality

- [ ] Add offline application-shell loading and safe update handling.
- [ ] Implement retryable sync and conflict resolution.
- [ ] Add unit, integration and end-to-end tests.
- [ ] Test accessibility, screen sizes and low-connectivity behavior.
- [x] Add a same-origin container build and deployment runbook for the teacher release.
- [ ] Verify the container build and live services on the target host.
- [ ] Prepare privacy controls and monitoring for broader rollout.

## Definition of done

Implementation is verified, documented, and free of unrelated regressions. Run `npm run build` and `npm run lint` before handoff.

## Classroom backend verification

- [ ] Run migration 0003 on isolated PostgreSQL, verify teacher isolation, then connect roster and progress screens. See [build order](backend/ARCHITECTURE.md).

- [ ] Verify migration 0004 on PostgreSQL with two synthetic teachers and confirm classroom RLS flags.
