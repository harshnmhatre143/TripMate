
const express = require("express");

const {
    registerUser,
    loginUser,
    logoutUser,
    getAuthStatus,
} = require("../controllers/authController");

const router = express.Router();

// Register a new user
router.post("/register", registerUser);

// Login an existing user
router.post("/login", loginUser);

// Check whether a user is logged in
router.get("/me", getAuthStatus);

// Logout user and clear authentication cookie
router.post("/logout", logoutUser);

module.exports = router;
