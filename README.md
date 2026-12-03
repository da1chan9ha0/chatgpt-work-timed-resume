# ChatGPT Work Timed Resume

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Français](README.fr.md)

[v1.3.0 pre-release](https://github.com/da1chan9ha0/chatgpt-work-timed-resume/releases/tag/v1.3.0) · Chrome / Edge · Manifest V3

**A browser fallback when Codex Auto Resume leaves a task paused by a usage limit.** Use it when you can open the same ChatGPT Work conversation on the web and continue the task there.

## When to use it

**Example from December 2, 2026.** Codex Auto Resume initially detected Codex CLI `0.167.0-alpha.4.1`, and its diagnostics then found that the desktop app was running its Codex server with `0.171.0-alpha.13.2`. The newer build passed local compatibility checks. End-to-end recovery on that build was still unverified, and the cause of the missed resume remained undetermined.

Schedule a message such as “Continue” for the expected quota reset time. If ChatGPT’s Send button is still unavailable, the extension keeps the draft and checks again at the interval you choose. When the button becomes available, it submits the message to try to resume the task in the original conversation.

This independent extension uses ChatGPT’s regular web composer after normal quota recovery. Check the conversation to confirm that the task actually resumes after the message is submitted. Live recovery after a Work quota reset remains unverified.

## Features

- One scheduled message per active plan; local time and user-selected chat.
- Automatic retries every 1–30 minutes (default 1), for up to 1–48 hours (default 12).
- Fills the message once; waits for an enabled Send button without forcing it. After a click, retries only when a new explicit quota rejection is detected and the original draft and history are unchanged.
- Stops on a matching new user message, ambiguous delivery, changed draft/history, wrong chat, active generation, or deadline.
- Persistent plan in browser-local extension storage; background alarms; no keyboard or mouse calibration.
- Seven languages: English, 简体中文, 繁體中文, 日本語, Español, Deutsch, Français. Browser language by default, with a manual selector. UI translations are complete; website button/error recognition is best-effort and may not cover every wording.
- No hardcoded account or chat IDs, no external servers, telemetry, or runtime dependencies.

## Install (unpacked)

1. Download and extract a release ZIP, or clone this repository. Use the `extension/` directory containing `manifest.json`.
2. Open `chrome://extensions/` or `edge://extensions/`, enable Developer mode, then choose **Load unpacked** and select `extension/`.
3. Open the intended ChatGPT conversation in exactly one tab. Open the extension popup; choose **Use current tab** or paste its private conversation URL (`https://chatgpt.com/c/<uuid>` or a project conversation ending in `/c/<uuid>`). Do not create a public share link.
4. Enter a start time, message, interval and maximum wait. Click **Check (no send)**, then **Schedule**. A passed check alone does not create a plan.
5. Reopen the popup and confirm Scheduled. Keep the browser running, the target tab open, the machine awake and the website excluded from tab sleeping. The window may be minimized; precise alarm timing is not guaranteed.

**Start now** makes a real send attempt, subject to the same safeguards. Test in a noncritical conversation first. Cancel stops future checks; it cannot undo a click already in flight and does not clear the draft. Do not run two automation tools on the same conversation.

### Updating from v1.2

Cancel any active plan before updating, reload the extension, and schedule again. The migration cancels active legacy plans rather than silently resuming them. Manually clear any old draft if necessary. The folder path may change if you load this as a new unpacked extension; previous local settings may not carry over.

## How it works

`chrome.alarms` wakes the service worker; `chrome.storage.local` persists the plan. `chrome.scripting` injects a bounded DOM operation into the exact selected conversation. A baseline of the visible user-message count and fingerprint is checked before a click. The worker serializes requests; unknown outcomes stop rather than blindly resend. No hidden endpoints or authentication tokens are accessed. See [Privacy](PRIVACY.md) and [Security](SECURITY.md).

Known limitations: a page that never refreshes its quota state may remain blocked until the deadline. The extension does not automatically reload the website. Missing/ambiguous selectors, tab closure, changed history, crashes during sending, or uncertain submission can stop the plan. An accepted-looking UI message may still be rejected downstream. Browser/system throttling, sleep, sign-in expiration and site changes can prevent delivery. Native desktop-only Codex chats are outside scope.

## Development and tests

Runtime: plain JavaScript, HTML and CSS, no build step. `extension/_locales/` holds translations. The repository includes offline tests; they do not send real messages or require a ChatGPT account.

```sh
node tests/check.mjs
node tests/scheduler.mjs
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
python tests/browser_test.py
```

The browser test uses synthetic DOM fixtures, substituted origin/path and accelerated waits; it is not a live ChatGPT integration test. To use an installed Chromium, set `CHROMIUM_PATH` to its executable. See [TESTING.md](TESTING.md) for manual acceptance checks and [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidance.

## License

MIT, see [LICENSE](LICENSE). ChatGPT and OpenAI names identify the compatible service; no affiliation or endorsement is implied.
