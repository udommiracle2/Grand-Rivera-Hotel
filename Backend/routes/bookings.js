import express from "express";
import crypto from "crypto";
import pool from "../db.js";
import { sendBookingEmail } from "../utils/mailer.js";
import { optionalAuth, requireAuth, requireAdmin } from "../middleware/auth.js";

const router = express.Router();

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const MAX_NIGHTS = 30;
const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O or 1/I

// Dates are cast to text so the timezone can never shift them by a day
const SELECT_BOOKING = `
    SELECT b.id, b.reference, b.room_id, r.title AS room_title,
        b.guest_name, b.guest_email, b.guest_phone,
        to_char(b.check_in, 'YYYY-MM-DD') AS check_in,
        to_char(b.check_out, 'YYYY-MM-DD') AS check_out,
        b.total_price::float AS total_price, b.status, b.created_at
        FROM bookings b
        JOIN rooms r ON r.id = b.room_id`;

function makeReference() {
    let s = "";
    for (const byte of crypto.randomBytes(6)) s += CHARS[byte % CHARS.length];
    return "GR-" + s;
}

function checkStay(checkIn, checkOut) {
    if (!DATE_RE.test(checkIn || "") || !DATE_RE.test(checkOut || ""))
        return { error: "Dates must be in YYYY-MM-DD format" };
    const a = new Date(checkIn + "T00:00:00Z");
    const b = new Date(checkOut + "T00:00:00Z");
    if (isNaN(a) || isNaN(b)) return { error: "Invalid date" };
    if (checkIn < new Date().toISOString().slice(0, 10))
        return { error: "Check-in cannot be in the past" };
    const nights = Math.round((b - a) / 86400000);
    if (nights < 1) return { error: "Check-out must be after check-in" };
    if (nights > MAX_NIGHTS)
        return { error: `Maximum stay is ${MAX_NIGHTS} nights` };
    return { nights };
}

// Is a room free for these dates?  GET /api/bookings/availability?roomId=1&checkIn=2027-01-10&checkOut=2027-01-13
router.get("/availability", async (req, res) => {
    const { roomId, checkIn, checkOut } = req.query;
    const stay = checkStay(checkIn, checkOut);
    if (stay.error) return res.status(400).json({ message: stay.error });
    if (!Number.isInteger(Number(roomId)))
        return res.status(400).json({ message: "Invalid room" });

    const { rows } = await pool.query(
        `SELECT 1 FROM bookings
    WHERE room_id = $1 AND status = 'confirmed'
    AND daterange(check_in, check_out) && daterange($2::date, $3::date)
    LIMIT 1`,
        [roomId, checkIn, checkOut]
    );
    res.json({ available: rows.length === 0, nights: stay.nights });
});

// Dates already taken for a room (for greying out a calendar)
router.get("/room/:roomId/booked", async (req, res) => {
    if (!Number.isInteger(Number(req.params.roomId)))
        return res.status(400).json({ message: "Invalid room" });
    const { rows } = await pool.query(
        `SELECT to_char(check_in, 'YYYY-MM-DD') AS check_in,
            to_char(check_out, 'YYYY-MM-DD') AS check_out
    FROM bookings
    WHERE room_id = $1 AND status = 'confirmed' AND check_out >= CURRENT_DATE
    ORDER BY check_in`,
        [req.params.roomId]
    );
    res.json(rows);
});

