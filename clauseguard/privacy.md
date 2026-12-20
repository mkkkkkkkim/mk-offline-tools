# Privacy Policy — ClauseGuard (BYOK Chrome Extension)

**Effective Date:** December 20, 2026

ClauseGuard is designed around a **local-first, Bring-Your-Own-Key (BYOK)** architecture. We do not operate any backend relay, analytics server, or database that collects your contract text or API credentials.

## 1. Informational Tool Only (Not Legal Advice)
ClauseGuard is an automated risk-signal scanner and drafting assistant. Nothing displayed by the extension or its companion web page constitutes legal advice, legal representation, or an attorney-client relationship. Always consult a qualified attorney for binding legal review.

## 2. Offline Contract Scanning
- When you use **Scan offline** or **Use selected text**, all pattern matching runs **100% locally inside your browser**.
- Your contract text is **never transmitted** over the network during offline scans and is not persisted after you close the popup.

## 3. BYOK API Keys (Local Storage Only)
- If you choose to configure an API key for **Google Gemini** or **OpenAI**, your key and selected model name are saved exclusively inside your local browser profile via `chrome.storage.local` (restricted to `TRUSTED_CONTEXTS`).
- ClauseGuard developers cannot view, access, sync, or recover your API key.
- You can permanently delete your stored API key at any time using the **Delete key** button in the extension popup or by uninstalling the extension.

## 4. Direct Transmission to Your Chosen AI Provider
- Contract text is sent over the network **only when you explicitly click "Send text & analyze"**.
- When triggered, the extension sends your pasted/selected text (up to 20,000 characters) and your API key **directly from your browser** over HTTPS to the official endpoint of the provider you selected:
  - **Google Gemini:** `https://generativelanguage.googleapis.com/`
  - **OpenAI:** `https://api.openai.com/`
- No ClauseGuard proxy or intermediary server ever receives, logs, or stores your request or the provider's response.
- Data sent to Google or OpenAI is governed by your own account settings and the respective provider's API terms and privacy policy. Avoid submitting third-party confidential or regulated personal data unless your agreement with your chosen AI provider permits it.

## 5. Permissions Used
- `activeTab` & `scripting`: Used solely when you open the popup or click **Use selected text** to read currently highlighted text on the active tab for local scanning.
- `storage`: Used solely to store your optional BYOK provider preference, model name, and API key locally on your device.
- `host_permissions` (`api.openai.com`, `generativelanguage.googleapis.com`): Used solely to send direct BYOK analysis requests initiated by you.

## 6. Contact
For privacy questions regarding ClauseGuard, please contact support via the official Gumroad product page where you obtained your license.
