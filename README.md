# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool.

## Workflow
1. Upload a text-based awards PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Extract award categories, segments, ranks, zones and recipient names.
4. Consolidate multiple awards per recipient.
5. Match full recipient names against the master workbook and use the email ID only for exact matches.
6. Edit and preview each personalised leadership email.
7. Choose **Open Outlook Web**. The app copies the formatted HTML message to the clipboard and opens a new Outlook Web compose window.
8. The matched recipient and subject are prefilled. Click the message body and press **Ctrl+V** to paste the formatted email, then review and send.

## Outlook Web handoff without app account connection
This app does not sign in to Microsoft 365, request mailbox permissions, use Microsoft Graph, or send email. When the user chooses **Open Outlook Web**, it:
- Copies the email body to the clipboard as both rich HTML and plain text.
- Opens the Outlook Web compose deeplink.
- Prefills the recipient when an exact name-to-email match exists, and pre-fills the subject.
- Leaves the To field blank when no exact email match exists.

The Outlook Web compose deeplink does not accept an HTML body. The user must click the message body and press **Ctrl+V** once to paste the formatted content. Outlook Web may ask the user to sign in to Outlook normally if there is no active browser session; the app itself does not connect to that mailbox or request access.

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
- Text-based PDFs only in this MVP; scanned/image-only PDFs need OCR.
- The app cannot silently paste into Outlook Web. The handoff copies rich HTML to the clipboard, opens Outlook Web, and requires one manual Ctrl+V in the message body.
- No application login/SSO is included. Do not distribute sensitive contact data or use it as an internal production system until organisational access control is added.
