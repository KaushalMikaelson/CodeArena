import nodemailer from 'nodemailer';
import config from '../config/config.js';

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: config.email.port === 465,
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

/**
 * Send an email.
 * @param {string} to - Recipient address
 * @param {string} subject
 * @param {string} html - HTML body content
 */
export const sendEmail = async (to, subject, html) => {
  const mailOptions = {
    from: config.email.from,
    to,
    subject,
    html,
  };

  return transporter.sendMail(mailOptions);
};

/**
 * Send a password-reset email with a tokenized link.
 * @param {string} to
 * @param {string} resetToken
 */
export const sendPasswordResetEmail = async (to, resetToken) => {
  const resetUrl = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}`;
  const html = `
    <h2>Password Reset</h2>
    <p>Click the link below to reset your password. This link expires in 1 hour.</p>
    <a href="${resetUrl}">${resetUrl}</a>
    <p>If you did not request this, please ignore this email.</p>
  `;
  return sendEmail(to, 'CodeArena — Password Reset', html);
};

export default { sendEmail, sendPasswordResetEmail };
