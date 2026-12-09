
const Trip = require("../models/Trip");
const crypto = require("crypto");

// ======================================================
// 1. CREATE A NEW TRIP
// ======================================================

const createTrip = async (req, res) => {
    try {
        const {
            title,
            destination,
            startDate,
            endDate,
            budget,
            currency,
            description,
        } = req.body;

        if (!title || !destination || !startDate || !endDate || budget === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required trip details.",
            });
        }

        const start = new Date(startDate);
        const end = new Date(endDate);

        if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid dates.",
            });
        }

        if (end < start) {
            return res.status(400).json({
                success: false,
                message: "End date cannot be before start date.",
            });
        }

        const tripBudget = Number(budget);

        if (!Number.isFinite(tripBudget) || tripBudget < 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid budget.",
            });
        }

        const inviteCode = crypto.randomBytes(4).toString("hex").toUpperCase();

        const trip = await Trip.create({
            title,
            destination,
            startDate: start,
            endDate: end,
            budget: tripBudget,
            currency: currency || "INR",
            description: description || "",
            inviteCode,
            createdBy: req.user._id,
            members: [
                {
                    user: req.user._id,
                    role: "Leader",
                },
            ],
        });

        return res.status(201).json({
            success: true,
            message: "Trip created successfully!",
            trip,
        });

    } catch (error) {
        console.error("Create trip error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to create trip.",
        });
    }
};


// ======================================================
// 2. GET ALL TRIPS OF THE LOGGED-IN USER
// ======================================================

const getMyTrips = async (req, res) => {
    try {
        const trips = await Trip.find({
            "members.user": req.user._id,
        })
            .populate("createdBy", "name email")
            .populate("members.user", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: trips.length,
            trips,
        });

    } catch (error) {
        console.error("Fetch trips error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch trips.",
        });
    }
};


// ======================================================
// 3. JOIN AN EXISTING TRIP USING INVITE CODE
// ======================================================

const joinTrip = async (req, res) => {
    try {
        const { inviteCode } = req.body;

        if (!inviteCode) {
            return res.status(400).json({
                success: false,
                message: "Please provide an invite code.",
            });
        }

        const trip = await Trip.findOne({
            inviteCode: inviteCode.trim().toUpperCase(),
        });

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Invalid invitation code.",
            });
        }

        const alreadyMember = trip.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        );

        if (alreadyMember) {
            return res.status(400).json({
                success: false,
                message: "You are already a member of this trip.",
            });
        }

        trip.members.push({
            user: req.user._id,
            role: "Planner",
        });

        await trip.save();

        return res.status(200).json({
            success: true,
            message: "You joined the trip successfully!",
            trip,
        });

    } catch (error) {
        console.error("Join trip error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to join trip.",
        });
    }
};


// ======================================================
// 4. DELETE A TRIP (CREATOR ONLY)
// ======================================================

const deleteTrip = async (req, res) => {
    try {
        const { tripId } = req.params;

        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Only the creator can delete the entire trip
        if (trip.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Only the trip creator can delete this trip.",
            });
        }

        await Trip.findByIdAndDelete(tripId);

        return res.status(200).json({
            success: true,
            message: "Trip deleted successfully.",
        });

    } catch (error) {
        console.error("Delete trip error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete trip.",
        });
    }
};


// ======================================================
// 5. LEAVE A TRIP (MEMBERS ONLY)
// ======================================================

const leaveTrip = async (req, res) => {
    try {
        const { tripId } = req.params;

        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Creator must delete the trip instead
        if (trip.createdBy.toString() === req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "The trip creator cannot leave their own trip. Delete the trip instead.",
            });
        }

        const isMember = trip.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(400).json({
                success: false,
                message: "You are not a member of this trip.",
            });
        }

        // Remove only the logged-in user from the members list
        trip.members = trip.members.filter(
            (member) => member.user.toString() !== req.user._id.toString()
        );

        await trip.save();

        return res.status(200).json({
            success: true,
            message: "You left the trip successfully.",
        });

    } catch (error) {
        console.error("Leave trip error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to leave trip.",
        });
    }
};


// ======================================================
// EXPORT CONTROLLER FUNCTIONS
// ======================================================

module.exports = {
    createTrip,
    getMyTrips,
    joinTrip,
    deleteTrip,
    leaveTrip,
};
