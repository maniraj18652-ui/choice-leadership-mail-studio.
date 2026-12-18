# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction and contact matching
The app extracts winners, runner-ups, ARN / INA registration identifiers, categories and city / experience bands from the AMFI PDF. Multiple recognitions for a candidate are consolidated.

Upload the contact workbook or CSV with an Email ID column and ARN / INA registration column. The app matches ARN / INA first, then falls back to exact full-name matching. Multiple email IDs for one registration record are flagged as ambiguous. The email match report records the match basis.

## Set Outlook's default font for all new emails
This preference belongs to the Outlook account, not to the website. To make every new Outlook Web message start in Calibri 11:
1. Open Outlook Web and click **Settings** (gear).
2. Go to **Mail → Compose and reply**.
3. Under **Message format**, set the compose format to **HTML**.
4. Set **Font: Calibri**, **Size: 11**, and **Style: Regular**.
5. Click **Save**.

Set the same preference for replies / forwards too if Outlook shows a separate setting for those. Microsoft's instructions: https://support.microsoft.com/en-us/outlook/mail/change-the-default-font-or-text-color-for-email-messages-in-outlook

## Format and open the generated draft
The app's rich HTML preview and **Copy Calibri 11 bold email** action use **Calibri, 11 pt**. Bold emphasis is applied to the recipient name, award rank, award category, city / experience band, key award heading and leadership sender name. Paragraph spacing and achievement bullets are retained.

1. Click **Copy Calibri 11 bold email** (or **Copy Calibri 11 + Open Outlook**).
2. Outlook Web opens a new draft with the matched recipient (when found), subject and readable message prefilled.
3. Click in the message body, press **Ctrl+A**, then **Ctrl+V** to replace the plain-text body with the rich formatted version.
4. Review the recipient and message, then click **Send** yourself.

The direct Outlook compose deeplink accepts a plain-text body, not rich HTML. The site copies the rich text separately so the user can paste it; it does not connect to the user's mailbox, use Microsoft Graph, request an Outlook password, or send messages.

## Privacy
PDF and recipient workbook data are processed locally in the browser. The website does not upload these files to an application backend or connect to the user's Outlook mailbox.
