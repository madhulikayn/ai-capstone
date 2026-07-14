# CLAUDE.md — AI Capstone Project Guide

This file provides context for AI coding assistants working in this repository. Follow these conventions unless a task explicitly requires otherwise.

## Project Summary

**AI Capstone** is an internship capstone repository built on **Node.js**. The specific application idea, features, and full tech stack are **not yet decided**. Treat this repo as an early-stage foundation: keep changes focused, avoid locking in frameworks or libraries before they are chosen, and match whatever patterns exist in the codebase once scaffolding begins.

## Tech Stack

### Confirmed

| Area | Choice | Notes |
|------|--------|-------|
| Runtime | Node.js (LTS) | Primary language/runtime for the project |
| Package manager | npm | Lockfile: `package-lock.json` |

### To be decided

The following will be chosen when the capstone direction is finalized. Do not assume specific tools unless they already exist in the repo:

| Area | Status |
|------|--------|
| Language (JavaScript vs TypeScript) | TBD |
| Web framework / API layer | TBD |
| Frontend (if any) | TBD |
| AI / LLM provider and SDK | TBD |
| Database / storage | TBD |
| Validation library | TBD |
| Testing framework | TBD |
| Linting / formatting | TBD |

When adding dependencies or scaffolding, prefer widely adopted Node.js options and document the choice in `README.md`.

## Repository Conventions

### General principles

- **Read before writing** — match existing patterns in nearby files
- **Minimize scope** — solve the requested task; avoid unrelated refactors
- **Keep it simple** — no over-engineering or speculative features
- **Do not create commits** unless explicitly asked
- **Do not add dependencies** without clear need

### File and folder layout

No fixed layout yet. When structure is introduced, prefer a clear separation of concerns (e.g., entry point, routes/handlers, services, utilities, tests). Document the chosen layout in `README.md`.

Naming guidance (adjust if the repo adopts different conventions):

- Use **kebab-case** for file and folder names: `user-service.js`, `chat-handler.js`
- Use **camelCase** for variables and functions
- Use **PascalCase** for classes and constructor-style exports
- Colocate tests next to source or under a dedicated `tests/` directory

### Naming

| Kind | Convention | Example |
|------|------------|---------|
| Variables / functions | camelCase | `fetchUserProfile` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Classes | PascalCase | `ChatService` |
| Environment variables | UPPER_SNAKE_CASE | `API_KEY` |

### Environment and secrets

- Never commit `.env`, API keys, tokens, or credentials
- Document required variables in `.env.example` once they are defined
- Load secrets via environment variables (e.g., `process.env`) — never hardcode them
- Do not expose server-side secrets to client-side code

### AI / LLM integration (when applicable)

- Keep prompts and model configuration in dedicated modules, not scattered through handlers
- Handle API errors, rate limits, and timeouts gracefully
- Avoid logging secrets, API keys, or sensitive user data
- Mock external AI services in tests

### Testing (when tooling is added)

- Test business logic and critical paths
- Mock external services and network calls in unit tests
- Use descriptive test names that explain expected behavior

### Git and commits

- Branch from `main` with clear prefixes: `feature/`, `fix/`, `chore/`
- Commit messages: imperative mood, concise subject (e.g., `Add health check endpoint`)
- Keep pull requests focused; one logical change per PR when possible

## Commands (once scaffolded)

```bash
npm install          # Install dependencies
npm run dev          # Start development
npm run build        # Production build (if applicable)
npm test             # Run tests (once configured)
npm run lint         # Lint (once configured)
```

Exact scripts depend on the stack chosen for the capstone.

## Assistant behavior

When implementing changes in this repo:

1. Check what already exists before introducing frameworks or folder structures
2. If the capstone direction is unclear, implement the smallest useful change or ask for clarification
3. Update `README.md` when adding meaningful dependencies, scripts, or env vars
4. Prefer Node.js built-ins and existing project dependencies over new packages
5. Leave placeholders and TBD sections intact unless the user defines the project scope

## Out of scope (unless requested)

- Choosing or committing to a full application architecture without user direction
- Changing license or adding proprietary headers
- Adding CI/CD, Docker, or deployment config without being asked
- Large architectural rewrites
- Committing generated files or `node_modules`
