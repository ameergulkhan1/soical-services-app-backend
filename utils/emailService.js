/**
 * @description Email service for sending transactional emails
 */
import nodemailer from "nodemailer";
import { validateEmail } from "./validateEmail.js";
import logger from "./logger.js";

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    }
  });
};

/**
 * @description Send an email
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text content
 * @param {string} [options.html] - HTML content (optional)
 * @param {string} [options.template] - Email template name (optional)
 * @param {Object} [options.templateData] - Data for template (optional)
 * @returns {Promise<Object>} Nodemailer send result
 */
export const sendEmail = async (options) => {
  try {
    // Validate required fields
    if (!options.to || !options.subject || (!options.text && !options.html)) {
      throw new Error("Missing required email parameters");
    }

    // Validate email format
    const { isValid, normalized } = validateEmail(options.to);
    if (!isValid) {
      throw new Error("Invalid recipient email address");
    }

    const transporter = createTransporter();

    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME || "Your App"}" <${process.env.EMAIL_USER}>`,
      to: normalized,
      subject: options.subject,
      text: options.text,
      ...(options.html && { html: options.html })
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    
    logger.info(`📧 Email sent successfully to ${normalized}`, {
      messageId: info.messageId,
      template: options.template
    });

    return info;
  } catch (error) {
    logger.error("❌ Email sending failed", {
      error: error.message,
      recipient: options.to
    });
    
    throw new Error(
      process.env.NODE_ENV === "development"
        ? `Failed to send email: ${error.message}`
        : "Failed to send email"
    );
  }
};
