import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "../db.js";

const email = process.env.ADMIN_EMAIL.toLowerCase();
const hash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);

await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
   VALUES ('Admin', $1, $2, 'admin')
   ON CONFLICT (email) DO UPDATE
   SET password_hash = EXCLUDED.password_hash, role = 'admin'`,
    [email, hash]
);

console.log("Admin ready:", email);
await pool.end();