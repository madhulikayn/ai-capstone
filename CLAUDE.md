# CLAUDE.md — AI Capstone Project Guide

This file provides context for AI coding assistants working in this repository. Follow these conventions unless a task explicitly requires otherwise.

## Project Summary

**AI Capstone** is an internship capstone repository built on **Node.js**. The specific application idea, features, and full tech stack are **not yet decided**. Treat this repo as an early-stage foundation: keep changes focused, avoid locking in frameworks or libraries before they are chosen, and match whatever patterns exist in the codebase once scaffolding begins.

## Tech Stack

### Confirmed


| Area            | Choice        | Notes                                    |
| --------------- | ------------- | ---------------------------------------- |
| Runtime         | Node.js (LTS) | Primary language/runtime for the project |
| Package manager | npm           | Lockfile: `package-lock.json`            |




### To be decided

The following will be chosen when the capstone direction is finalized. Do not assume specific tools unless they already exist in the repo:


| Area                                | Status |
| ----------------------------------- | ------ |
| Language (JavaScript vs TypeScript) | TBD    |
| Web framework / API layer           | TBD    |
| Frontend (if any)                   | TBD    |
| AI / LLM provider and SDK           | TBD    |
| Database / storage                  | TBD    |
| Validation library                  | TBD    |
| Testing framework                   | TBD    |
| Linting / formatting                | TBD    |


When adding dependencies or scaffolding, prefer widely adopted Node.js options and document the choice in `README.md`.

## Coding Standards



### Naming conventions

Use consistent, descriptive names. Prefer clarity over brevity.

**Files and folders**

- **kebab-case** for file and directory names: `user-service.js`, `chat-handler.js`
- Test files: `*.test.js` or `*.spec.js`, colocated with source or under `tests/`
- Entry points and config files may follow tool conventions (e.g., `package.json`, `index.js`)

**Code identifiers**


| Kind                  | Convention                    | Example                          |
| --------------------- | ----------------------------- | -------------------------------- |
| Variables             | camelCase                     | `userId`, `responseData`         |
| Functions             | camelCase                     | `fetchUserProfile`, `parseInput` |
| Constants             | UPPER_SNAKE_CASE              | `MAX_RETRIES`, `DEFAULT_TIMEOUT` |
| Classes               | PascalCase                    | `ChatService`, `ApiClient`       |
| Private / internal    | leading underscore (optional) | `_cache`, `_validate`            |
| Environment variables | UPPER_SNAKE_CASE              | `API_KEY`, `PORT`                |


**General naming rules**

- Use nouns for variables and properties; use verbs for functions and methods
- Avoid single-letter names except for short loops (`i`, `j`) or well-known idioms
- Avoid abbreviations unless widely understood (`id`, `url`, `api` are fine)
- Export one primary thing per module when practical; name the file after that export



### Commit message guidelines

Follow a clear, consistent format so history stays readable.

**Format**

```
<type>: <short subject>

[optional body]
```

**Types**


| Type       | Use for                                                 |
| ---------- | ------------------------------------------------------- |
| `feat`     | New feature or capability                               |
| `fix`      | Bug fix                                                 |
| `docs`     | Documentation only                                      |
| `style`    | Formatting, whitespace (no logic change)                |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test`     | Adding or updating tests                                |
| `chore`    | Tooling, deps, config, maintenance                      |


**Rules**

- Subject line: imperative mood, lowercase after the type, no trailing period
  - Good: `feat: add health check endpoint`
  - Bad: `Added health check endpoint.` or `fixing bug`
- Keep the subject under ~72 characters
- Use the body for *why* the change was made, not just *what* changed
- One logical change per commit when possible
- Reference issues in the body when applicable: `Closes #12`

**Branch naming**

- Branch from `main` with prefixes: `feature/`, `fix/`, `chore/`, `docs/`
- Use kebab-case in branch names: `feature/user-auth`, `fix/rate-limit-handler`



### Code formatting rules

Apply these defaults for JavaScript/Node.js code until a formatter (e.g., Prettier) is configured. Once tooling is added, run the project formatter and treat its output as the source of truth.

**Indentation and spacing**

- 2 spaces for indentation (no tabs)
- One statement per line where reasonable
- Space after keywords: `if (`, `for (`, `while (`
- Space around operators: `a + b`, `x === y`
- No space before function parentheses: `function foo()` or `foo()`

**Braces and blocks**

- Opening brace on the same line for functions, conditionals, and loops (K&R / 1TBS style)
- Always use braces for multi-line blocks; omit only for single-line early returns if the project already does so

**Strings and quotes**

- Use single quotes for strings unless the string contains a single quote
- Use template literals for interpolation and multi-line strings

**Imports and modules**

- Use ES modules (`import` / `export`) or CommonJS (`require` / `module.exports`) consistently within a file — match the prevailing style in the repo
- Group imports: built-in Node modules first, then external packages, then local modules
- Remove unused imports and variables

**Line length and file hygiene**

- Prefer lines under 100 characters; break long expressions across lines with consistent indentation
- End every file with a single newline
- No trailing whitespace
- No commented-out dead code in commits — delete it or restore it

**Comments**

- Code should be mostly self-explanatory; comment non-obvious logic, trade-offs, or constraints
- Use `//` for single-line comments; `/* */` for multi-line blocks when needed
- Do not add comments that merely restate what the code does

**Error handling**

- Handle errors explicitly; avoid empty `catch` blocks
- Prefer `async`/`await` with `try`/`catch` over unhandled promise rejections
- Throw or return errors with clear, actionable messages



## Repository Conventions



### General principles

- **Read before writing** — match existing patterns in nearby files
- **Minimize scope** — solve the requested task; avoid unrelated refactors
- **Keep it simple** — no over-engineering or speculative features
- **Do not create commits** unless explicitly asked
- **Do not add dependencies** without clear need



### File and folder layout

No fixed layout yet. When structure is introduced, prefer a clear separation of concerns (e.g., entry point, routes/handlers, services, utilities, tests). Document the chosen layout in `README.md`. See **Coding Standards** for naming and formatting rules.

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



### Pull requests

- Keep PRs focused; one logical change per PR when possible
- Follow commit and branch conventions in **Coding Standards**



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



## Project Rules Learned

1. Every form must include explicit validation for all required fields before allowing submission.
2. Every new feature must include automated tests covering both valid and invalid user input.
3. All form controls must have accessible labels and support complete keyboard navigation.
4. AI-generated code must be reviewed before committing, especially for unexpected files or assumptions.
5. Run the full test suite before considering any implementation complete.

