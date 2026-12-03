# Testing

## Offline validation at packaging

- Node syntax, manifest permissions, all 68 translation keys and interpolation tokens in seven locales: passed.
- Chromium synthetic DOM: disabled button to retry to submitted, no duplicate after acceptance, explicit quota rejection to retry, ordinary reset notice not treated as rejection, changed draft, existing draft, wrong chat, ambiguous click, German Send label, French stop label: passed (9 scenarios; the first covers multiple stages).
- Mocked Chrome APIs: scheduled alarm, persistence/restart, retry alarm, terminal stop, cancellation, legacy upgrade and interrupted execution safeguards: passed.
- Fixture substitutes origin/path and accelerates waits; not a live browser extension integration or real ChatGPT test. GitHub Actions workflow is provided but has not run remotely.

## Manual acceptance before promoting release

1. Load unpacked in Chrome and Edge. Check all languages and reopen the popup to confirm the language persists.
2. In a noncritical conversation, Check (no send); verify no message appears. Schedule a short future time, close popup, minimize window, and confirm plan remains stored.
3. Observe real dispatch and matching new user message; verify exactly one message. Confirm the actual task resumes separately.
4. When quota naturally expires, schedule a message after the expected reset, then observe disabled-button waiting and eventual dispatch. Do not artificially exhaust or evade limits.
5. Test cancellation, draft edits and duplicate tabs. Verify no further automatic sends when stopped.
6. Update from v1.2 with a harmless active plan and confirm it is canceled, not executed silently.

Record browser version, extension version and page language. Avoid public screenshots of private chats. Until live testing passes, label releases pre-release/beta.
