# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction and contact matching
The app extracts winners, runner-ups, ARN / INA registration identifiers, categories and city / experience bands from the AMFI PDF. Multiple recognitions for a candidate are consolidated.

Upload the contact workbook or CSV with an Email ID column and ARN / INA registration column. The app matches ARN / INA first, then falls back to exact full-name matching. Multiple email IDs for one registration record are flagged as ambiguous. The email match report records the match basis.

## Generated email body
Individual and generic award emails do not append **Best Regards** or any sender name, designation or company sign-off. The user's default Outlook signature supplies the sign-off.

The formatted HTML preview and **Copy Calibri 11 bold body** use **Calibri, 11 pt**, with bold recipient names, ranks, categories, city / experience bands and award highlights. Bullets and paragraph spacing are retained.

## Outlook flow: recipient and subject only
Both individual and generic email subjects start with **Choice AMC:**. Click **Open Outlook (To + Subject)**. The direct Outlook Web compose link contains only:
- The matched recipient email, when available.
- The generated subject line.

It deliberately does **not** include a body parameter. Outlook opens a blank message body (plus any default signature configured in Outlook). If an email was not matched, the To field remains blank.

Then click **Copy Calibri 11 bold body**, place the cursor in the blank message area above your default Outlook signature, and paste. If Outlook displays Paste Options, choose **Keep Source Formatting / Paste as is**. Do not press Ctrl+A, because that can remove the default signature.

Review the recipient and message and click **Send** yourself. The website does not connect to Microsoft Graph, request Outlook credentials, or send mail.

## Outlook default font
To make all new Outlook Web messages default to Calibri 11, set **Settings → Mail → Compose and reply → Message format → HTML / Calibri / 11 pt / Regular → Save**. This is an Outlook account-level setting.

## Privacy
PDF and recipient workbook data are processed locally in the browser. The website does not upload these files to an application backend or connect to the user's Outlook mailbox.
