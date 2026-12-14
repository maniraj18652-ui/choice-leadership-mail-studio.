# Outlook formatted-draft setup

Choice Leadership Mail Studio creates a genuine HTML Outlook draft through Microsoft Graph. This is different from an Outlook compose URL, which can only prefill a plain-text message body.

## One-time Microsoft Entra setup

1. Open https://entra.microsoft.com/ and go to **Identity > Applications > App registrations > New registration**.
2. Give the app a name such as **Choice Leadership Mail Studio**.
3. For supported account types, select **Accounts in this organisational directory only** (recommended for Choice's Microsoft 365 tenant).
4. Create the registration and copy the **Application (client) ID** and **Directory (tenant) ID** from its Overview page.
5. Open **Authentication > Add a platform > Single-page application (SPA)**.
6. Add this exact redirect URI:
   `https://choice-leadership-mail-studio.onrender.com/`
7. Open **API permissions > Add a permission > Microsoft Graph > Delegated permissions** and add:
   - `Mail.ReadWrite`
   - `User.Read`
8. Apply **Grant admin consent** if your organisation's Microsoft 365 policy requires administrator approval.
9. Do not create or use a client secret. This application uses the browser-based public-client sign-in flow; the Client ID is not a secret.

Microsoft's current guidance for SPA registration and redirect URIs:
- https://learn.microsoft.com/en-us/graph/auth-register-app-v2
- https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-redirect-uri

## Connect the application

1. Open https://choice-leadership-mail-studio.onrender.com/
2. In the left panel, enter the Application (client) ID and Directory (tenant) ID.
3. Click **Connect Microsoft 365** and sign in with the Choice mailbox.
4. Approve the requested delegated permissions.
5. Choose a recipient and click **Create formatted Outlook draft**.

The application calls `POST https://graph.microsoft.com/v1.0/me/messages` with a `body.contentType` of `HTML`. Microsoft Graph saves the draft in the mailbox's Drafts folder. The app then opens the saved draft using its Outlook web link. The application does not send the message.

Reference: https://learn.microsoft.com/en-us/graph/api/user-post-messages?view=graph-rest-1.0

## Troubleshooting

- **AADSTS50011 redirect URI error:** confirm the SPA redirect URI includes the trailing slash exactly as shown above.
- **Access denied / HTTP 403:** confirm delegated `Mail.ReadWrite` was added and admin consent was granted if required.
- **Mailbox unavailable:** sign in with a Microsoft 365 account that has an Exchange Online mailbox.
- **Need to reconnect:** click **Connect Microsoft 365** again to renew the delegated session and consent.
