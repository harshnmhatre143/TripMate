
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    createTrip,
    getMyTrips,
    joinTrip,
    deleteTrip,
    leaveTrip,
} = require("../controllers/tripController");

// Create a trip
router.post("/", protect, createTrip);

// Get logged-in user's trips
router.get("/", protect, getMyTrips);

// Join a trip
router.post("/join", protect, joinTrip);

// Delete a trip (creator only)
router.delete("/:tripId", protect, deleteTrip);

// Leave a trip (members only)
router.delete("/:tripId/leave", protect, leaveTrip);

module.exports = router;
