import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

// Guest-supplied text goes into the email, so it must be escaped
const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));

export async function sendBookingEmail(b) {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.warn("Email not configured, skipping confirmation email");
        return;
    }

    await transporter.sendMail({
        from: process.env.MAIL_FROM || process.env.SMTP_USER,
        to: b.guest_email,
        subject: `Booking confirmed: ${b.reference}`,
        text:
            `Hello ${b.guest_name},\n\n` +
            `Your booking at Grand Rivera is confirmed.\n\n` +
            `Reference: ${b.reference}\n` +
            `Room: ${b.room_title}\n` +
            `Check-in: ${b.check_in}\n` +
            `Check-out: ${b.check_out}\n` +
            `Total: ${b.total_price}\n\n` +
            `Keep this reference. You will need it with your email to view or cancel your booking.`,
        html: `
    <div style="font-family:Arial,sans-serif;max-width:480px;margin:auto;color:#1B2A4A">
        <h2>Booking confirmed</h2>
        <p>Hello ${esc(b.guest_name)}, your stay at Grand Rivera is confirmed.</p>
        <p style="font-size:28px;font-weight:bold;letter-spacing:3px;color:#FF8C2B">
            ${esc(b.reference)}
        </p>
        <table style="width:100%;border-collapse:collapse">
        <tr><td>Room</td><td align="right"><b>${esc(b.room_title)}</b></td></tr>
        <tr><td>Check-in</td><td align="right"><b>${esc(b.check_in)}</b></td></tr>
        <tr><td>Check-out</td><td align="right"><b>${esc(b.check_out)}</b></td></tr>
        <tr><td>Total</td><td align="right"><b>${esc(b.total_price)}</b></td></tr>
        </table>
        <p style="font-size:13px;color:#555">
        Keep this reference. You need it with your email to view or cancel your booking.
        </p>
    </div>`,
    });
}


export async function sendContactEmail({ name, email, phone, message }) {
    if (!resend) throw new Error("RESEND_API_KEY not set");

    const { error } = await resend.emails.send({
        from: process.env.MAIL_FROM,
        to: process.env.CONTACT_TO,
        replyTo: email, // the hotel hits Reply and it goes to the guest
        subject: `New message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "-"}\n\n${message}`,
        html: `
    <div style="font-family:Arial,sans-serif;max-width:520px;color:#1B2A4A">
        <h2>New contact message</h2>
        <p><b>Name:</b> ${esc(name)}<br>
        <b>Email:</b> ${esc(email)}<br>
        <b>Phone:</b> ${esc(phone || "-")}</p>
        <p style="white-space:pre-wrap">${esc(message)}</p>
    </div>`,
    });
    if (error) throw new Error(error.message);
}