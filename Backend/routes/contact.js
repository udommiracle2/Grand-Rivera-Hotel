import express from "express";
import { sendContactEmail } from "../utils/mailer.js";

const router = express.Router();

router.post("/", async (req, res) => {
    // Hidden field that real visitors never fill in. Bots usually do.
    if (req.body.website) return res.json({ message: "Message sent" });

    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const phone = (req.body.phone || "").trim();
    const message = (req.body.message || "").trim();

    if (!name || !message)
        return res.status(400).json({ message: "Name and message are required" });
    if (!/^\S+@\S+\.\S+$/.test(email))
        return res.status(400).json({ message: "A valid email is required" });
    if (name.length > 100 || phone.length > 30 || message.length > 3000)
        return res.status(400).json({ message: "Your message is too long" });

    try {
        await sendContactEmail({ name, email, phone, message });
        res.json({ message: "Message sent" });
    } catch (err) {
        console.error("Contact email failed:", err.message);
        res.status(500).json({ message: "Could not send your message. Please try again." });
    }
});

export default router;