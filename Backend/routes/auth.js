import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db.js";
import { passwordProblem } from "../utils/password.js";
import { requireAuth } from "../middleware/auth.js";

const router = express.Router();

const makeToken = (user) =>
    jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });

const publicUser = (u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
});

router.post("/register", async (req, res) => {
    const name = (req.body.name || "").trim();
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    if (!name || !email)
        return res.status(400).json({ message: "Name and email are required" });

    const problem = passwordProblem(password);
    if (problem) return res.status(400).json({ message: problem });
    
    try {
        const hash = await bcrypt.hash(password, 10);
        // role is always 'guest' here; nobody can register as admin
        const { rows } = await pool.query(
            `INSERT INTO users (name, email, password_hash)
            VALUES ($1, $2, $3)
            RETURNING id, name, email, role`,
            [name, email, hash]
        );
        res.status(201).json({ token: makeToken(rows[0]), user: publicUser(rows[0]) });
    } catch (err) {
        if (err.code === "23505")
            return res.status(409).json({ message: "Email already registered" });
        console.error(err);
        res.status(500).json({ message: "Something went wrong" });
    }
});

router.post("/login", async (req, res) => {
    const email = (req.body.email || "").trim().toLowerCase();
    const password = req.body.password || "";

    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
    ]);
    const user = rows[0];
    const ok = user && (await bcrypt.compare(password, user.password_hash));
    if (!ok) return res.status(401).json({ message: "Wrong email or password" });

    res.json({ token: makeToken(user), user: publicUser(user) });
});

// Who am I? Used by the frontend to restore a login after refresh
router.get("/me", requireAuth, async (req, res) => {
    const { rows } = await pool.query(
        "SELECT id, name, email, role FROM users WHERE id = $1",
        [req.user.id]
    );
    if (!rows[0]) return res.status(404).json({ message: "User not found" });
    res.json(rows[0]);
});

export default router;