
import "dotenv/config";
import transporter from "./src/config/mailer.js";

const testEmail = async () => {
  try {
    await transporter.sendMail({
      from: `"Nexus 2.0" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: "Nexus 2.0 - Email Configuration Test",
      text: "Congratulations! Your Nexus backend can now send emails successfully.",
      html: `
        <div style="font-family: Arial; padding: 25px;">
          <h2 style="color: #7C6CFF;">Welcome to Nexus 2.0!</h2>
          <p>Your Gmail email service is successfully connected.</p>
          <p>Your backend can now send emails.</p>
        </div>
      `,
    });

    console.log("Test email sent successfully!");

  } catch (error) {
    console.error("Email sending failed:", error.message);
  }
};

testEmail();
