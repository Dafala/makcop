# DataCoP Community — staging deployment

Project: Dafala/makcop
Branch: feature/community-auth

## Architecture

The existing React + Vite frontend and the Node.js API are served by ONE Node.js Project on a staging domain.
The Express application serves Vite's dist/ directory and mounts the API at /api/community.
This provides same-origin cookie-based authentication and avoids third-party-cookie limitations.

The live static website on datacop.musph.ac.ug is NOT changed by this branch.

## SiteGround setup (by authorized host administrator)

1. Create a new Node.js Project and select the private GitHub repository Dafala/makcop.
   Grant SiteGround's GitHub integration access to this repository only, if prompted.
2. Select branch feature/community-auth, not main.
3. Node.js version: a supported Node 22 LTS version (or another compatible >=20 release).
4. Framework: Node.js / Express. Project root: repository root.
5. Build command: npm run build:staging
6. Start command: npm start (or use the root package.json start script).
7. First use SiteGround's temporary domain, then assign staging.datacop.musph.ac.ug if approved.
   Do not switch or overwrite datacop.musph.ac.ug.
8. Set environment variables in the protected SiteGround Project settings, never in GitHub:
   NODE_ENV=production
   ROBOTS_NOINDEX=true
   FRONTEND_URL=https://<actual-staging-domain>
   DB_HOST=<host supplied by SiteGround>
   DB_PORT=3306
   DB_NAME=<staging database>
   DB_USER=<least-privilege database user>
   DB_PASSWORD=<private>
   SMTP_HOST=<authorized SMTP hostname>
   SMTP_PORT=465 (or the confirmed alternative)
   SMTP_SECURE=true (if using port 465)
   SMTP_USER=info@datacop.musph.ac.ug
   SMTP_PASSWORD=<private authorized credential>
   EMAIL_FROM=DataCoP Community <info@datacop.musph.ac.ug>
   PRIVACY_POLICY_VERSION=1.0
   PORT=<SiteGround will usually supply this; do not override if managed>
9. Run server/schema.sql in the separate staging MySQL database using phpMyAdmin.
   If tables already exist, compare DESCRIBE output; CREATE TABLE IF NOT EXISTS will not alter them.
10. Review build and runtime logs. Confirm /api/health returns JSON.
11. Test registration, email verification, login, /me, logout, resend verification, password reset, and suspended accounts.
12. Publish a DataCoP privacy notice and review retention, account approval policy, and anti-abuse protections before production.

## Local development (optional; no remote MySQL tunnel required)

- For UI work only: npm install && npm run dev
- For API work, use an authorized local test database and SMTP test inbox.
- In vite.config.ts, /api is proxied to localhost:5000 for local work.
- Never enter personal accounts into a live database until deployment security has been validated.

## Production controls still to complete

- Audit login/signup rate limits for proxy configuration and distributed scaling.
- Review privacy notice, data retention/deletion, access controls and account approval.
- Monitor failed authentication attempts and SMTP delivery.
- Set up database backups and session/token expiry cleanup.
- Final end-to-end tests and security review before linking from live site.

