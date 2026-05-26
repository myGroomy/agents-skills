# Section Specifications — plan.md Generator

Full content guide for each section of `plan.md`. Follow these when generating. Adapt depth to project complexity.

---

## Section 1: Project Overview

```markdown
## 1. Project Overview

**Name:** [Project Name]
**Tagline:** [One sentence: what it does and for whom]
**Purpose:** [2–4 sentences: problem being solved, why it matters, what success looks like]
**Type:** [Web App / CLI Tool / Library / API / Data Pipeline / Mobile App / Other]
**Stage:** [Idea / Prototype / MVP / Beta / Production]
**Owner:** [Name or team]
**Repo:** [URL or "local"]
```

---

## Section 2: Assumptions & Open Questions

List explicit assumptions made during planning. This prevents silent misunderstandings.

```markdown
## 2. Assumptions & Open Questions

### Assumptions Made
- [e.g., Users will authenticate via Google OAuth only]
- [e.g., Database will be PostgreSQL, hosted on Supabase]
- [e.g., No mobile app needed — web responsive is sufficient]

### Open Questions
| # | Question | Owner | Deadline |
|---|----------|-------|----------|
| 1 | [e.g., Will we need multi-tenancy from day 1?] | [name] | [date] |
| 2 | | | |
```

---

## Section 3: Tech Stack & Environment

Be specific — include versions where relevant.

```markdown
## 3. Tech Stack & Environment

### Core Stack
| Layer | Technology | Version | Notes |
|-------|-----------|---------|-------|
| Language | | | |
| Framework | | | |
| Database | | | |
| Auth | | | |
| Hosting | | | |
| CI/CD | | | |

### Dev Environment
- **Node/Python/etc version:** [e.g., Node 20 LTS]
- **Package manager:** [npm / yarn / pnpm / pip / etc]
- **Required env vars:** [list key ones, not values]
- **Local setup:** `[setup command, e.g., npm install && npm run dev]`

### Key Libraries / Dependencies
| Package | Purpose | Why chosen |
|---------|---------|-----------|
| | | |
```

---

## Section 4: Architecture & System Design

Include a text diagram if the project has multiple components. For simple projects, keep brief.

```markdown
## 4. Architecture & System Design

### Overview
[2–4 sentences describing the system's architecture pattern: MVC, serverless, microservices, monolith, etc.]

### Component Diagram (text)
```
[Client] → [API Layer] → [Service Layer] → [Database]
              ↓
          [Auth Service]
              ↓
          [External APIs]
```

### Key Design Decisions
- **Pattern:** [e.g., MVC / Repository pattern / Event-driven]
- **State management:** [e.g., Zustand / Redux / Context API / server-side only]
- **API style:** [REST / GraphQL / tRPC / RPC]
- **Auth approach:** [JWT / Session / OAuth / API key]
- **Data flow:** [describe how data moves through the system]

### Constraints & Boundaries
- [e.g., All business logic must be in the service layer, not controllers]
- [e.g., No direct DB queries from frontend]
```

---

## Section 5: Folder Structure & File Conventions

Show the intended structure. For existing projects, reflect the actual structure.

```markdown
## 5. Folder Structure & File Conventions

```
project-root/
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Route-level components
│   ├── services/      # Business logic, API calls
│   ├── utils/         # Pure helper functions
│   ├── hooks/         # Custom React hooks
│   ├── types/         # TypeScript types/interfaces
│   └── constants/     # App-wide constants
├── tests/
├── docs/
├── plan.md            # This file
└── [config files]
```

### File Naming Rules
- Components: `PascalCase.tsx` (e.g., `UserCard.tsx`)
- Utilities/hooks: `camelCase.ts` (e.g., `useAuth.ts`)
- Tests: `*.test.ts` or `*.spec.ts` co-located with source
- Constants: `UPPER_SNAKE_CASE` for values, `camelCase.ts` for files

### Import Rules
- [e.g., Use absolute imports from `src/` — never `../../..`]
- [e.g., Barrel exports via `index.ts` in each major folder]
```

---

## Section 6: Code Conventions & Standards

