# AI Capstone

AI Capstone project for internship — a Node.js application that integrates AI/LLM capabilities into a full-stack web experience.

## Overview

This repository contains the source code, documentation, and configuration for the AI Capstone project. The goal is to design, build, and demonstrate a production-minded application that uses modern AI tooling while following clear engineering conventions.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js (LTS) |
| Language | TypeScript |
| Backend | Express |
| Frontend | React + Vite |
| AI / LLM | OpenAI API |
| Validation | Zod |
| Testing | Vitest |
| Linting / Formatting | ESLint + Prettier |

See [CLAUDE.md](./CLAUDE.md) for detailed conventions and guidance for AI-assisted development.

## Prerequisites

- [Node.js](https://nodejs.org/) 20 LTS or later
- npm 10+ (included with Node.js)
- An OpenAI API key (set in environment variables)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/madhulikayn/ai-capstone.git
cd ai-capstone

# Install dependencies (once package.json is added)
npm install

# Copy environment template and add your keys (once .env.example is added)
cp .env.example .env

# Start development server (once scripts are defined)
npm run dev
```

## Project Structure

```
ai-capstone/
├── src/              # Application source code
├── tests/            # Unit and integration tests
├── README.md         # Project overview
├── CLAUDE.md         # AI assistant and coding conventions
├── LICENSE           # MIT License
└── .gitignore        # Git ignore rules
```

> Structure will expand as the project is scaffolded (e.g., `client/`, `server/`, or a monorepo layout).

## Scripts

Scripts will be documented here once `package.json` is added. Expected commands:

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |
| `npm run lint` | Lint source files |

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | OpenAI API key for LLM features | Yes |
| `PORT` | Server port (default: `3000`) | No |
| `NODE_ENV` | `development`, `test`, or `production` | No |

## Contributing

1. Create a feature branch from `main`
2. Make changes following the conventions in [CLAUDE.md](./CLAUDE.md)
3. Run tests and lint before opening a pull request
4. Open a PR with a clear description of the change

## License

This project is licensed under the MIT License — see [LICENSE](./LICENSE) for details.
