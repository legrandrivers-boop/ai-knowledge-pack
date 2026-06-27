# Future Contributor Issue Drafts

These are non-blocking follow-up issues identified during the v0.1.0 production readiness review. They are intentionally not implemented for the first release.

Maintainers can copy these into GitHub Issues after the public repository is created.

## Improve extraction and Markdown rendering test coverage

Labels: `good first issue`, `testing`

Add focused tests for `src/lib/knowledge-pack` covering sample input files, category counts, source references, review markers, and generated zip file names.

Acceptance criteria:

- Tests cover `buildKnowledgePack`.
- Tests cover generated Markdown file structure.
- Tests can run locally without network access.

## Capture real browser screenshots

Labels: `documentation`, `good first issue`

Replace or supplement the lightweight SVG demo assets with browser-captured screenshots from the running app.

Acceptance criteria:

- Include empty state, summary/preview state, and export state.
- Use sample data only.
- Do not include private files or real customer data.

## Add local parser support for common document formats

Labels: `enhancement`, `local-first`

Add local-only parsing for one common unsupported format such as `.docx` or `.pdf`.

Acceptance criteria:

- Parsing happens in the browser or fully local runtime.
- No source file contents are sent to a remote service.
- Unsupported or failed files still show clear skipped-file messages.

## Improve large-folder handling

Labels: `enhancement`, `usability`

Make large folder imports easier to understand and recover from.

Acceptance criteria:

- Show clearer progress while many files are being read.
- Keep the UI responsive.
- Explain skipped files in plain language.

## Add AI platform export adapters

Labels: `enhancement`, `import`

Add local import adapters for common ChatGPT, Claude, or Copilot export structures.

Acceptance criteria:

- Adapters preserve source file references.
- The app still does not migrate full chat history between platforms.
- The app continues to produce portable Markdown knowledge.

## Run a dedicated accessibility pass

Labels: `accessibility`, `good first issue`

Review keyboard navigation, focus states, screen-reader labels, color contrast, and preview readability.

Acceptance criteria:

- All controls are reachable with keyboard navigation.
- Icon-only controls have accessible names.
- Preview and status regions are understandable to screen readers.

## Add optional copy actions for preview sections

Labels: `enhancement`, `usability`

Add copy-to-clipboard actions for the full pack and individual category previews.

Acceptance criteria:

- Copy actions are explicit user actions.
- No data leaves the browser.
- Success and error states are clear.