// Create a booking: guests send no token, logged-in users send one
router.post("/", optionalAuth, async (req, res) => {
    const { roomId, checkIn, checkOut } = req.body;
    const guestName = (req.body.guestName || "").trim();
    const guestEmail = (req.body.guestEmail || "").trim().toLowerCase();
    const guestPhone = (req.body.guestPhone || "").trim() || null;

    if (!Number.isInteger(Number(roomId)) || !guestName)
        return res.status(400).json({ message: "Room and guest name are required" });
    if (!/^\S+@\S+\.\S+$/.test(guestEmail))
        return res.status(400).json({ message: "A valid email is required" });

    const stay = checkStay(checkIn, checkOut);
    if (stay.error) return res.status(400).json({ message: stay.error });

    try {
        const room = await pool.query(
            "SELECT price::float AS price FROM rooms WHERE id = $1",
            [roomId]
        );
        if (!room.rows[0]) return res.status(404).json({ message: "Room not found" });

        // Price is always calculated on the server, never trusted from the browser
        const total = room.rows[0].price * stay.nights;
        const userId = req.user?.id ?? null;

        for (let attempt = 0; attempt < 5; attempt++) {
            const reference = makeReference();
            try {
                await pool.query(
                    `INSERT INTO bookings
                    (reference, room_id, user_id, guest_name, guest_email, guest_phone,
                    check_in, check_out, total_price)
                    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
                    [reference, roomId, userId, guestName, guestEmail, guestPhone,
                        checkIn, checkOut, total]
                );
                const { rows } = await pool.query(
                    `${SELECT_BOOKING} WHERE b.reference = $1`,
                    [reference]
                );
                // Send the email in the background so a mail problem never blocks the booking
                sendBookingEmail(rows[0]).catch((err) =>
                    console.error("Confirmation email failed:", err.message)
                );
                return res.status(201).json(rows[0]);
            } catch (err) {
                if (err.code === "23P01")
                    return res
                        .status(409)
                        .json({ message: "Sorry, this room is not available for those dates" });
                if (err.code === "23505" && err.constraint === "bookings_reference_key")
                    continue; // reference collision: try a new one
                throw err;
            }
        }
        res.status(500).json({ message: "Could not create booking, please try again" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});

// Find a booking with reference + email (POST keeps the email out of the URL)
router.post("/lookup", async (req, res) => {
    const reference = (req.body.reference || "").trim().toUpperCase();
    const email = (req.body.email || "").trim().toLowerCase();
    const { rows } = await pool.query(
        `${SELECT_BOOKING} WHERE b.reference = $1 AND lower(b.guest_email) = $2`,
        [reference, email]
    );
    if (!rows[0]) return res.status(404).json({ message: "Booking not found" });
    res.json(rows[0]);
});

// Logged-in guest: my bookings
router.get("/mine", requireAuth, async (req, res) => {
    const { rows } = await pool.query(
        `${SELECT_BOOKING} WHERE b.user_id = $1 ORDER BY b.created_at DESC`,
        [req.user.id]
    );
    res.json(rows);
});

// Cancel: by reference + email (guests), or the owner while logged in
router.post("/cancel", optionalAuth, async (req, res) => {
    const reference = (req.body.reference || "").trim().toUpperCase();
    const email = (req.body.email || "").trim().toLowerCase();

    const { rows } = await pool.query(
        `SELECT id, user_id, lower(guest_email) AS email, status,
            to_char(check_in, 'YYYY-MM-DD') AS check_in
     FROM bookings WHERE reference = $1`,
        [reference]
    );
    const booking = rows[0];
    const allowed =
        booking &&
        (booking.email === email ||
            (req.user && booking.user_id === req.user.id));
    if (!allowed) return res.status(404).json({ message: "Booking not found" });

    if (booking.status === "cancelled")
        return res.status(400).json({ message: "Booking is already cancelled" });
    if (booking.check_in <= new Date().toISOString().slice(0, 10))
        return res
            .status(400)
            .json({ message: "Bookings cannot be cancelled once the stay has started" });

    await pool.query("UPDATE bookings SET status = 'cancelled' WHERE id = $1", [
        booking.id,
    ]);
    res.json({ message: "Booking cancelled" });
});

// Admin: every booking
router.get("/", requireAdmin, async (req, res) => {
    const { rows } = await pool.query(
        `${SELECT_BOOKING} ORDER BY b.created_at DESC`
    );
    res.json(rows);
});

export default router;