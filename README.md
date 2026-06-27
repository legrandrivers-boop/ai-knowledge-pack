# AI Knowledge Pack

AI Knowledge Pack is a free, open-source, local-first web app for turning AI work into portable knowledge.

It helps non-technical users extract useful business context, SOPs, prompt libraries, workflows, automations, decisions, templates, and archive notes from exported AI chats and working documents.

This is not a chat migration tool. It does not move conversations from Claude to ChatGPT, ChatGPT to Copilot, or any other platform-to-platform chat history path. It converts the useful work inside those conversations into clean Markdown knowledge that can be reused in Claude, ChatGPT, Copilot, Obsidian, Notion, GitHub, or any Markdown-friendly system.

![AI Knowledge Pack summary and Markdown preview](./docs/screenshots/02-summary-preview.svg)

## Why This Exists

AI work often gets trapped in chat threads, one-off prompts, notes, SOP drafts, and automation specs. That makes it hard to reuse across teams, tools, and future AI sessions.

AI Knowledge Pack gives users a simple three-step flow:

1. Drop files
2. Build Knowledge Pack
3. Download

Everything runs locally in the browser. There are no accounts, no authentication, no cloud storage, no payments, no databases, and no required API keys.

## Privacy Promise

AI Knowledge Pack is designed so source files stay on your device:

- Files are read by your browser after you choose or drop them.
- The app does not upload source files to a server.
- The app does not call a remote AI model.
- The app does not include analytics, tracking scripts, ads, or telemetry.
- The app does not use authentication, databases, payments, or cloud storage.
- The generated zip is created in the browser and downloaded by you.

This promise describes the current v0.1.0 release. Optional AI API integrations may be considered later, but they are not part of the current release and should only process data if a user explicitly enables them.

## What AI Knowledge Pack Does Not Do

- It does not migrate conversations between AI platforms.
- It does not recreate chat history in another AI product.
- It does not upload files for remote processing.
- It does not store projects in a hosted workspace.
- It does not create accounts or team workspaces.
- It does not use a database, analytics, advertising, cookies, payments, or cloud storage.
- It does not provide legal, financial, engineering, security, compliance, or other professional advice.

## MVP Features

- Drag and drop files or folders
- Scan readable local files in the browser
- Categorise extracted knowledge
- Preview the extracted Markdown before export
- Export a Markdown zip
- Show a summary screen with:
  - Files scanned
  - Prompts found
  - SOPs found
  - Automations found
  - Decisions found

## Categories

The MVP extracts and organises content into:

- Business Context
- SOPs
- Prompt Library
- Workflow Register
- Automation Register
- Decision Log
- Templates
- Archive

## Supported Inputs

The MVP reads text-based files:

- `.txt`
- `.md`
- `.json`
- `.csv`
- `.html`
- `.rtf`
- `.xml`
- `.yml` / `.yaml`
- other readable text files

Binary files such as `.pdf`, `.docx`, `.xlsx`, images, and zipped archives are skipped for now. Future versions can add local parsers for those formats.

## Output

The generated zip contains:

- `README - Start Here.md`
- `AI Knowledge Pack.md`
- `00 Summary.md`
- one Markdown file per category
- `09 Source Inventory.md`

The output is designed to be copied into another AI tool, uploaded into a workspace, or stored in a personal knowledge base.

Each extracted item includes its source file and confidence score. Low-confidence and archive items are marked `Review recommended` so users know what to check before relying on the output.

## Security & Privacy

The current codebase contains no document-processing API routes, tracking scripts, analytics providers, authentication providers, payment integrations, database clients, or cloud storage clients.

All extraction logic lives in [`src/lib/knowledge-pack`](./src/lib/knowledge-pack), and the upload/export UI lives in [`src/components/knowledge-pack`](./src/components/knowledge-pack). Files are processed through browser file APIs after the user selects them.

Before publishing a release, maintainers should rerun:

```bash
npm run lint
npm run build
```

They should also review any new dependency, parser, or integration for privacy impact before merging it.

## Legal Documents

- [Privacy Policy](./PRIVACY.md)
- [Terms Of Use](./TERMS.md)
- [Disclaimer](./DISCLAIMER.md)
- [Security Policy](./SECURITY.md)
- [MIT License](./LICENSE)

## Demo

Demo screenshot assets are in [`docs/screenshots`](./docs/screenshots):

- [Empty state](./docs/screenshots/01-empty-state.svg)
- [Summary and preview](./docs/screenshots/02-summary-preview.svg)
- [Export zip](./docs/screenshots/03-export-zip.svg)

Sample input files are in [`sample-data`](./sample-data). Drop the folder into the app to try the MVP.

## Quick Start

Prerequisites:

- Node.js 20.9 or newer
- npm

Install and run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Try the sample data:

1. Start the app with `npm run dev`.
2. Open `http://localhost:3000`.
3. Drop the [`sample-data`](./sample-data) folder into Step 1.
4. Click `Build Knowledge Pack`.
5. Review the summary and export the Markdown zip.

## Project Structure

```text
src/app/
  page.tsx                 App entry point
  layout.tsx               Next.js root layout and metadata
  globals.css              Tailwind theme and global styles

src/components/knowledge-pack/
  knowledge-pack-builder.tsx
                            Three-step local UI

src/lib/knowledge-pack/
  extractor.ts             Local heuristic extraction
  markdown.ts              Markdown pack rendering
  zip.ts                   Browser zip creation
  types.ts                 Shared data model

sample-data/               Local sample inputs for manual testing
docs/screenshots/          Demo screenshot assets
.github/                   Issue templates, discussion templates, CI
```

## Architecture Principles

- Local-first: user files stay in the browser.
- Privacy-first: no server upload path for source documents.
- No accounts: no sign-in, auth provider, or user database.
- No cloud storage: output is downloaded directly by the user.
- Extensible: extraction categories, source adapters, and local parsers are isolated in `src/lib/knowledge-pack`.
- MVP-sized: heuristic categorisation first, more advanced local parsing later.

## Contributing

First-time contributors are welcome. Start with:

- [`CONTRIBUTING.md`](./CONTRIBUTING.md)
- [`ROADMAP.md`](./ROADMAP.md)
- [`CHANGELOG.md`](./CHANGELOG.md)
- [`docs/releases/v0.1.0.md`](./docs/releases/v0.1.0.md)
- [`docs/releases/v0.1.0-checklist.md`](./docs/releases/v0.1.0-checklist.md)
- [`CODE_OF_CONDUCT.md`](./CODE_OF_CONDUCT.md)
- [`SECURITY.md`](./SECURITY.md)
- [`PRIVACY.md`](./PRIVACY.md)
- [`TERMS.md`](./TERMS.md)
- [`DISCLAIMER.md`](./DISCLAIMER.md)
- [`sample-data`](./sample-data)
- [`docs/issues/future-contributor-issues.md`](./docs/issues/future-contributor-issues.md)

Good first contribution areas:

- Improve extraction heuristics
- Add local parser support for common export formats
- Improve accessibility and keyboard flows
- Add sample data that represents real-world AI work patterns
- Improve documentation and onboarding

## Community

Use GitHub Issues for confirmed bugs and scoped feature requests.

Use GitHub Discussions for questions, ideas, workflow examples, and feedback on future platform/source support. Discussion templates are included in [`.github/DISCUSSION_TEMPLATE`](./.github/DISCUSSION_TEMPLATE). Repository maintainers still need to enable Discussions in GitHub repository settings.

## License

MIT. See [`LICENSE`](./LICENSE).
