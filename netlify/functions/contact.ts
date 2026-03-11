import { Handler } from "@netlify/functions";
import nodemailer from "nodemailer";

const handler: Handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { name, email, message } = JSON.parse(event.body || "{}");

    if (!name || !email || !message) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields" }),
      };
    }

    const mailOptions = {
      from: email,
      to: "chaitanyarkashid@gmail.com",
      subject: `New Portfolio Message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    };

    // Use environment variables set in Netlify UI
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    if (user && pass) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user, pass },
      });

      await transporter.sendMail(mailOptions);
      return {
        statusCode: 200,
        body: JSON.stringify({ success: true, message: "Email sent successfully!" }),
      };
    } else {
      return {
        statusCode: 200,
        body: JSON.stringify({ 
          success: true, 
          message: "Message received! (SMTP not configured in Netlify environment variables)",
          debug: mailOptions 
        }),
      };
    }
  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ 
        error: "Failed to send message", 
        details: error instanceof Error ? error.message : String(error) 
      }),
    };
  }
};

export { handler };
