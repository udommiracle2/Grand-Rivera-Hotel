import jwt from "jsonwebtoken";

function readToken(req) {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) {
        console.log("AUTH: no token received");
        return null;
    }
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
        console.log("AUTH: token rejected:", err.message);
        return null;
    }
}


// guest or logged in....req.user is set only if a valid token is sent
export function optionalAuth(req, res, next) {
    req.user = readToken(req);
    next();
}

export function requireAuth(req, res, next) {
    const user = readToken(req);
    if (!user) return res.status(401).json({ message: "Please log in" });
    req.user = user;
    next();
}


export function requireAdmin(req, res, next) {
    const user = readToken(req)
    if (!user) return res.status(401).json({ message: "Please log in" });
    if (user.role !== "admin")
        return res.status(403).json({ message: "Admins only" });
    req.user = user;
    next();
}

