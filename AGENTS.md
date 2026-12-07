# Maintaining Roster IO

- Preserve the Angular/Material interface, Facebook accounts, roster/event editing, RSVP data and calendar feeds.
- Shared project: `firebase-mismith`; database root `/roster-io`; tenant `roster-io-wdm20`.
- Use Node from `.nvmrc`; `npm run build` assembles the existing CSS/images with updated source. No root dependency install is required.
- Calendar function: `npm --prefix functions ci` and `npm --prefix functions test`.
- Deploy: `npx -y firebase-tools@15.38.1 deploy --project firebase-mismith --config firebase.consolidated.json --only hosting,functions:roster`.
- Shared rules retain original public constants/data reads and tenant-authenticated data/queue writes. Never deploy legacy root rules into the shared project.
- Original email/reminder server is preserved in `index.js` but is NOT part of this deployment. Its background workers would reactivate old recipients/queues. Do not run or deploy it without explicit approval to resume emails.
- The original server contains historical credentials. Keep this repo private; do not copy those credentials into new code, client files, logs or deployment configuration. Any restored email service must use provider-managed secrets.
- AngularFire Helper 2.1.5 and angular-ui-router-title 0.0.4 are vendored from their original tags; obsolete Opbeat reporting is removed from the client.
- Real Facebook login, existing rosters, editing and RSVP checks are required before final source retirement. The original domain currently has no DNS record.

## Retirement completed

- Owner Facebook login, existing rosters, calendar and reversible RSVP passed; the original `firebase-roster-io` project is retired. Email workers remain inactive.
- Earlier pre-retirement gates above have been completed. Deploy only the consolidated site in `firebase-mismith`. Public Facebook App Review remains deferred; owner/admin use is verified.
