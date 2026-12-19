# Phase 2: only if Taifa signs

The concept demo has no database and no logins. Add these only when the site must save data.

## Before choosing a database, ask Taifa IT
- [ ] Where must member data live? (their own server, a Kenyan data centre, or an approved cloud)
- [ ] Is Taifa registered with the Office of the Data Protection Commissioner, and who is the data protection officer?
- [ ] Who approves new forms that collect personal data?

## Then build
- [ ] Separate staging and production databases; never test against production
- [ ] Forms that save data: call-back requests, property site visits, diaspora desk, job applications
- [ ] Access rules on every table (Row-Level Security if Postgres/Supabase), server-side checks with Zod
- [ ] Rate limits on every form and on the Taifa AI endpoint
- [ ] Daily backups, and a restore tested on staging
- [ ] Sentry for crashes (strip names and phone numbers before sending)
- [ ] Analytics only after a cookie consent banner; no session recordings on forms
- [ ] Taifa AI in live mode: server-side key, no member account data, PIN warnings kept
- [ ] Read-only database access for anyone inspecting production
