# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool for the AMFI Partners in Excellence Awards FY 2025–2026 winners list.

## Winner extraction
The app extracts candidates from the PDF's Individual MFD, Non-Individual, Women MFD, Long Term Awardee and Registered Investment Adviser sections. It retains award category, winner / runner-up rank, city or experience band, ARN / INA ID and source page, and consolidates multiple recognitions for the same candidate.

## Excel contact matching
Upload an Excel workbook or CSV that includes an **Email ID** column and preferably an **ARN No.** or **INA Registration No.** column. The app:
1. Matches each candidate's ARN / INA registration ID from the PDF to the corresponding Excel column first.
2. Handles common headers such as ARN, ARN No., ARN Number, ARN Code, INA, INA No., INA Registration Number, Registration No. and Registration ID.
3. Normalises hyphens, spaces and leading zeros so IDs such as `ARN-0005` and a numeric Excel value `5` can match when the Excel column is identified as ARN.
4. Falls back to an exact full-name match when no ID email match is available.
5. Flags a registration ID or name that maps to multiple email addresses as ambiguous rather than choosing one.

For the workbook upload, the app scans every worksheet and identifies its header row. If the Excel file has separate ARN and INA columns, both are used. A mixed Registration No. column is also supported when its values include ARN / INA prefixes.

The email match report includes the matched registration ID and whether the email was found by ARN / INA or exact name.

## Workflow
1. Upload the AMFI winners PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Analyse the PDF, then review extracted candidates, awards, ranks, city / experience bands and registration IDs.
4. Review the email match result and edit the subject or message if needed.
5. Click **Open formatted Outlook draft**. The website opens a new Outlook Web compose message directly in the existing signed-in browser session. The recipient is prefilled when matched; otherwise To stays blank. Subject and message body are prefilled.
6. Review the message and click **Send** yourself.

## Outlook formatting and account access
The website does not connect to your Outlook account, use Microsoft Graph, request an Outlook password, or send messages. The default Outlook compose link pre-fills the body as plain text, including paragraph breaks and bullets. For automatic bold / italic HTML formatting and full alignment, deploy the included Choice Outlook event-based add-in once through your Microsoft 365 administrator, then tick **Choice Outlook formatting add-in has been installed by IT** in the website.

Add-in deployment files:
- Manifest: https://choice-leadership-mail-studio.onrender.com/outlook-addin/manifest.xml
- Instructions: https://choice-leadership-mail-studio.onrender.com/outlook-addin/README.md

Do not enable the add-in checkbox before the administrator has deployed the manifest. Once enabled after deployment, the Outlook add-in replaces the HTML transport marker with the formatted email inside the compose window. You still review and send the message yourself.

Microsoft documentation:
- Outlook new-message compose event: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/on-new-compose-events-walkthrough
- Outlook body API: https://learn.microsoft.com/en-us/office/dev/add-ins/outlook/insert-data-in-the-body
- Outlook compose deep-link body is plain text, not HTML: https://learn.microsoft.com/en-za/answers/questions/5602005/links-not-clickable-in-outlook-mail-window

## Privacy
PDF and master data are processed locally in the browser. The application does not upload these files to a backend or connect to the user's mailbox.
