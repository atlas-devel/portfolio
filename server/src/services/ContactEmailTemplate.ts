import type { ContactMessage } from "./ContactService";

const htmlEntities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => htmlEntities[char]);

const formatDate = (date: Date): string => {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const pad = (value: number): string => String(value).padStart(2, "0");
  return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()} at ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`;
};

const getInitials = (firstName: string, lastName: string): string => {
  const initials =
    `${firstName.trim().charAt(0)}${lastName.trim().charAt(0)}`.toUpperCase();
  return initials || "?";
};

const getSiteUrl = (): string =>
  (process.env.PUBLIC_SITE_URL || "https://irakarama-leon.dev").replace(
    /\/+$/,
    "",
  );

export const createContactEmail = (
  contact: ContactMessage,
  sentAt: Date = new Date(),
) => {
  const siteUrlRaw = getSiteUrl();
  const siteUrl = escapeHtml(siteUrlRaw);
  const siteLabel = escapeHtml(siteUrlRaw.replace(/^https?:\/\//, ""));
  const avatarUrl = escapeHtml(`${siteUrlRaw}/email-avatar.jpg`);

  const fullName = `${contact.firstName} ${contact.lastName}`;
  const name = escapeHtml(fullName);
  const firstName = escapeHtml(contact.firstName);
  const email = escapeHtml(contact.email);
  const initials = escapeHtml(getInitials(contact.firstName, contact.lastName));
  const message = escapeHtml(contact.message).replace(/\r\n|\r|\n/g, "<br>");
  const time = escapeHtml(formatDate(sentAt));

  return {
    text: `New portfolio message

From: ${fullName}
Email: ${contact.email}
Received: ${formatDate(sentAt)}

Message:
${contact.message}

Reply directly to this email to respond to ${fullName}.
Portfolio: ${siteUrlRaw}`,
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>New portfolio message</title>
<style>
  body { margin: 0; padding: 0; background-color: #001012; }
  body, table, td, div, p, a, h1 { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  table { border-collapse: collapse; }
  img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
  a { text-decoration: none; }
  @media (max-width: 600px) {
    .email-wrap { padding: 18px 10px !important; }
    .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
    .email-title { font-size: 22px !important; }
    .email-header-copy { padding-left: 12px !important; }
    .email-avatar { width: 56px !important; height: 56px !important; }
    .email-time { display: none !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;width:100%;background-color:#001012;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;color:#001012;font-size:1px;line-height:1px;">
  ${name} sent you a message through your portfolio.
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#001012" style="background-color:#001012;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <tr>
    <td align="center" class="email-wrap" style="padding:36px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#06191a;border:1px solid #143d31;border-radius:24px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <tr>
          <td height="4" style="height:4px;background-color:#02a94c;background-image:linear-gradient(90deg,#02a94c 0%,#0891b2 100%);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td class="email-pad" style="padding:28px 32px 22px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td width="64" valign="middle" style="width:64px;">
                  <img src="${avatarUrl}" width="64" height="64" alt="${name}" class="email-avatar" style="display:block;width:64px;height:64px;border-radius:50%;border:2px solid #02a94c;">
                </td>
                <td class="email-header-copy" valign="middle" style="padding-left:16px;">
                  <div style="font-size:17px;font-weight:bold;color:#ffffff;line-height:1.3;">${name}</div>
                  <div style="margin-top:4px;font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:#4ade80;">Frontend Developer &amp; Team Lead</div>
                  <div style="margin-top:5px;font-size:11px;color:#8b95a1;">
                    <a href="${siteUrl}" style="color:#9ca3af;text-decoration:none;">${siteLabel}</a>
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="email-pad" style="padding:0 32px 24px;">
            <div style="font-size:11px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#4ade80;">New portfolio message</div>
            <h1 class="email-title" style="margin:10px 0 0;font-size:26px;line-height:1.25;color:#ffffff;font-weight:800;">Message from ${firstName}</h1>
            <p style="margin:10px 0 0;font-size:14px;line-height:1.6;color:#9ca3af;">Someone just reached out through your portfolio contact form. Reply directly to this email to start the conversation.</p>
          </td>
        </tr>
        <tr>
          <td class="email-pad" style="padding:0 32px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0a211f" style="background-color:#0a211f;border:1px solid #143d31;border-radius:18px;">
              <tr>
                <td style="padding:22px 24px 18px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td width="44" valign="top" style="width:44px;">
                        <div style="width:44px;height:44px;background-color:#02a94c;border-radius:50%;color:#001012;font-size:15px;font-weight:800;line-height:44px;text-align:center;">${initials}</div>
                      </td>
                      <td valign="middle" style="padding-left:14px;">
                        <div style="font-size:15px;font-weight:bold;color:#ffffff;overflow-wrap:anywhere;">${name}</div>
                        <div style="margin-top:3px;font-size:12px;line-height:1.4;">
                          <a href="mailto:${email}" style="color:#4ade80;text-decoration:none;word-break:break-word;">${email}</a>
                        </div>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
              <tr>
                <td style="padding:0 24px;">
                  <div style="height:1px;background-color:#143d31;font-size:0;line-height:0;">&nbsp;</div>
                </td>
              </tr>
              <tr>
                <td style="padding:18px 24px 24px;">
                  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td style="font-size:10px;font-weight:bold;letter-spacing:1.6px;text-transform:uppercase;color:#8b95a1;">Message</td>
                      <td class="email-time" align="right" style="font-size:10px;color:#8b95a1;white-space:nowrap;">${time}</td>
                    </tr>
                  </table>
                  <div style="margin-top:10px;padding-left:14px;border-left:3px solid #02a94c;font-size:15px;line-height:1.75;color:#e5e7eb;overflow-wrap:anywhere;">${message}</div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td class="email-pad" align="center" style="padding:26px 32px 30px;">
            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
              <tr>
                <td align="center" bgcolor="#02a94c" style="background-color:#02a94c;border-radius:12px;">
                  <a href="mailto:${email}?subject=Re%3A%20Your%20portfolio%20message" style="display:inline-block;padding:14px 28px;font-size:14px;font-weight:bold;color:#001012;text-decoration:none;border-radius:12px;">Reply to ${firstName}</a>
                </td>
              </tr>
            </table>
            <div style="margin-top:12px;font-size:11px;line-height:1.6;color:#8b95a1;">Or simply reply to this email - it goes straight to ${name}.</div>
          </td>
        </tr>
        <tr>
          <td class="email-pad" style="padding:18px 32px 22px;border-top:1px solid #10352b;">
            <div style="font-size:11px;line-height:1.6;color:#8b95a1;">Sent from your portfolio contact form &middot; <a href="${siteUrl}" style="color:#4ade80;text-decoration:none;">${siteLabel}</a></div>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`,
  };
};
