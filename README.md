# PALASH AI

**Mother-tongue learning, powered by technology.**

Palash AI helps teachers prepare curriculum-aligned foundational literacy and numeracy lessons in regional languages, track student learning and access resources offline.

> Release scope: teacher sign-in, Santali lessons, revision approval, narration, teacher-led quizzes, and device downloads. Student accounts, automated progress reports, and cold-start offline access are future milestones.

## Deploy the teacher site

The root Dockerfile builds React and serves it through FastAPI on port 8000.
Use one container instance, Supabase Postgres, a persistent volume mounted
at `/data` (writable by UID 10001), and an HTTPS reverse proxy or container host.
Serve the API and site on the same domain. The container build activates the
live API and uses secure session cookies by default.

1. Set `DATABASE_URL`, `GEMINI_API_KEY`, and `FRONTEND_ORIGIN` in your
   host's runtime environment. Set the origin to the exact HTTPS URL, such as
   `https://palash.example.org`. Build secrets are unnecessary.
2. From the project root, run `docker build -t palash-ai .` or let your
   container host build the root Dockerfile. On the target database, run
   `python -m alembic upgrade head` from the backend directory. Take a database
   backup before migrating an existing production project.
3. Provision the first teacher from an interactive backend shell with
   `python create_teacher.py --email TEACHER_EMAIL --name "Teacher Name"`.
   Enter a unique password when prompted.
4. Start the container with the runtime variables and volume attached. Use
   `GET /api/health` for readiness. It checks database access and Gemini key
   configuration. Verify Gemini model access with an actual lesson and audio sample.
5. Before inviting teachers, verify sign-in, a direct reload of `/lessons`,
   Santali draft approval, narration, and playback of a saved lesson while offline.
   Have a fluent Santali educator check lesson text and pronunciation. Configure
   rate limits for sign-in and generation at the HTTPS gateway before public use.

For a VM with Docker and an HTTPS reverse proxy on the same host, keep a
runtime env file outside the repository and bind the container to loopback:

```sh
docker run --rm --env-file /secure/palash.env palash-ai python -m alembic upgrade head
docker run --rm -it --env-file /secure/palash.env palash-ai python create_teacher.py --email TEACHER_EMAIL --name "Teacher Name"
docker volume create palash-audio
docker run -d --name palash-ai --restart unless-stopped --env-file /secure/palash.env -v palash-audio:/data -p 127.0.0.1:8000:8000 palash-ai
```

Point the HTTPS proxy at `127.0.0.1:8000`. Use the same named volume across
releases so narration remains available.

## Run the teacher backend

Install Python 3.11 or later and Node.js. In your Supabase project's
**Connect** panel, copy the Session pooler connection string if you are on
an IPv4-only network. Use the direct connection if your network supports
it. Replace the database password placeholder and percent-encode reserved
characters in the password. Set `sslmode=require` in the connection URL.
For production, configure `sslmode=verify-full` with the project's root
certificate.

From PowerShell at the project root:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Set `DATABASE_URL` and `GEMINI_API_KEY` in `backend/.env`. Leave
`SESSION_COOKIE_SECURE=false` for local HTTP. The default models are
`gemini-3.1-flash-lite` for Santali drafts and `gemini-3.8-flash-lite-tts`
for narration.

```powershell
.\.venv\Scripts\python.exe -m alembic upgrade head
.\.venv\Scripts\python.exe create_teacher.py --email teacher@example.test --name "Demo Teacher"
.\.venv\Scripts\python.exe -m uvicorn main:app --host 127.0.0.1 --port 8000
```

The migration preserves existing English lesson records and removes them from the active lesson list. Older English offline downloads are hidden. Have a fluent Santali educator review generated lesson text and narration before classroom use.

The teacher command prompts for a password. In a second PowerShell terminal
at the project root, start React:

```powershell
npm ci
$env:VITE_API_BASE_URL = 'http://localhost:8000'
npm run dev -- --host localhost --port 5173 --strictPort
```

