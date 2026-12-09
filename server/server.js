
// ======================================================
// 1. IMPORT REQUIRED PACKAGES AND FILES
// ======================================================

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const http = require("http");
const { Server } = require("socket.io");

const connectDB = require("./config/db");

require("dotenv").config();


// ======================================================
// 2. INITIALIZE EXPRESS AND HTTP SERVER
// ======================================================

const app = express();

// Create an HTTP server for Express and Socket.IO.
const server = http.createServer(app);


// ======================================================
// 3. CONFIGURE CORS
// ======================================================

// Frontend URL is configurable for local development and deployment.
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

// Allow the frontend to communicate with the backend.
// Credentials are required for browser cookies.
app.use(
    cors({
        origin: FRONTEND_URL,
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
    })
);


// ======================================================
// 4. GLOBAL MIDDLEWARE
// ======================================================

// Parse incoming JSON request bodies.
app.use(express.json());

// Parse cookies sent by the browser.
// After this, cookies are available through req.cookies.
app.use(cookieParser());


// ======================================================
// 5. CONFIGURE SOCKET.IO
// ======================================================

// Socket.IO will handle:
// - Live itinerary updates
// - Group member presence
// - Real-time chat
// - Voting and collaboration

const io = new Server(server, {
    cors: {
        origin: FRONTEND_URL,
        credentials: true,
        methods: ["GET", "POST"],
    },
});


// ======================================================
// 6. API ROUTES
// ======================================================

// Authentication routes:
// POST /api/auth/register
// POST /api/auth/login

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


// User routes:
// GET /api/users/me

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);


// Trip routes:
// POST /api/trips
// GET  /api/trips

const tripRoutes = require("./routes/tripRoutes");
app.use("/api/trips", tripRoutes);


// Itinerary routes

const itineraryRoutes = require("./routes/itineraryRoutes");
app.use("/api/itinerary", itineraryRoutes);


// AI routes

const aiRoutes = require("./routes/aiRoutes");
app.use("/api/ai", aiRoutes);


// ======================================================
// 7. BASIC HEALTH-CHECK ROUTES
// ======================================================

// Check whether the backend is running.

app.get("/", (req, res) => {
    res.send("TripMate API is running!");
});


// Check whether the API is responding correctly.

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TripMate server is healthy",
    });
});


// ======================================================
// 8. SOCKET.IO CONNECTION EVENTS
// ======================================================

io.on("connection", (socket) => {

    console.log("User connected:", socket.id);

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });

});


// ======================================================
// 9. START SERVER AFTER DATABASE CONNECTION
// ======================================================

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {

        server.listen(PORT, () => {
            console.log(`TripMate server running on port ${PORT}`);
        });

    })
    .catch((error) => {

        console.error("Server startup failed:", error.message);
        process.exit(1);

    });


// Export app, server and Socket.IO.

module.exports = { app, server, io };
