/**
 * Simple SMTP credential verification script.
 * Usage: node utils/smtpVerify.js
 */
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const run = async () => {
  try {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.warn('SMTP_HOST/SMTP_USER/SMTP_PASS not fully configured in .env. This script will still attempt with available values.');
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    console.log('Verifying SMTP connection...');
    await transporter.verify();
    console.log('✅ SMTP credentials appear to be valid.');
    process.exit(0);
  } catch (err) {
    console.error('❌ SMTP verification failed:', err.message || err);
    if (err.code === 'EAUTH') {
      console.error('EAUTH: Authentication failed. For Gmail, ensure you use an App Password if 2FA is enabled. For Outlook, ensure SMTP AUTH is enabled.');
    }
    process.exit(2);
  }
};

run();
