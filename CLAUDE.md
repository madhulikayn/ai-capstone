# CLAUDE.md — AI Capstone Project Guide

This file provides context for AI coding assistants working in this repository. Follow these conventions unless a task explicitly requires otherwise.

## Project Summary

**AI Capstone** is an internship capstone project: a full-stack Node.js application that integrates AI/LLM features into a user-facing web experience. Prioritize clarity, maintainability, and incremental delivery over premature abstraction.

## Tech Stack

### Core


| Area            | Choice              | Notes                                |
| --------------- | ------------------- | ------------------------------------ |
| Runtime         | Node.js 20 LTS      | Use native ESM where possible        |
| Language        | TypeScript (strict) | Prefer explicit types on public APIs |
| Package manager | npm                 | Lockfile: `package-lock.json`        |




### Backend


| Area       | Choice     | Notes                                         |
| ---------- | ---------- | --------------------------------------------- |
| Framework  | Express    | REST API; keep routes thin, logic in services |
| Validation | Zod        | Validate all external input at boundaries     |
| AI / LLM   | OpenAI SDK | Never commit API keys; use `process.env`      |




### Frontend


| Area       | Choice                  | Notes                                  |
| ---------- | ----------------------- | -------------------------------------- |
| UI library | React 18+               | Functional components and hooks only   |
| Build tool | Vite                    | Fast dev server and production builds  |
| Styling    | CSS Modules or Tailwind | Match whichever is adopted in the repo |




### Tooling


| Area       | Choice                        |
| ---------- | ----------------------------- |
| Testing    | Vitest                        |
| Linting    | ESLint                        |
| Formatting | Prettier                      |
| Git hooks  | Optional: Husky + lint-staged |




## Repository Conventions



### File and folder layout

```
src/
  server/       # Express app, routes, middleware, services
  client/       # React components, pages, hooks
  shared/       # Types, Zod schemas, utilities used by both sides
tests/          # Mirror src/ structure where practical
```

- Use **kebab-case** for file and folder names: `user-service.ts`, `chat-panel.tsx`
- Use **PascalCase** for React components: `ChatPanel.tsx`
- Colocate tests as `*.test.ts` or `*.test.tsx` next to source, or under `tests/`



### TypeScript

- Enable `strict` mode; avoid `any` — use `unknown` and narrow
- Prefer `interface` for object shapes that may be extended; use `type` for unions and aliases
- Export types from `shared/` when used across client and server
- Use `async/await` over raw Promise chains



### Naming


| Kind                  | Convention       | Example              |
| --------------------- | ---------------- | -------------------- |
| Variables / functions | camelCase        | `fetchUserProfile`   |
| Constants             | UPPER_SNAKE_CASE | `MAX_TOKENS`         |
| Classes               | PascalCase       | `ChatService`        |
| Environment variables | UPPER_SNAKE_CASE | `OPENAI_API_KEY`     |
| API routes            | kebab-case paths | `/api/chat-sessions` |




### API design

- RESTful routes under `/api/`
- JSON request/response bodies
- Consistent error shape:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Human-readable description"
  }
}
```

- Use appropriate HTTP status codes (400 validation, 401 auth, 404 not found, 500 server)



### React

- Functional components only; no class components
- Extract reusable logic into custom hooks (`useChat`, `useAuth`)
- Keep components focused; move data fetching and side effects to hooks or services
- Avoid prop drilling beyond two levels — consider context or composition



### AI / LLM integration

- Keep prompts in dedicated modules (e.g., `src/server/prompts/`), not inline in route handlers
- Log token usage in development; never log full prompts containing secrets or PII in production
- Handle rate limits and API errors gracefully with user-friendly messages
- Stream responses when UX benefits from incremental output



### Environment and secrets

- Never commit `.env`, API keys, or credentials
- Document required variables in `.env.example`
- Access secrets only via `process.env` on the server — never expose keys to the client



### Testing

- Write tests for business logic, validators, and critical API paths
- Mock external services (OpenAI) in unit tests
- Prefer descriptive test names: `it('returns 400 when message is empty')`



### Git and commits

- Branch from `main`: `feature/`, `fix/`, `chore/` prefixes
- Commit messages: imperative mood, concise subject (`Add chat streaming endpoint`)
- Keep PRs focused; one logical change per PR when possible



## Commands (once scaffolded)

```bash
npm install          # Install dependencies
npm run dev          # Start dev server(s)
npm run build        # Production build
npm test             # Run tests
npm run lint         # ESLint
npm run format       # Prettier
```



## Assistant behavior

When implementing changes in this repo:

1. **Read before writing** — match existing patterns in nearby files
2. **Minimize scope** — solve the requested task; avoid unrelated refactors
3. **Validate boundaries** — use Zod on API inputs and env config where applicable
4. **Do not add dependencies** without clear need; prefer stdlib and existing packages
5. **Do not create commits** unless explicitly asked
6. **Prefer simple solutions** — no over-engineering or speculative features



## Out of scope (unless requested)

- Changing license or adding proprietary headers
- Adding CI/CD, Docker, or deployment config without being asked
- Large architectural rewrites
- Committing generated files or `node_modules`

