# Maintaining Roster IO

- Preserve the Angular/Material interface, Facebook accounts, roster/event editing, RSVP data and calendar feeds.
- Shared project: `firebase-mismith`; database root `/roster-io`; tenant `roster-io-wdm20`.
- Use Node from `.nvmrc`; `npm run build` assembles the existing CSS/images with updated source. No root dependency install is required.
- Calendar function: `npm --prefix functions ci` and `npm --prefix functions test`.
- Deploy: `npx -y firebase-tools@15.38.1 deploy --project firebase-mismith --config firebase.consolidated.json --only hosting,functions:roster`.
- Shared rules protect private user/email records and enforce roster permissions; public display profiles are under `data/profiles`. Never deploy legacy root rules into the shared project.
- Original email/reminder server is preserved in `index.js` but is NOT part of this deployment. Its background workers would reactivate old recipients/queues. Do not run or deploy it without explicit approval to resume emails.
- Historical credentials have been removed from the current server code but remain in Git history and private backups. This is a public, archived source repository; keep account data and private backups out of Git. The archived server requires FB_AUTH_TOKEN and POSTMARK_TOKEN from the environment; any restored email service must use fresh provider-managed secrets. Do not reuse historical credentials.
- AngularFire Helper 2.1.5 and angular-ui-router-title 0.0.4 are vendored from their original tags; obsolete Opbeat reporting is removed from the client.
- Real Facebook login, existing rosters, editing and RSVP checks are required before final source retirement. The original domain currently has no DNS record.

## Retirement completed

- Owner Facebook login, existing rosters, calendar and reversible RSVP passed; the original `firebase-roster-io` project is retired. Email workers remain inactive.
- Earlier pre-retirement gates above have been completed. Deploy only the consolidated site in `firebase-mismith`. Public Facebook App Review remains deferred; owner/admin use is verified.

## Security maintenance (December 2026)

- Canonical shared rules and tests: [mismith/archive](https://github.com/mismith/archive/blob/main/DATABASE_SECURITY.md). Public previews remain available; account secrets and emails are private.
- Use the app tenant and public profile projections; never expose private user records or accept client-written global administrator flags.
- Keep the repository archived after authorized maintenance.
