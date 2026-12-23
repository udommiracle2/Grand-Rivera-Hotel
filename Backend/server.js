import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import roomRoutes from "./routes/rooms.js";
import authRoutes from "./routes/auth.js";
import contactRoutes from "./routes/contact.js";
import bookingRoutes from "./routes/bookings.js";

const app = express();


if (process.env.NODE_ENV === "production") app.set("trust proxy", 1);

app.use(helmet());


app.use(
    cors({
        origin: (process.env.CLIENT_URL || "http://localhost:5173").split(","),
    })
);

app.use(express.json({ limit: "100kb" }));

// Strict limit on login and register: slows down password guessing
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many attempts. Please try again in a few minutes." },
});


const bookingLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many requests. Please try again in a few minutes." },
});


const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many requests. Please slow down." },
});

const contactLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message: "Too many messages. Please try again later." },
});

app.use("/api", apiLimiter);
app.use("/api/auth/login", authLimiter);
app.use("/api/auth/register", authLimiter);
app.use("/api/bookings/lookup", bookingLimiter);
app.use("/api/bookings/cancel", bookingLimiter);
app.use("/api/rooms", roomRoutes);
app.use("/api/contact", contactLimiter);
app.use("/api/contact", contactRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/auth", authRoutes);

export default app;

if (!process.env.VERCEL) {
    app.listen(process.env.PORT || 5000, () => console.log("API running"));
}