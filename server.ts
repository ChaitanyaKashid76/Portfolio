import express from "express";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API Route for Contact Form
  app.post("/api/contact", async (req, res) => {
    console.log("--- New Contact Request ---");
    const { name, email, message } = req.body;
    console.log(`From: ${name} (${email})`);

    if (!name || !email || !message) {
      console.log("Error: Missing required fields");
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      const mailOptions = {
        from: email,
        to: "chaitanyarkashid@gmail.com",
        subject: `New Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      };

      console.log("Checking SMTP credentials...");
      if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
        console.log(`Using SMTP: ${process.env.EMAIL_USER}`);
        const transporter = nodemailer.createTransport({
          service: "gmail",
          auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
          },
        });
        
        console.log("Attempting to send email...");
        await transporter.sendMail(mailOptions);
        console.log("Email sent successfully!");
        res.status(200).json({ success: true, message: "Email sent successfully!" });
      } else {
        console.warn("Warning: EMAIL_USER or EMAIL_PASS missing in .env");
        console.log("Email would be sent to chaitanyarkashid@gmail.com with:", mailOptions);
        res.status(200).json({ 
          success: true, 
          message: "Message received! (SMTP credentials not configured, check server logs)",
          debug: mailOptions 
        });
      }
    } catch (error) {
      console.error("Error sending email:", error);
      res.status(500).json({ error: "Failed to send message", details: error instanceof Error ? error.message : String(error) });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static("dist"));
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
