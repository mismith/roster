Roster IO
========================

Quickly poll your team roster's availability.


## @TODO

- improve loading screen messaging if angular fails, connectivity issues, etc
- improve user profiles by adding recent activity + upcoming rsvps
- improve notifications with user-selectable preferences
	- send email to roster members on event day to notify them
	- add local notifications for reminders (including push notifications for home screen apps?)
	- send notification when new event is added to roster
	- send notification when new feature is added
	- send notification when user is removed from roster, or promoted/demoted to/from admin
- improve dialogs/forms
	- fix dialog error handling and loading icon issues
	- in dialogs, clone edited object so cancellable changes aren't visible locally
	- allow enter to submit
	- auto-focus first element
- auto-accept invites if invited user's email logs in (and not necessarily to accept that invite)
	- improve invites so someone can be invited to more than 1 roster
- add proper auth to API
- add proper auth to Firebase from Node
- add offline app cache for homescreen app (or native app wrapper?)
- add calendar view
- add (request) subs functionality
- fix floating fab scrolling/positioning on mobile
- add prompt to add to homescreen
- fix back button edge cases

## Archived server credentials

The current archive uses Firebase Hosting and the calendar function in `functions/`.
The original `index.js` email/reminder worker is retained as source only and is not deployed.

- Hard-coded Firebase, Postmark and Opbeat credentials have been removed from current code.
- Opbeat reporting has been removed from the server.
- Starting the old worker requires `FB_AUTH_TOKEN` and `POSTMARK_TOKEN` environment variables. Use fresh provider-managed secrets if email service is ever deliberately restored; never commit credentials.
- Do not run this worker against the migrated database without reviewing its email queues and getting approval to resume emails.
- Historical credentials remain in Git history and private backups. The exposed Firebase secret was revoked, the Postmark token is rejected, and Opbeat is an obsolete integration. This repository is public and archived; account data and private backups remain separate.
