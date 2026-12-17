# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool.

## Workflow
1. Upload a text-based awards PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Extract award categories, segments, ranks, zones and recipient names.
4. Consolidate multiple awards per recipient.
5. Match full recipient names against the master workbook and use the email ID only for exact matches.
6. Edit and preview each personalised leadership email.
7. Click **Open Outlook with prefilled email**. Outlook Web opens with the matched recipient (when available), subject and complete message body already filled in. If no exact recipient email is matched, leave To blank and enter it in Outlook.
8. The default one-click handoff fills the complete message body as text with paragraph breaks and bullets; no copy, paste or download is required. For automatic bold/italic HTML styling, deploy the Choice Outlook add-in once through the organisation's Microsoft 365 administrator, then enable **Enable automatic Outlook formatting** in the app.

## Outlook Web handoff

The compose URL uses Outlook's sign-in-safe `redirectTo` pattern: the target compose URL is encoded with spaces preserved as `%20`, periods escaped, and then passed through the OWA authentication route. This is intended to prevent Outlook from falling back to the inbox after sign-in.

The website itself does not sign in to Microsoft 365, use Microsoft Graph, request a mailbox token, or send email.

There are two handoff modes:

- **Direct Outlook mode (default):** one click opens Outlook Web with the matched recipient (when available), subject and complete message body already filled. The default body includes paragraphs and bullets as text; no paste or download is needed.
- **Automatic mode (requires the Choice Outlook add-in):** the app sends an encoded HTML transport token in the new-message body. The Outlook add-in handles the `OnNewMessageCompose` event and replaces the token with HTML using Outlook's native Office.js compose API. It preserves content outside the token range, including a separately inserted Outlook signature.

The automatic add-in does not use Microsoft Graph, does not send messages, and does not request or store the user's Outlook password. It requires `ReadWriteItem` permission to update the message currently being composed. **A Microsoft 365 administrator must deploy this event-based add-in** (Microsoft 365 admin center → Settings → Integrated apps → Upload custom apps) before users enable automatic mode. Do not enable the app's automatic-format toggle before deployment; without the add-in, Outlook will display the transport token instead of the message.

Add-in files:
- Manifest: `outlook-addin/manifest.xml`
- Runtime: `outlook-addin/commands.html`
- Event handler: `outlook-addin/launchevent.js`
- Deployment notes: `outlook-addin/README.md`

Microsoft documentation:
- Event-based activation and deployment: https://learn.microsoft.com/en-us/office/dev/add-ins/develop/event-based-activation
- OnNewMessageCompose walkthrough: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/on-new-compose-events-walkthrough
- Outlook message body APIs: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/insert-data-in-the-body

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
- Automatic rich-text insertion requires the event-based Outlook add-in to be deployed by the organisation's Microsoft 365 administrator and a supported Outlook client.
- Event-based activation is documented for Outlook on the web and new Outlook for Windows with Mailbox requirement set 1.10 or later.
- No app login/SSO or Graph integration is included. The add-in only reads and updates the currently composed item.
- Do not distribute sensitive contact data or use the prototype as an internal production system until organisational access control and required approvals are in place.
