/**
 * @description Email configuration and service
 */
import nodemailer from 'nodemailer';

/**
 * @description Create an SMTP transporter using env creds or fall back to Ethereal for local dev
 */
const createTransporterWithEnv = async () => {
  const hasCreds = process.env.SMTP_USER && process.env.SMTP_PASS;

  if (hasCreds) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
  }

  // Fallback: create a test account (Ethereal) for development
  const testAccount = await nodemailer.createTestAccount();
  const testTransporter = nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass
    }
  });

  console.warn('⚠️  SMTP credentials not found — using Ethereal test account. Preview URL will be logged.');
  console.info('Ethereal account user:', testAccount.user);
  return testTransporter;
};

let transporterPromise = null;

const getTransporter = async () => {
  if (!transporterPromise) {
    transporterPromise = createTransporterWithEnv();
  }
  return transporterPromise;
};

/**
 * @description Send email. If SMTP auth fails, attempt to resend with Ethereal test account and log preview URL.
 */
export const sendEmail = async ({ to, subject, text, html }) => {
  if (!to || !subject || (!text && !html)) {
    throw new Error('Missing required email parameters');
  }

  const normalizedTo = to.toLowerCase().trim();

  try {
    const transporter = await getTransporter();
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || 'Password Reset'}" <${process.env.SMTP_USER || 'no-reply@example.com'}>`,
      to: normalizedTo,
      subject,
      text,
      ...(html && { html })
    };

    const info = await transporter.sendMail(mailOptions);

    // If using Ethereal, log preview URL
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.info('📧 Email preview URL:', previewUrl);
    }

    console.info('📧 Email sent:', { messageId: info.messageId, to: normalizedTo });
    return { info, previewUrl };
  } catch (err) {
    console.error('❌ Email sending failed:', err && err.message ? err.message : err);

    // If SMTP auth failed (EAUTH), attempt a one-off send using an Ethereal test account
    if (err && err.code === 'EAUTH') {
      try {
        console.warn('EAUTH detected — creating Ethereal test account and retrying send for local debugging');

        const testAccount = await nodemailer.createTestAccount();
        const testTransporter = nodemailer.createTransport({
          host: testAccount.smtp.host,
          port: testAccount.smtp.port,
          secure: testAccount.smtp.secure,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass
          }
        });

        const mailOptions = {
          from: `"${process.env.EMAIL_FROM_NAME || 'Password Reset'}" <no-reply@example.com>`,
          to: normalizedTo,
          subject,
          text,
          ...(html && { html })
        };

        const info = await testTransporter.sendMail(mailOptions);
        const previewUrl = nodemailer.getTestMessageUrl(info);
        console.info('📧 Ethereal preview URL:', previewUrl);
        return { info, previewUrl };
      } catch (retryErr) {
        console.error('❌ Retry with Ethereal failed:', retryErr);
        throw retryErr;
      }
    }

    throw err;
  }
};