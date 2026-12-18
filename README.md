# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction and contact matching
The app extracts winners, runner-ups, ARN / INA registration identifiers, categories and city / experience bands from the AMFI PDF. Multiple recognitions for a candidate are consolidated.

Upload the contact workbook or CSV with an Email ID column and ARN / INA registration column. The app matches ARN / INA first, then falls back to exact full-name matching. Multiple email IDs for one registration record are flagged as ambiguous. The email match report records the match basis.

## Email styling
The formatted HTML preview and **Copy Calibri 11 bold email** action generate email content in **Calibri, 11 pt**. Bold emphasis is applied to the recipient name, award rank, award category, city / experience band, key award heading and leadership sender name. Paragraph spacing and achievement bullets are retained.

To preserve this rich formatting in Outlook without an Outlook add-in:
1. Click **Copy Calibri 11 bold email**.
2. Open the Outlook draft.
3. Click in the Outlook message body and paste.

## Outlook draft
Click **Open Outlook draft** to open the Outlook Web compose deeplink in the current signed-in browser session. A matched recipient, subject and complete readable plain-text body are prefilled. If there is no matched email, the To field stays blank. The user reviews and sends the message manually.

The direct Outlook compose deeplink accepts a plain-text body, not a rich HTML body. Therefore the direct link cannot itself set Calibri 11 or bold formatting. Use the formatted-copy steps above to apply the requested appearance without connecting the website to your mailbox. The website does not connect to Microsoft Graph, request the Outlook password, or send messages.

## Privacy
PDF and recipient workbook data are processed locally in the browser. The website does not upload these files to an application backend or connect to the user's Outlook mailbox.
