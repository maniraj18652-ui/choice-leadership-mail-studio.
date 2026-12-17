# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool.

## Workflow
1. Upload a text-based awards PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Extract award categories, segments, ranks, zones and recipient names.
4. Consolidate multiple awards per recipient.
5. Match full recipient names against the master workbook and use the email ID only for exact matches.
6. Review and edit each personalised plain-text email.
7. Click **Open Outlook with prefilled email**. Outlook Web opens a new compose message with the matched recipient (when available), subject and complete message body filled in.
8. If no exact recipient email is matched, the To field is left blank so you can enter it directly in Outlook. The body remains prefilled.

## Outlook Web handoff
- The email is passed as **plain text**, including paragraph breaks and bullet characters.
- The button opens Outlook Web's compose deeplink through the sign-in-safe `redirectTo` route to preserve the compose destination after sign-in.
- The application does not connect to Microsoft 365, use Microsoft Graph, request mailbox permissions or send email.
- Outlook Web may require the user to sign in normally in the browser. This is the user's normal Outlook session, not an app connection.
- No `.eml` download, formatted clipboard, manual paste or Outlook add-in is used.

## Exact-name contact matching
- Supports `.xlsx`, `.xls`, and `.csv`.
- Scans all worksheets with recognised Name and Email ID column headers.
- Normalises case and repeated spaces, but does not perform partial or fuzzy matching.
- Conflicting email IDs for the same exact name are flagged for review.
- If no exact recipient match exists, Outlook Web opens with the To field blank.
- Never invents email addresses.

## Privacy
PDF and master data are processed locally in the browser. They are not uploaded to an application backend.

## Limitations
- Outlook compose deeplinks support a plain-text message body. Bold, italic, rich HTML, custom fonts and styled signatures are not passed by the link.
- Text-based PDFs only in this MVP; scanned/image-only PDFs need OCR.
- No app login, Microsoft 365 mailbox connection, Graph integration or email sending is included.
- Do not distribute sensitive contact data or use the prototype as an internal production system until organisational access control and required approvals are in place.