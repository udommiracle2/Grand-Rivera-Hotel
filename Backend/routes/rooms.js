import express from "express";
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import pool from "../db.js";
import { requireAdmin } from "../middleware/auth.js";

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 5 * 1024 * 1024 },
});

const uploadToCloud = (buffer) =>
    new Promise((resolve, reject) => {
        cloudinary.uploader
            .upload_stream({ folder: "rivera-rooms" }, (err, result) =>
                err ? reject(err) : resolve(result.secure_url)
            )
            .end(buffer);
    });

const router = express.Router();

// Public: everyone can see rooms
router.get("/", async (req, res) => {
    const { rows } = await pool.query(
        `SELECT id, title, type, price::float AS price, details, image
        FROM rooms ORDER BY created_at DESC`
    );
    res.json(rows);
});

// Public: one room
router.get("/:id", async (req, res) => {
    if (!Number.isInteger(Number(req.params.id)))
        return res.status(400).json({ message: "Invalid room" });
    const { rows } = await pool.query(
        `SELECT id, title, type, price::float AS price, details, image
        FROM rooms WHERE id = $1`,
        [req.params.id]
    );
    if (!rows[0]) return res.status(404).json({ message: "Room not found" });
    res.json(rows[0]);
});


// Admin: add a room with up to 8 images
router.post("/", requireAdmin, upload.array("images", 8), async (req, res) => {
    try {
        const urls = await Promise.all(
            (req.files || []).map((f) => uploadToCloud(f.buffer))
        );
        const details = (req.body.details || "")
            .split(",")
            .map((d) => d.trim())
            .filter(Boolean);

        const { rows } = await pool.query(
            `INSERT INTO rooms (title, type, price, details, image)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, title, type, price::float AS price, details, image`,
            [req.body.title, req.body.type, Number(req.body.price), details, urls]
        );
        res.status(201).json(rows[0]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


const ROOM_TYPES = ["Guest Room", "Executive Suite", "Presidential Suite"];

// Admin: edit a room (keep some photos, drop others, add new ones)
router.put("/:id", requireAdmin, upload.array("images", 8), async (req, res) => {
    try {
        if (!Number.isInteger(Number(req.params.id)))
            return res.status(400).json({ message: "Invalid room" });

        const current = await pool.query(
            "SELECT image FROM rooms WHERE id = $1",
            [req.params.id]
        );
        if (!current.rows[0])
            return res.status(404).json({ message: "Room not found" });

        // Only photos that already belong to this room can be kept
        let keep = [];
        try {
            keep = JSON.parse(req.body.keepImages || "[]");
        } catch {
            keep = [];
        }
        keep = keep.filter((url) => current.rows[0].image.includes(url));

        const title = (req.body.title || "").trim();
        const price = Number(req.body.price);
        const photoCount = keep.length + (req.files || []).length;

        // Validate before uploading anything
        if (!title) return res.status(400).json({ message: "Title is required" });
        if (!ROOM_TYPES.includes(req.body.type))
            return res.status(400).json({ message: "Invalid room type" });
        if (!Number.isFinite(price) || price < 0)
            return res.status(400).json({ message: "Invalid price" });
        if (photoCount === 0)
            return res.status(400).json({ message: "A room needs at least one photo" });
        if (photoCount > 8)
            return res.status(400).json({ message: "A room can have at most 8 photos" });

        const newUrls = await Promise.all(
            (req.files || []).map((f) => uploadToCloud(f.buffer))
        );
        const details = (req.body.details || "")
            .split(",")
            .map((d) => d.trim())
            .filter(Boolean);

        const { rows } = await pool.query(
            `UPDATE rooms
             SET title = $1, type = $2, price = $3, details = $4, image = $5
             WHERE id = $6
             RETURNING id, title, type, price::float AS price, details, image`,
            [title, req.body.type, price, details, [...keep, ...newUrls], req.params.id]
        );
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});


// Admin: delete a room
router.delete("/:id", requireAdmin, async (req, res) => {
    try {
        await pool.query("DELETE FROM rooms WHERE id = $1", [req.params.id]);
        res.json({ message: "Deleted" });
    } catch (err) {
        if (err.code === "23503")
            return res
                .status(409)
                .json({ message: "This room has bookings, so it can't be deleted" });
        console.error(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});

export default router;