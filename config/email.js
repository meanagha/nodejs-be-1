const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});//configurations for email

const sendEmail = async (req, username, email, token) => {
  console.log(req.headers.host);
  console.log(username);
  console.log(email);

  const mailOptions = {
    from: process.env.SENDER_EMAIL, // Sender address from environment variables.
    to: `${username} <${email}>`, // Recipient's name and email address.
    //replyTo: process.env.SENDER_USERNAME, // Sets the email address for recipient responses.
    subject: "Verification Link", // Subject line.
    text:
      "Hello " +
      username +
      ",\n\n" +
      "Please verify your account by clicking the link: \nhttp://" +
      req.headers.host +
      "/api/confirmation/" +
      email +
      "/" +
      token +
      "\n\nThank You!\n",
  };

  // Send email and log the response.
  const info = await transporter.sendMail(mailOptions);
  console.log("Email sent:", info.messageId);
  if (info.messageId) {
    return true;
  } else {
    return false;
  }
};

module.exports = sendEmail;
