# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction and contact matching
The app extracts winners, runner-ups, ARN / INA registration identifiers, categories and city / experience bands from the AMFI PDF. Multiple recognitions for a candidate are consolidated.

Upload the contact workbook or CSV with an Email ID column and ARN / INA registration column. The app matches ARN / INA first, then falls back to exact full-name matching. Multiple email IDs for one registration record are flagged as ambiguous. The email match report records the match basis.

## Outlook draft
Click **Open Outlook draft** to open the Outlook Web compose deeplink in the current signed-in browser session. A matched recipient, subject and complete readable plain-text body are prefilled. If there is no matched email, the To field stays blank. The user reviews and sends the message manually.

The direct Outlook compose deeplink accepts a plain-text body, not a rich HTML body. The app displays a formatted HTML preview, but this no-mailbox-connection workflow deliberately sends only readable text so that no encoded Base64 transport marker can appear in the email. The website does not connect to Microsoft Graph, request the Outlook password, or send messages.

## Privacy
PDF and recipient workbook data are processed locally in the browser. The website does not upload these files to an application backend or connect to the user's Outlook mailbox.
