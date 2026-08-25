const nodemailer = require('nodemailer');

const sendEmail = async ({ email, subject, message, html }) => {
  try {
    let transporter;

    if (process.env.EMAIL_USER && process.env.EMAIL_USER !== 'dev_ethereal_user') {
      transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
        port: Number(process.env.EMAIL_PORT) || 587,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });
    } else {
      // Create a test account automatically via Ethereal if credentials aren't set
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass
        }
      });
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || '"Ecommerce MERN" <noreply@ecommerce-mern.com>',
      to: email,
      subject: subject,
      text: message,
      html: html || `<p>${message}</p>`
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`Email dispatched successfully to ${email}. Message ID: ${info.messageId}`);
    
    // Log Ethereal URL for preview if test account was used
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) {
      console.log(`Ethereal Email Preview URL: ${previewUrl}`);
    }

    return info;
  } catch (error) {
    console.error(`Send Email Error: ${error.message}`);
    // Non-blocking for development if SMTP fails
    return null;
  }
};

module.exports = sendEmail;
