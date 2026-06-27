# Decision Log

## Local-first MVP

Decision made: keep the MVP local-first and browser-only.

Rationale: uploaded AI chats and SOPs may include sensitive client, staff, or operating details. Users should be able to test the tool without creating an account or trusting hosted storage.

Tradeoff: local parsing limits support for binary formats in the first release.

## Markdown zip output

Decision made: export a Markdown zip instead of a proprietary pack format.

Rationale: Markdown works across Claude, ChatGPT, Copilot, Obsidian, Notion, GitHub, and local folders. A zip keeps the pack portable while preserving category files.
