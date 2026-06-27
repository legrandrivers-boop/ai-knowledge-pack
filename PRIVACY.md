# Privacy Policy

Last updated: June 27, 2026

AI Knowledge Pack is a local-first, open-source application. This policy describes the current v0.1.0 release.

## What This App Collects

AI Knowledge Pack does not collect personal information.

The current release does not include:

- user accounts
- authentication
- analytics
- tracking scripts
- advertising
- cookies
- payment processing
- backend services
- cloud storage
- a database
- remote AI API calls

## How Files Are Processed

Files are processed locally in your browser after you choose or drop them into the app.

The app reads supported text files, extracts reusable knowledge with local heuristic rules, shows a preview, and creates a Markdown zip file in the browser for you to download.

AI Knowledge Pack does not intentionally upload, transmit, store, or retain the contents of your source files.

## Local-First Architecture

The current release is a client-side Next.js application. The knowledge extraction and zip generation logic runs in the browser.

There are no API routes for processing documents, no server-side document upload path, no user database, and no cloud storage integration in the current release.

Your browser, operating system, file manager, or GitHub/npm hosting environment may keep their own local or service logs outside this project. Those systems are not controlled by AI Knowledge Pack.

## No Tracking Or Analytics

The current release does not include analytics, telemetry, tracking pixels, advertising scripts, or third-party tracking code.

## No Accounts

AI Knowledge Pack does not create accounts, ask users to sign in, or store user profiles.

## Future AI API Integrations

Optional AI API integrations may be considered in future releases. They are not part of the current release.

If a future release adds AI API support, data will only be sent to an AI provider if the user explicitly enables that integration and chooses what to process. The privacy documentation must be updated before such a feature is released.

## Contact

For privacy questions, open a GitHub Discussion or issue in the project repository.

Do not post private documents, credentials, customer data, or sensitive AI chat exports in public issues or discussions. For sensitive security or privacy reports, use the private reporting path described in [SECURITY.md](./SECURITY.md).
