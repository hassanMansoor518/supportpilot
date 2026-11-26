import nodemailer from "nodemailer";

export class EmailService {
  private static transporter: nodemailer.Transporter | null = null;

  private static getTransporter(): nodemailer.Transporter | null {
    if (this.transporter) return this.transporter;

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 587);
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
      return null;
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: {
        user,
        pass,
      },
    });

    return this.transporter;
  }

  /**
   * Sends a password reset email to the user with a secure reset link.
   */
  static async sendPasswordResetEmail(params: {
    to: string;
    name?: string;
    resetUrl: string;
  }): Promise<{ success: boolean; error?: string }> {
    const { to, name, resetUrl } = params;
    const displayName = name || "SupportPilot User";

    const emailSubject = "Reset your SupportPilot password";

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>${emailSubject}</title>
        </head>
        <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f9fafb; margin: 0; padding: 30px 15px;">
          <table align="center" border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 520px; background-color: #ffffff; border: 1px solid #e5e7eb; border-radius: 16px; overflow: hidden; margin: 0 auto; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
            <tr>
              <td style="padding: 32px 32px 24px; text-align: center; border-bottom: 1px solid #f3f4f6;">
                <div style="display: inline-block; background-color: #4f46e5; width: 44px; height: 44px; border-radius: 12px; line-height: 44px; text-align: center; color: #ffffff; font-weight: bold; font-size: 20px;">
                  SP
                </div>
                <h1 style="color: #111827; font-size: 20px; font-weight: 700; margin: 16px 0 4px; letter-spacing: -0.025em;">SupportPilot</h1>
                <p style="color: #6b7280; font-size: 13px; margin: 0;">AI Customer Support Platform</p>
              </td>
            </tr>
            <tr>
              <td style="padding: 32px 32px 24px;">
                <h2 style="color: #111827; font-size: 18px; font-weight: 600; margin: 0 0 12px;">Password Reset Request</h2>
                <p style="color: #4b5563; font-size: 14px; line-height: 22px; margin: 0 0 20px;">
                  Hello <strong>${displayName}</strong>,
                </p>
                <p style="color: #4b5563; font-size: 14px; line-height: 22px; margin: 0 0 24px;">
                  We received a request to reset the password for your SupportPilot account. Click the button below to choose a new password. This link will expire in <strong>1 hour</strong>.
                </p>
                <div style="text-align: center; margin: 28px 0;">
                  <a href="${resetUrl}" style="background-color: #111827; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 10px; font-size: 14px; font-weight: 600; display: inline-block;">
                    Reset Password
                  </a>
                </div>
                <p style="color: #6b7280; font-size: 12px; line-height: 18px; margin: 20px 0 0;">
                  If the button above doesn't work, copy and paste this link into your browser:
                </p>
                <p style="margin: 6px 0 20px; word-break: break-all;">
                  <a href="${resetUrl}" style="color: #4f46e5; font-size: 12px;">${resetUrl}</a>
                </p>
                <p style="color: #9ca3af; font-size: 12px; line-height: 18px; margin: 0; border-top: 1px solid #f3f4f6; padding-top: 16px;">
                  If you didn't request a password reset, you can safely ignore this email. Your password will remain unchanged.
                </p>
              </td>
            </tr>
            <tr>
              <td style="background-color: #f9fafb; padding: 18px 32px; text-align: center; border-top: 1px solid #f3f4f6;">
                <p style="color: #9ca3af; font-size: 11px; margin: 0;">
                  &copy; ${new Date().getFullYear()} SupportPilot Inc. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `.trim();

    const emailText = `
Hello ${displayName},

We received a request to reset your SupportPilot password.
Visit the following link to set a new password (valid for 1 hour):

${resetUrl}

If you did not request this, you can safely ignore this email.

Best regards,
SupportPilot Team
    `.trim();

    const transporter = this.getTransporter();

    try {
      if (!transporter) {
        console.log(
          `\n[EmailService] SMTP not configured. Password reset link generated for ${to}:\n==> ${resetUrl}\n`
        );
        return { success: true };
      }

      const fromAddress = process.env.SMTP_FROM || process.env.SMTP_USER || "no-reply@supportpilot.com";

      await transporter.sendMail({
        from: `"SupportPilot" <${fromAddress}>`,
        to,
        subject: emailSubject,
        text: emailText,
        html: emailHtml,
      });

      console.log(`[EmailService] Password reset email sent successfully to ${to}`);
      return { success: true };
    } catch (err: any) {
      console.error(`[EmailService] Error sending email to ${to}:`, err.message);
      // Even if SMTP fails in local dev, log the reset URL so the developer can continue testing
      console.log(`[EmailService] Fallback reset URL for testing: ${resetUrl}`);
      return { success: false, error: err.message };
    }
  }
}
