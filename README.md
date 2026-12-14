# Choice Leadership Mail Studio

A browser-based tool for turning event award-list PDFs into personalised congratulatory email drafts from Choice Mutual Fund leadership.

## Features
- Upload text-based PDFs and extract award categories, segments, ranks and zones.
- Consolidate repeated recipient names into a single profile.
- Optionally match recipient email addresses from a CSV with Name and Email columns.
- Generate editable individual and generic email drafts with configurable leadership sign-off and tone.
- Copy subject/body/full email or open a prefilled Outlook compose draft.
- Uploaded PDF and CSV are processed in the browser; the app does not send email or upload files to a server.

## Run
Open index.html in a modern browser. PDF.js is loaded from cdnjs and requires an internet connection.

## Contacts CSV
Use columns: Name,Email. The PDF itself does not contain email addresses; unmatched contacts stay blank.

## Important limitations
- The parser is designed around the supplied Partners in Excellence award-list layout. Review all extracted records before use.
- Selectable-text PDFs are supported; image-only scanned PDFs are not supported in this MVP.
- Outlook is opened with a draft only. The user must review and send.
- No login or SSO is included. Treat the hosted URL as publicly accessible until organisational authentication is added.
