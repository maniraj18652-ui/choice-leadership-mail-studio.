# Choice Leadership Mail Studio

A browser-based Choice Mutual Fund leadership email drafting tool.

## Current AMFI winners PDF format
The app supports the 14-page **AMFI Partners in Excellence Awards for FY 2025-2026** winners list. It extracts winner, first runner-up and second runner-up records from:
- Individual Mutual Fund Distributors: four city bands across six award categories.
- Non-Individual Distributors: Bank, National Distributor / Fintech and Other Non-Individual groups across three award categories.
- Women Mutual Fund Distributors: three city bands across New Investor Addition and Net Sales.
- Long Term Awardees: New SIP and two Incremental AUM categories across three experience bands.
- Registered Investment Advisers (INA Only): two Incremental AUM categories and three ranks.

The parser retains each candidate's ARN or INA registration number, award category, rank, city band or experience band, and source PDF page. Multiple awards for the same exact candidate are consolidated. Contact matching remains exact-name only.

## Workflow
1. Upload the AMFI winners PDF.
2. Upload the recipient master Excel workbook or CSV.
3. Extract the candidate list and consolidate multiple award entries for the same candidate.
4. Match full recipient names against the master workbook and use an email ID only for exact matches.
5. Review each candidate's award details, registration ID and email match status.
6. Edit and preview the personalised leadership email.
7. Click **Open Outlook with prefilled email**. Outlook Web opens with the matched recipient (when available), subject and complete message body already filled in. If no exact recipient email is matched, the To field is left blank for entry in Outlook.

## Outlook Web handoff
The website itself does not sign in to Microsoft 365, use Microsoft Graph, request a mailbox token, or send email. Outlook Web may require the user to sign in to Outlook normally in the browser. The default compose link fills the message body as plain text with paragraph breaks and bullets; automatic bold/italic HTML styling requires the separately supplied Outlook event-based add-in to be deployed by the organisation's Microsoft 365 administrator.

## Exact-name contact matching
- Supports .xlsx, .xls and .csv.
- Scans all worksheets with recognised Name and Email ID column headers.
- Normalises case and repeated spaces, but does not perform partial or fuzzy matching.
- Conflicting email IDs for the same exact name are flagged for review.
- If no exact recipient match exists, Outlook Web opens with the To field blank.
- ARN and INA registration IDs are shown alongside each recipient and included in the email match report.

## Privacy and limitations
PDF and master data are processed locally in the browser and are not uploaded to an application backend. Text-based PDFs are supported; scanned/image-only PDFs need OCR. Do not distribute sensitive contact data or use the prototype as an internal production system until organisational access control and required approvals are in place.