1. Open [http://localhost:5173](http://localhost:5173) and sign in with the teacher account you created.
2. Create a Santali lesson. Review its draft, edit it if needed, and approve the current revision.
3. Select **Generate audio and save offline**. With the app still open, disconnect from the network and open the saved lesson from **Offline Library** to play the narration.

Use the same hostname for the frontend and API in development. For
production, serve both over HTTPS on the same site, set
`SESSION_COOKIE_SECURE=true`, and configure `FRONTEND_ORIGIN` to match the
frontend exactly. FastAPI stores sessions in Supabase Postgres and
serves authorized audio files from `backend/var/audio` by default.
IndexedDB holds browser downloads. Starting the app from a cold browser
session while offline is a later milestone.

### Tests

Use a fresh, isolated PostgreSQL database for `TEST_DATABASE_URL`.
The integration tests run migrations, use synthetic teachers, mock
Gemini, and remove their test tables afterward.

```powershell
cd backend
$env:TEST_DATABASE_URL = 'postgresql+psycopg://USER:PASSWORD@HOST:5432/palash_test'
.\.venv\Scripts\python.exe -m pytest -q
cd ..
npm run build
npm run lint
```

To run the browser smoke test locally, install Playwright and its headless
Chromium, then run the test from the project root:

```bash
npm install --no-save --package-lock=false playwright
npx playwright install chromium --only-shell
node tests/browser-smoke.mjs
```

The browser test uses demo accounts and a mocked teacher API with a synthetic
WAV file. It needs no Supabase or Gemini credentials.

## Frontend-only demo

Leave `VITE_API_BASE_URL` unset to run with sample data.

Install Node.js and npm compatible with Vite, then run these commands from the project directory:

```bash
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) and keep the terminal running. Sign in using the public demo account shown on the login screen.

## Development commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Type-check and build production assets |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview production assets |

## Features

- Teacher dashboard and demo authentication
- Curriculum-based lesson creation, simulated AI generation and preview
- Lesson library with search and filtering
- Student list and reporting prototypes
- IndexedDB lesson storage and offline library prototype
- Santali lessons and narration, with placeholders in demo mode

## Technology stack

React, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide React, Framer Motion, Recharts, IndexedDB (`idb`) and Oxlint.

## Project structure

```text
src/
  app/          Routing and providers
  components/   Shared UI and layouts
  data/         Curriculum and demo data
  features/     Auth, dashboard, lessons, students,
                progress, offline and settings
  hooks/        Reusable React hooks
  lib/          IndexedDB and utilities
  services/     API, lesson, assessment, translation, sync
  types/        Shared TypeScript models
  index.css     Global design system
public/         Static assets
```

## Project documentation

Markdown (`.md`) files organize and document Palash AI. They help developers and AI agents understand the project consistently without repeatedly explaining its purpose, architecture or development priorities.

- [README.md](README.md): Project overview and how to run it.
- [PROJECT.md](PROJECT.md): Vision, architecture, module status and roadmap.
- [AGENTS.md](AGENTS.md): Contributor and AI coding-agent instructions.
- [TODO.md](TODO.md): Prioritized backlog and acceptance criteria.

[PALASH-AI on GitHub](https://github.com/sussyarya-afk/PALASH-AI)

## Vite development reference

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `oxlint-tsgolint` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

### Classroom schema

From backend, run `python -m alembic heads` to inspect the latest revision. Revision 0003_classroom creates students and progress. Verify the target database before running `python -m alembic upgrade head`. If those tables already exist outside Alembic, reconcile their schema first. Use a separate empty TEST_DATABASE_URL for integration tests.

Revision `0004_classroom_integrity` requires grades 1–5, languages sat/hi/en, scores 0–100 and matching teacher IDs. Existing invalid rows will stop the migration. Review them before retrying. Both classroom tables use row-level security with no public policies. Use the backend table owner for local tests. Downgrading to 0003 preserves RLS.
