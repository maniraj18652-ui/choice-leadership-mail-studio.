# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool.

## Workflow
1. Upload a text-based awards PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Extract award categories, segments, ranks, zones and recipient names.
4. Consolidate multiple awards per recipient.
5. Match full recipient names against the master workbook and use the email ID only for exact matches.
6. Edit and preview each personalised leadership email.
7. Download an Outlook-ready `.eml` file containing the recipient (when matched), subject, plain-text fallback and formatted HTML body.
8. Open the downloaded `.eml` file in Outlook, review and send.

## Outlook handoff without account sign-in
This app does not sign in to Microsoft 365, request mailbox permissions, use Microsoft Graph, or send email. It creates a local MIME `.eml` file with:
- `X-Unsent: 1` marker for clients that recognise unsent messages.
- UTF-8 encoded subject and message body.
- Optional `To` header when an exact name-to-email match exists.
- A plain-text fallback and a formatted HTML part.

On supported versions of new Outlook for Windows and Outlook on the web, open the `.eml` by double-clicking it or drag it into Outlook's reading pane. If the browser only downloads the file, open it from Downloads. Some Outlook versions may open imported EML files as read-only messages rather than editable drafts; this is controlled by Outlook, not the website. When that happens, use Outlook's Forward or Reply action or create a new message and use the app's **Copy formatted email** button as a fallback.

Microsoft support: https://support.microsoft.com/en-us/outlook/mail/open-eml-msg-and-oft-files-in-new-outlook-and-outlook-on-the-web

## Exact-name contact matching
- Supports `.xlsx`, `.xls`, and `.csv`.
- Scans all worksheets with recognised Name and Email ID column headers.
- Normalises case and repeated spaces, but does not perform partial or fuzzy matching.
- Conflicting email IDs for the same exact name are flagged for review.
- If no exact recipient match exists, the .eml is still generated with an empty To field.
- Never invents email addresses.

## Privacy
PDF and master data are processed locally in the browser. They are not uploaded to an application backend.

## Limitations
- Text-based PDFs only in this MVP; scanned/image-only PDFs need OCR.
- The browser cannot silently launch Outlook or insert HTML into a separate Outlook window. The no-login handoff is a downloadable .eml file which the user opens in Outlook.
- No application login/SSO is included. Do not distribute sensitive contact data or use it as an internal production system until organisational access control is added.
