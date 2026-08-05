# AI Capstone

AI Capstone project for internship — a Node.js repository for building and documenting an AI-focused capstone application.

## Overview

This repository will hold the source code, documentation, and configuration for the AI Capstone project. The specific problem, features, and architecture are **not yet decided**; this repo is set up as a starting point for that work.

## Tech Stack

The stack will be chosen once the capstone direction is finalized. For now, the project is scoped to **Node.js**:

| Layer | Technology |
|-------|------------|
| Runtime | Node.js (LTS) |
| Package manager | npm |
| Application stack | TBD |
| AI / LLM provider | TBD |
| Testing / linting | TBD |

See [CLAUDE.md](./CLAUDE.md) for coding conventions and guidance for AI-assisted development.

## Prerequisites

- [Node.js](https://nodejs.org/) LTS or later
- npm (included with Node.js)

Additional requirements (API keys, databases, etc.) will be documented here once the project scope is defined.

## Getting Started

```bash
# Clone the repository
git clone https://github.com/madhulikayn/ai-capstone.git
cd ai-capstone

# Install dependencies (once package.json is added)
npm install

# Copy environment template (once .env.example is added)
cp .env.example .env

# Start development (once scripts are defined)
npm run dev
```

## Project Structure

```
ai-capstone/
├── src/              # Application source code (layout TBD)
├── tests/            # Tests (layout TBD)
├── README.md         # Project overview
├── CLAUDE.md         # AI assistant and coding conventions
├── LICENSE           # MIT License
└── .gitignore        # Git ignore rules
```

The folder layout will be updated when the capstone architecture is chosen.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start the dev server (settings UI at `/`) |
| `npm start` | Same as `npm run dev` |

Optional: set `PORT` (default `3000`) to change the listen port.

## Settings UI

A built-in settings form lets you configure app and model defaults (name, theme, model ID, temperature, tokens, system prompt, streaming). Values are stored in `data/settings.json` locally (gitignored). Copy `data/settings.example.json` for reference. **Do not** put API keys in the form — use `.env` when keys are required.

## Environment Variables

Environment variables will be documented here once the project requirements are defined. Use `.env` for local secrets and commit a `.env.example` template when applicable.

## Contributing

1. Create a feature branch from `main`
2. Make changes following the conventions in [CLAUDE.md](./CLAUDE.md)
3. Run tests and lint before opening a pull request (once tooling is in place)
4. Open a PR with a clear description of the change

## License

This project is licensed under the MIT License — see [LICENSE](./LICENSE) for details.