```markdown
## 6. Code Conventions & Standards

### General
- **Language:** [TypeScript strict / Python 3.11+ type hints / etc]
- **Linter:** [ESLint config / Ruff / etc] — run before every commit
- **Formatter:** [Prettier / Black / etc] — auto-format on save
- **Line length:** [e.g., 100 chars]

### Naming
- Variables/functions: `camelCase`
- Classes/types: `PascalCase`
- Database columns: `snake_case`
- CSS classes: `kebab-case`
- [Add project-specific rules]

### Functions & Logic
- [e.g., Max function length: 50 lines — extract if longer]
- [e.g., No function should have more than 3 parameters — use objects]
- [e.g., Prefer pure functions; avoid side effects in utilities]
- [e.g., All async functions must handle errors explicitly]

### Comments & Docs
- [e.g., JSDoc for all exported functions]
- [e.g., Comment the WHY, not the WHAT]
- [e.g., TODOs must include author initials and issue number: `// TODO(alex): #42`]

### Git & Branching
- **Branch naming:** `feat/`, `fix/`, `chore/`, `docs/` prefix
- **Commit format:** [Conventional Commits: `feat: add user auth`]
- **PR rules:** [e.g., All PRs need passing tests + 1 review]
```

---

## Section 7: AI Assistant Context (CLAUDE.md Equivalent)

This section is written AS IF the reader is an AI assistant starting fresh. Be explicit and directive.

```markdown
## 7. AI Assistant Context

> Read this section when starting a new AI session on this project.

### What This Project Is
[1–2 sentences: what it does, who uses it, what problem it solves]

### How to Navigate the Codebase
- Start at: `[entry point file]`
- Core business logic lives in: `[path]`
- API routes defined in: `[path]`
- DB schema at: `[path]`

### Critical Rules (Never Violate)
- [e.g., Never write raw SQL — always use the ORM/query builder]
- [e.g., Never import from `../../../` — use absolute paths]
- [e.g., Never commit secrets — use env vars]
- [e.g., All user input must be validated before use]

### Common Patterns in This Codebase
```[language]
// Example: How we handle API errors
try {
  const result = await service.doThing(input);
  return res.json({ success: true, data: result });
} catch (err) {
  return res.status(500).json({ success: false, error: err.message });
}
```

