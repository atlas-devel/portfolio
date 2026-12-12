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

const getSiteUrl = (): string =>
  (process.env.PUBLIC_SITE_URL || "https://irakarama-leon.dev").replace(
    /\/+$/,
    "",
  );

export const createContactConfirmationEmail = (contact: ContactMessage) => {
  const siteUrlRaw = getSiteUrl();
  const siteUrl = escapeHtml(siteUrlRaw);
  const siteLabel = escapeHtml(siteUrlRaw.replace(/^https?:\/\//, ""));
  const firstNameRaw = contact.firstName.trim();
  const firstName = escapeHtml(firstNameRaw);

  return {
    text: `Hi ${firstNameRaw},

Thank you for reaching out. Your message has been received, and I'll get back to you as soon as possible.

Best regards,
IRAKARAMA Jean Francois Leon
Full-Stack Software Engineer & Technical Lead
${siteUrlRaw}`,
    html: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>Your message has been received</title>
<style>
  body { margin: 0; padding: 0; background-color: #001012; }
  body, table, td, div, p, a { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  table { border-collapse: collapse; }
  a { text-decoration: none; }
  @media (max-width: 600px) {
    .email-wrap { padding: 18px 10px !important; }
    .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;width:100%;background-color:#001012;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
<div style="display:none;max-height:0;max-width:0;overflow:hidden;opacity:0;color:#001012;font-size:1px;line-height:1px;">
  Your message has been received.
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#001012" style="background-color:#001012;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <tr>
    <td align="center" class="email-wrap" style="padding:36px 12px;">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background-color:#06191a;border:1px solid #143d31;border-radius:24px;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
        <tr>
          <td height="4" style="height:4px;background-color:#02a94c;background-image:linear-gradient(90deg,#02a94c 0%,#0891b2 100%);font-size:0;line-height:0;">&nbsp;</td>
        </tr>
        <tr>
          <td class="email-pad" style="padding:32px;">
            <p style="margin:0;font-size:15px;line-height:1.6;color:#ffffff;">Hi ${firstName},</p>
            <p style="margin:14px 0 0;font-size:14px;line-height:1.75;color:#9ca3af;">Thank you for reaching out. Your message has been received, and I'll get back to you as soon as possible.</p>
            <p style="margin:26px 0 0;font-size:14px;line-height:1.75;color:#9ca3af;">Best regards,<br><span style="color:#ffffff;font-weight:bold;">IRAKARAMA Jean Francois Leon</span><br>Full-Stack Software Engineer &amp; Technical Lead<br><a href="${siteUrl}" style="color:#4ade80;text-decoration:none;">${siteLabel}</a></p>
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
