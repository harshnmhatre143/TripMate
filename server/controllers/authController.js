
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ======================================================
// 1. COOKIE CONFIGURATION
// ======================================================

// The browser can store this cookie, but JavaScript cannot
// access its value because httpOnly is enabled.

const COOKIE_NAME = "tripmate_token";

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.COOKIE_SAME_SITE || "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    path: "/",
};


// ======================================================
// 2. GENERATE JWT AND SET AUTHENTICATION COOKIE
// ======================================================

const setAuthCookie = (res, userId) => {

    const token = jwt.sign(
        { userId },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );

    // Store JWT inside an HttpOnly cookie.
    res.cookie(COOKIE_NAME, token, cookieOptions);
};


// ======================================================
// 3. REGISTER USER
// ======================================================

const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        // Validate required fields.
        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields",
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 6 characters",
            });
        }

        // Check whether email is already registered.
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered",
            });
        }

        // Hash password before saving it.
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create new user.
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        // Generate JWT and store it in the browser cookie.
        setAuthCookie(res, user._id);

        return res.status(201).json({
            success: true,
            message: "Registration successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
            },
        });

    } catch (error) {

        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during registration",
        });
    }
};


// ======================================================
// 4. LOGIN USER
// ======================================================

const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required",
            });
        }

        // Find user by email.
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Compare entered password with stored password hash.
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
            });
        }

        // Generate JWT and store it in the browser cookie.
        setAuthCookie(res, user._id);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
            },
        });

    } catch (error) {

        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error during login",
        });
    }
};


// ======================================================
// 5. LOGOUT USER
// ======================================================

const logoutUser = (req, res) => {

    // Clear the authentication cookie.
    res.clearCookie(COOKIE_NAME, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.COOKIE_SAME_SITE || "lax",
        path: "/",
    });

    return res.status(200).json({
        success: true,
        message: "Logout successful",
    });
};
// ======================================================
// 6. CHECK AUTHENTICATION STATUS
// ======================================================

const getAuthStatus = async (req, res) => {
    try {
        const token = req.cookies?.[COOKIE_NAME];

        // No cookie means the visitor is logged out.
        if (!token) {
            return res.status(200).json({
                authenticated: false,
                user: null,
            });
        }

        // Verify the JWT stored in the cookie.
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Find the user without returning their password.
        const user = await User.findById(decoded.userId).select("-password");

        if (!user) {
            return res.status(200).json({
                authenticated: false,
                user: null,
            });
        }

        return res.status(200).json({
            authenticated: true,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                avatar: user.avatar,
            },
        });

    } catch (error) {
        // An expired or invalid cookie means logged out.
        return res.status(200).json({
            authenticated: false,
            user: null,
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getAuthStatus,
};