### What NOT to Do
- [e.g., Don't create new utility functions without checking if one already exists in `src/utils/`]
- [e.g., Don't modify the DB schema directly — create a migration]
- [e.g., Don't add dependencies without checking with the human first]

### Current Focus
[What is being actively worked on right now? What should the AI prioritize?]
```

---

## Section 8: Scope & Feature List

Use MoSCoW prioritization.

```markdown
## 8. Scope & Feature List

### Must Have (MVP)
- [ ] [Feature 1: e.g., User registration and login]
- [ ] [Feature 2]
- [ ] [Feature 3]

### Should Have (v1.1)
- [ ] [Feature]
- [ ] [Feature]

### Could Have (future)
- [ ] [Feature]
- [ ] [Feature]

### Will NOT Have (explicit out of scope)
- [e.g., Mobile native app — web responsive only]
- [e.g., Real-time collaboration — async only]
```

---

## Section 9: Milestones & Timeline

```markdown
## 9. Milestones & Timeline

| Milestone | Description | Target Date | Status |
|-----------|-------------|-------------|--------|
| M0: Setup | Repo, tooling, CI, base architecture | [date] | [ ] Not started |
| M1: Core | [Core feature group] | [date] | [ ] Not started |
| M2: MVP | [MVP feature complete, internal testing] | [date] | [ ] Not started |
| M3: Beta | [External users, feedback loop] | [date] | [ ] Not started |
| M4: v1.0 | [Production ready, documented] | [date] | [ ] Not started |

**Status key:** [ ] Not started | [~] In progress | [x] Done | [!] Blocked
```

---

## Section 10: Task Breakdown

Break down at least the current/next milestone into atomic tasks. Use this format:

```markdown
## 10. Task Breakdown

### M0: Setup [current milestone]

- [ ] Initialize repo with chosen framework boilerplate
- [ ] Configure ESLint + Prettier + TypeScript strict
- [ ] Set up CI pipeline (GitHub Actions / etc)
- [ ] Configure environment variable management
- [ ] Set up database and run initial migration
- [ ] Deploy skeleton app to staging environment
- [ ] Write README with local setup instructions

### M1: [Next Milestone Name]

- [ ] [Atomic task — should be completable in 1–4 hours]
- [ ] [Task]
- [ ] [Task]

### Backlog (unprioritized)

- [ ] [Task not yet assigned to a milestone]
```

**Atomic task rule:** If a task takes more than half a day, break it down further.

---

## Section 11: Decision Log

Every non-trivial decision should be recorded here. This prevents re-litigating the same debates.

```markdown
## 11. Decision Log

| # | Date | Decision | Rationale | Alternatives Considered |
|---|------|----------|-----------|------------------------|
| 1 | [date] | [e.g., Use PostgreSQL over MongoDB] | [e.g., Relational data model, team familiarity, ACID guarantees needed] | [MongoDB (rejected: schema flexibility not needed), SQLite (rejected: not suitable for multi-user)] |
| 2 | [date] | | | |
```

---

## Section 12: Risk Register

```markdown
## 12. Risk Register

| # | Risk | Likelihood | Impact | Mitigation |
|---|------|-----------|--------|-----------|
| 1 | [e.g., Third-party API rate limits] | Medium | High | [Cache responses, implement backoff, have fallback data] |
| 2 | [e.g., Scope creep] | High | Medium | [Strict MoSCoW process, weekly scope review] |
| 3 | | | | |

**Likelihood/Impact:** Low / Medium / High
```

---

## Section 13: Dependencies & Integrations

```markdown
## 13. Dependencies & Integrations

### External Services
| Service | Purpose | Auth method | Status | Fallback |
|---------|---------|-------------|--------|---------|
| [e.g., Stripe] | [Payments] | [API key] | [Configured] | [None — blocking] |
| | | | | |

### Internal Dependencies
- [e.g., Shared auth service at `services/auth/`]
- [e.g., Design system components from `src/components/ui/`]

### Environment Variables Required
```env
# Required
DATABASE_URL=
AUTH_SECRET=

# Optional (has defaults)
LOG_LEVEL=info
CACHE_TTL=3600
```
```

---

## Section 14: Testing Strategy

```markdown
## 14. Testing Strategy

### Test Types
| Type | Tool | Coverage target | Location |
|------|------|----------------|----------|
| Unit | [Jest / Vitest / pytest] | 80%+ for utils/services | `*.test.ts` co-located |
| Integration | [Supertest / httpx] | Key API routes | `tests/integration/` |
| E2E | [Playwright / Cypress] | Critical user flows | `tests/e2e/` |

### What Must Be Tested
- All service layer functions (pure business logic)
- All API endpoints (happy path + error cases)
- [Add project-specific critical paths]

### What Can Be Skipped
- UI layout/styling (visual regression not needed unless specified)
- Trivial wrappers or boilerplate

### Running Tests
```bash
npm test              # Unit tests
npm run test:e2e      # E2E (requires running dev server)
npm run test:coverage # Coverage report
```
```

---

## Section 15: Deployment & Operations

```markdown
## 15. Deployment & Operations

### Environments
| Env | URL | Deploy trigger | Config |
|-----|-----|---------------|--------|
| Local | localhost:3000 | Manual | `.env.local` |
| Staging | [url] | Push to `main` | `.env.staging` |
| Production | [url] | Manual tag/release | `.env.production` |

### Deploy Process
```bash
# Staging
git push origin main  # auto-deploys

# Production
git tag v1.0.0
git push origin v1.0.0
# Then: [manual steps if any]
```

### Monitoring & Observability
- **Error tracking:** [Sentry / None]
- **Logs:** [Where to find them]
- **Uptime:** [UptimeRobot / None]

### Rollback Plan
[e.g., Revert to previous Vercel deployment via dashboard / re-tag previous commit]
```

---

## Section 16: Changelog

```markdown
## 16. Changelog

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | [date] | Initial plan.md created |
```
