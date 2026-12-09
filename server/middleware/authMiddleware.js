
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
    try {

        // ==================================================
        // 1. GET JWT FROM HTTPONLY COOKIE
        // ==================================================

        // cookie-parser makes cookies available through req.cookies.
        const token = req.cookies?.tripmate_token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Not authorized. Please login.",
            });
        }


        // ==================================================
        // 2. VERIFY JWT
        // ==================================================

        const decoded = jwt.verify(token, process.env.JWT_SECRET);


        // ==================================================
        // 3. FIND LOGGED-IN USER
        // ==================================================

        const user = await User.findById(decoded.userId)
            .select("-password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User no longer exists.",
            });
        }


        // ==================================================
        // 4. ATTACH USER TO REQUEST
        // ==================================================

        // Other controllers can now access the logged-in user
        // through req.user.

        req.user = user;

        next();

    } catch (error) {

        console.error("Authentication error:", error.message);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired token.",
        });

    }
};

module.exports = protect;
