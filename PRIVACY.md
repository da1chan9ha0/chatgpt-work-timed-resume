# Privacy

The extension stores one plan (conversation URL/ID, chosen text, schedule, counters, status and a small baseline fingerprint) and the UI language preference in `chrome.storage.local`. It reads the URL, visible composer, user-message history and selected button/error attributes in the explicitly selected conversation to check that a send is appropriate. These checks run locally. No analytics, tracking, external servers, private ChatGPT APIs, cookies, or authentication-token access are implemented.

The only intentional transmission is the user-chosen message through ChatGPT's normal Send button. The website itself is governed by its own terms and privacy policy. The extension requests `alarms`, `storage`, `scripting` and host access to `https://chatgpt.com/*` to schedule, persist and operate on the chosen chat. It does not inject on unrelated sites. Removing the extension clears its local storage according to browser behavior; canceling a plan does not erase its stored record or draft.

Do not post personal conversation URLs, prompts, logs or account information in public issues. Redact them first.
