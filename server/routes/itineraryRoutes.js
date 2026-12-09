
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
    addActivity,
    getItinerary,
    updateActivity,
    deleteActivity,
} = require("../controllers/itineraryController");

// Add an activity
router.post("/", protect, addActivity);

// Get activities of a particular trip
router.get("/:tripId", protect, getItinerary);

// Update an existing activity
router.put("/:activityId", protect, updateActivity);

// Delete an existing activity
router.delete("/:activityId", protect, deleteActivity);

module.exports = router;
