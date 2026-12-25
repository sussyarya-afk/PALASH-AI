# Palash AI — Agent and Contributor Instructions

## Mission

Build accessible, teacher-led foundational literacy and numeracy learning in regional languages, with reliable offline access.

## Working rules

- Inspect the existing code and git status before editing; preserve unrelated changes.
- Use React, TypeScript and existing Tailwind design tokens. Reuse shared components and types.
- Keep feature code under `src/features`, data access under `src/services`, and browser storage under `src/lib`.
- Prioritize responsive layouts, accessible controls, clear errors and low-bandwidth usage.
- Use synthetic student data. Never commit credentials, API keys or private child records.
- Demo authentication is not production security. Real authentication and authorization must be enforced by the backend.
- Clearly label simulated AI and translation. Require educator review before classroom use, especially for Santali content.
- Do not deploy, publish or perform destructive git operations without permission.

## Verification

Run `npm run build` and `npm run lint` before handoff. For UI changes, verify relevant routes, mobile layout, keyboard access and failure states. For storage changes, verify persistence after refresh. Report checks that could not be completed.

## Documentation

Maintain `README.md` for setup, `PROJECT.md` for architecture and scope, and `TODO.md` for implementation status. Do not mark incomplete or unverified functionality as production-ready.
