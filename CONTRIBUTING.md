# Contributing to AI Knowledge Pack

Thanks for helping improve AI Knowledge Pack. This project is intentionally small, local-first, and designed for non-technical users.

## What This Project Is

AI Knowledge Pack extracts reusable knowledge from AI chats and working documents.

It is not a chat migration tool. Please avoid contributions that focus on recreating chat history inside another AI platform. The goal is to turn useful work into portable Markdown knowledge.

## Development Setup

Prerequisites:

- Node.js 20.9 or newer
- npm

Run locally:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Before opening a pull request:

```bash
npm run lint
npm run build
```

## Project Boundaries

For the MVP, contributions should preserve these constraints:

- No authentication
- No cloud storage
- No payments
- No databases
- No server-side document upload path
- No required API keys
- No remote AI calls for extraction

Everything should keep working locally in the browser.

## Where To Start

Good first issues usually involve:

- Improving copy clarity
- Improving keyboard and screen-reader usability
- Adding sample files
- Improving category detection tests through sample data
- Tightening Markdown output structure
- Improving zip file names and output organisation

Maintainers keep draft follow-up issues in [`docs/issues/future-contributor-issues.md`](./docs/issues/future-contributor-issues.md) until the public GitHub repository is ready for issues.

Larger contributions usually involve:

- Adding local parsers for more formats
- Improving extraction heuristics
- Adding import adapters for specific AI export formats
- Improving preview and review workflows

## Code Guide

- Keep UI changes inside `src/components/knowledge-pack` unless they affect global app shell.
- Keep extraction logic inside `src/lib/knowledge-pack`.
- Prefer small, readable functions over large abstractions.
- Keep all file processing local to the browser unless the project direction explicitly changes.
- Use TypeScript types from `src/lib/knowledge-pack/types.ts`.
- Keep copy plain and non-technical.

## Pull Request Checklist

- The change keeps the app local-first.
- The change does not add accounts, payments, databases, or cloud storage.
- `npm run lint` passes.
- `npm run build` passes.
- README or roadmap updates are included when user-facing behavior changes.
- Sample data is included when adding or changing extraction behavior.

## Reporting Security or Privacy Issues

Do not open a public issue for sensitive security or privacy findings. Use the private reporting path described in `SECURITY.md`.
