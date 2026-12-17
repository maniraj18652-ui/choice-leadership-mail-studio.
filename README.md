# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Workflow
1. Upload the AMFI winners PDF and recipient master Excel workbook.
2. Extract winners, runner-ups, ARN / INA identifiers, categories and city or experience bands.
3. Consolidate multiple recognitions for the same candidate and exact-match the name to the contact workbook.
4. Select a candidate, review the extracted awards, edit the subject and message, and preview the formatted HTML.
5. Click **Open formatted Outlook draft**. A new Outlook message opens with the matched recipient (when found), subject and message content. Review it and click **Send** yourself.

## Automatic Outlook formatting
The app can insert the HTML version automatically into Outlook through the included event-based Office add-in. The add-in replaces the app's temporary HTML transport marker with the formatted message using Outlook's Office.js compose API. It does not use Microsoft Graph, does not ask for the user's Outlook password, and does not send messages. It requires `ReadWriteItem` permission for the currently composed email.

**One-time setup is required:** a Microsoft 365 administrator must deploy `outlook-addin/manifest.xml` to the intended users or group using Microsoft 365 admin center → Settings → Integrated apps → Upload custom apps. After deployment, refresh Outlook Web and tick **Choice Outlook formatting add-in has been installed by IT** in the website. The main button then sends the HTML marker for the installed add-in to replace automatically.

Do not tick the add-in option before deployment. Without the add-in, Outlook will show the temporary marker rather than the formatted message. Leave it unticked to use the plain-text Outlook prefill fallback.

Microsoft documentation:
- Event-based activation: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/autolaunch
- New-message compose event: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/on-new-compose-events-walkthrough
- Outlook body API: https://learn.microsoft.com/en-us/javascript/api/outlook/office.body?view=office-js

## Privacy
PDF and master data are processed locally in the browser. The app has no Microsoft Graph sign-in, does not connect to or store Outlook credentials, and does not send emails. The user reviews and sends each message in Outlook.
