# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction and contact matching
The app extracts winners, runner-ups, ARN / INA registration identifiers, categories and city / experience bands from the AMFI PDF. Multiple recognitions for a candidate are consolidated.

Upload the contact workbook or CSV with an Email ID column and ARN / INA registration column. The app matches ARN / INA first, then falls back to exact full-name matching. Multiple email IDs for one registration record are flagged as ambiguous. The email match report records the match basis.

## Email styling
The formatted HTML preview and **Copy Calibri 11 bold email** action generate email content in **Calibri, 11 pt**. Bold emphasis is applied to the recipient name, award rank, award category, city / experience band, key award heading and leadership sender name. Paragraph spacing and achievement bullets are retained.

## One-button Outlook workflow
Click **Copy Calibri 11 + Open Outlook**. The app copies the rich HTML and opens Outlook Web with the recipient (when matched), subject and readable message body already prefilled. In Outlook:
1. Click inside the message body.
2. Press **Ctrl+A**.
3. Press **Ctrl+V** to replace the plain-text fallback with the copied Calibri 11 bold HTML email.
4. Review and click **Send**.

The browser cannot silently paste into Outlook's separate editor, so the final paste action is required. The direct Outlook compose deeplink itself accepts plain text, not rich HTML. The copy-and-open button does both preparation steps together without connecting the website to your mailbox.

## Outlook draft and privacy
The website uses the Outlook Web compose deeplink in the current signed-in browser session. It does not connect to Microsoft Graph, request the Outlook password, or send messages. PDF and recipient workbook data are processed locally in the browser and are not uploaded to an application backend.
