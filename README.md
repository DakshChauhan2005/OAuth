# Google OAuth 2.0 Implementation (Passport.js + Express)

## Description

This repository demonstrates a minimal implementation of Google OAuth 2.0 using Express and Passport.js (`passport-google-oauth20`). It lets users sign in with their Google account and returns the user's profile information to the application.

Core files:
- [server.js](server.js)
- [.gitignore](.gitignore)

## Prerequisites

- Node.js (14+)
- A Google Cloud project with OAuth 2.0 credentials (Client ID and Client Secret)

## Setup

1. Create OAuth credentials in the Google Cloud Console:
   - Go to **APIs & Services → Credentials**
   - Create **OAuth 2.0 Client ID** (Application type: Web application)
   - Add `http://localhost:3000/auth/google/callback` to **Authorized redirect URIs**
   - Save the `CLIENT_ID` and `CLIENT_SECRET`

2. Add environment variables in a `.env` file at the project root:

```
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
PORT=3000
```

(Do not commit `.env`; `.gitignore` already excludes it.)

3. Install dependencies:

```bash
npm install express passport passport-google-oauth20 dotenv
```

4. Run the server:

```bash
node server.js
# or with nodemon
npx nodemon server.js
```

5. Visit the authentication endpoint in your browser:

```
http://localhost:3000/auth/google
```

After consenting, Google will redirect back to `/auth/google/callback` and the server will receive the profile.

## Endpoints

- `GET /` — basic hello
- `GET /auth/google` — starts Google OAuth flow (requesting `profile` and `email` scopes)
- `GET /auth/google/callback` — OAuth callback; handled by Passport

See the handler in [server.js](server.js).

## Workflow (high level)

1. User clicks a "Sign in with Google" link that hits `GET /auth/google`.
2. Passport redirects the user to Google's OAuth consent page.
3. User grants permission; Google redirects back to the app with an authorization code.
4. Passport exchanges the code for tokens and the user profile.
5. The strategy `verify` callback runs (in `server.js`) and receives the profile; the app should find or create a local user and continue.
6. The app responds (in this example, it logs the profile and sends a success message).


## Example profile (what you can expect in `req.user`)

The Google profile typically includes fields such as `id`, `displayName`, `name`, `emails`, `photos`, and `_json` with raw token data. Example snippet (logged output):

```
{
  id: '1----------------------5',
  displayName: 'D---h c------n',
  name: { familyName: 'c-----n', givenName: 'D---h' },
  emails: [ { value: 'da--------------@gmail.com', verified: true } ],
  photos: [ { value: 'https://...s96-c' } ],
  provider: 'google',
  _json: { sub: '1------------------5', email: '...', email_verified: true }
}
```

## Security and production notes

- Use HTTPS in production and set the OAuth redirect URI to your production domain.
- Restrict OAuth client to authorized domains and origins.
- Do not store secrets in source control; use a secrets manager for production.
- Validate and store refresh tokens securely if you need long-lived access.
- Consider using sessions (`express-session`) or JWTs for persistent logins.

## Next steps / suggestions

- Persist users to a database in the Passport `verify` callback.
- Add session support or issue JWTs after authentication.
- Harden input validation and error handling.

---

If you want, I can commit the new file and create a small example `README` badge or add a diagram of the OAuth flow. Would you like me to commit these changes?