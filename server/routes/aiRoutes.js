
const express = require("express");
const protect = require("../middleware/authMiddleware");

const {
    getVenueRecommendations,
    chatWithAI,
} = require("../controllers/aiController");

const router = express.Router();

// ==========================================
// AI VENUE RECOMMENDATIONS
// POST /api/ai/recommendations
// ==========================================
router.post("/recommendations", protect, getVenueRecommendations);


// ==========================================
// AI CONCIERGE CHAT
// POST /api/ai/chat
// ==========================================
router.post("/chat", protect, chatWithAI);

module.exports = router;
