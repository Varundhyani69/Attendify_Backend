import jwt from "jsonwebtoken";

export const generateToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "8h" });
};

export const authMiddleware = (roles = []) => {
    return (req, res, next) => {
        try {
            const authHeader = req.headers.authorization;
            console.log("🔍 Auth header received:", authHeader);

            const token = authHeader?.split(" ")[1];
            if (!token) return res.status(401).json({ message: "No token" });

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(403).json({ message: "Forbidden" });
            }

            req.user = decoded;
            next();
        } catch (err) {
            console.error("❌ Auth error:", err.message);
            return res.status(401).json({ message: "Invalid token" });
        }
    };
};
