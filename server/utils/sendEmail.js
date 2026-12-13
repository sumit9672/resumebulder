import nodemailer from "nodemailer";

export const sendOtpEmail = async (toEmail, otp) => {
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS || process.env.SMTP_USER.includes("your_email")) {
    console.log(`[DEV OTP] Email: ${toEmail} | OTP Code: ${otp}`);
    return;
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Resume Builder" <${process.env.SMTP_USER}>`,
    to: toEmail,
    subject: "Your 6-Digit Verification Code - Resume Builder",
    html: `<div style="font-family:Arial,sans-serif;padding:16px">
      <h2>Resume Builder Verification</h2>
      <p>Your 6-digit verification code is:</p>
      <div style="font-size:28px;font-weight:bold;letter-spacing:4px;color:#0d6efd">${otp}</div>
      <p>This code expires in 10 minutes.</p>
    </div>`,
  });
};
