---
trigger: always_on
---

# SECURITY.md

Job: how secrets and credentials are kept out of code, logs, and the browser.

1. No secret is written into a file tracked by version control. Secrets live in environment variables, and environment files are ignored by version control.
   Reason: a committed secret is exposed the moment the repository is shared, and deleting it later does not undo that.

2. No secret uses a name starting `NEXT_PUBLIC_`.
   Reason: Next.js sends every variable with that prefix to the browser.

3. The browser never calls the language model, the embedding service, or the payment provider with a secret. Those calls run on the server.
   Reason: PRD section 8.2. The client only posts to the app's own routes.

4. No log line or error response contains a PIN, an activation code, a session cookie value, an API key, or a webhook secret.
   Reason: FR-3 and FR-1. Logs are seen by more people and tools than the database is.

5. Before installing a package, state in the response its name, what it does, why no existing dependency or short code does the job, and its last publish date from the registry. Wait for approval.
   Reason: every package adds attack surface, and the project handles payments and personal data.

Who may read which member's data is in ACCESS_CONTROL.md. Lockouts and rate limits are in AUTH_AND_SESSIONS.md.