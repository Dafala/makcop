const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

async function sendVerificationEmail(email, token) {
  const verificationUrl =
    `${process.env.FRONTEND_URL}/community/verify#token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Verify your DataCoP account",
    text: `
Welcome to the DataCoP Community.

Please verify your email address using the link below:

${verificationUrl}

This link expires after 24 hours.

If you did not register, ignore this email.

DataCoP Team
    `,
  });
}
async function sendPasswordResetEmail(email, token) {
  const resetUrl =
    `${process.env.FRONTEND_URL}/community/reset-password#token=${token}`;

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Reset your DataCoP password",
    text: `
A password reset has been requested for your DataCoP account.

Use the following link to reset your password:

${resetUrl}

This link expires after 30 minutes.

If you did not request a password reset, ignore this email.

DataCoP Team
    `,
  });
}

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
};