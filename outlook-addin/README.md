# Choice Leadership Mail Studio — Outlook automatic formatting add-in

This add-in provides the automatic HTML insertion requested for Choice Leadership Mail Studio.

## What it does
When the app opens a new Outlook message with a `[[CHOICE_HTML_BEGIN]]...[[CHOICE_HTML_END]]` transport token in its body, Outlook fires the `OnNewMessageCompose` event. The add-in reads the current compose body, decodes the HTML payload, replaces the token with the formatted message, and preserves content outside the token range, including an Outlook signature inserted after it.

The add-in does not use Microsoft Graph, does not send email, and does not request or store the user's Outlook password. It uses Outlook's native Office.js compose API to read and update the message currently being composed. It requires `ReadWriteItem` permission for that current item.

## Required one-time organisation setup
**A Microsoft 365 administrator must deploy this event-based add-in.** Microsoft documents that event-based add-ins do not automatically activate when an end user merely installs one from the Office Store; automatic activation requires admin-managed deployment or an eligible Marketplace listing.

1. Open the Microsoft 365 admin center.
2. Go to **Settings → Integrated apps → Upload custom apps**.
3. Upload `manifest.xml` from this folder.
4. Assign the add-in to the intended users or group.
5. Complete the Microsoft admin consent/deployment flow.
6. Refresh Outlook Web after deployment.

Microsoft documentation:
- Event-based activation and deployment: https://learn.microsoft.com/en-us/office/dev/add-ins/develop/event-based-activation
- OnNewMessageCompose walkthrough: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/on-new-compose-events-walkthrough
- Outlook message body APIs: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/insert-data-in-the-body

## Website setting
After the add-in has been deployed to the user, enable **Enable automatic Outlook formatting (IT add-in required)** in Choice Leadership Mail Studio before opening an Outlook email. The website sends an encoded HTML transport token. The add-in replaces that token automatically when Outlook opens the compose item.

Do not enable the website setting before IT setup. Without the add-in, Outlook will display the transport token instead of the formatted body.

## Compatibility
The manifest targets Outlook on the web and the new Outlook for Windows through a browser runtime. Event-based activation requires Mailbox requirement set 1.10 or later and an Outlook client that supports `OnNewMessageCompose`.
