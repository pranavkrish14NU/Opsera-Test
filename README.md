# Employee Onboarding Automation Platform

End-to-end onboarding automation: HRIS-triggered provisioning across Okta/Azure AD/Google Workspace/Slack/GitHub/Jira, compliance training, 30/60/90-day milestone plans, and a Slack bot companion.

## Tech stack

- Node.js 20+ / TypeScript 5
- Express (modular monolith — `src/api`, `src/services`, `src/adapters`, `src/jobs`, `src/config`, `src/middleware`, `src/models`, `src/events`, `src/utils`)
- Jest + ts-jest + supertest
- ESLint 9 (flat config) + Prettier 3

## Quick start

```bash
npm install
npm run dev          # local dev server with hot reload
npm test             # run unit tests
npm run lint         # lint with zero-warning policy
npm run build        # compile TypeScript to dist/
npm start            # run compiled server
```

The server exposes a `GET /health` endpoint that returns `{ "status": "ok" }` with HTTP 200.

## Project layout

```
src/
  api/          HTTP route handlers (thin: parse → service → respond)
  services/     Business logic
  adapters/     External system integrations (strategy/factory pattern)
  jobs/         BullMQ job processors
  config/       Environment + runtime config
  middleware/   Express middleware (auth, logging, error handling)
  models/       Domain models / DB entities
  events/       Internal event bus + domain events
  utils/        Shared utilities
```

## Workflow / Forge integration

Branching, commits, and PRs are user-driven — see `CLAUDE.md` for the standard. Forge pre-commit hooks live in `.claude/hooks/` and `.git/hooks/commit-msg`.
