
const Itinerary = require("../models/Itinerary");
const Trip = require("../models/Trip");

// ======================================================
// 1. ADD AN ACTIVITY TO A TRIP
// ======================================================


const addActivity = async (req, res) => {
    try {
        const {
            tripId,
            title,
            description,
            location,
            date,
            startTime,
            endTime,
            estimatedCost,
        } = req.body;

        // Check required fields
        if (
            !tripId ||
            !title ||
            !location ||
            !date ||
            !startTime ||
            !endTime
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required activity details.",
            });
        }

        // Find the trip
        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Find the logged-in user's membership
        const member = trip.members.find(
            (member) =>
                member.user.toString() === req.user._id.toString()
        );

        if (!member) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this trip.",
            });
        }

        // Viewers cannot add activities
        if (member.role === "Viewer") {
            return res.status(403).json({
                success: false,
                message: "Viewers cannot add activities.",
            });
        }

        // Validate activity date
        const activityDate = new Date(date);

        if (Number.isNaN(activityDate.getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid activity date.",
            });
        }

        // Activity must fall within the trip dates
        if (
            activityDate < new Date(trip.startDate) ||
            activityDate > new Date(trip.endDate)
        ) {
            return res.status(400).json({
                success: false,
                message: "Activity date must be within the trip dates.",
            });
        }

        // Validate time format and duration
        const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

        if (
            !timePattern.test(startTime) ||
            !timePattern.test(endTime) ||
            endTime <= startTime
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid times. End time must be after start time.",
            });
        }

        // Validate estimated cost
        const cost = Number(estimatedCost ?? 0);

        if (!Number.isFinite(cost) || cost < 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid estimated cost.",
            });
        }

        // Create and save the activity
        const activity = await Itinerary.create({
            trip: tripId,
            title,
            description: description || "",
            location,
            date: activityDate,
            startTime,
            endTime,
            estimatedCost: cost,
            addedBy: req.user._id,
        });

        return res.status(201).json({
            success: true,
            message: "Activity added successfully!",
            activity,
        });

    } catch (error) {
        console.error("Add activity error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to add activity.",
        });
    }
};



// ======================================================
// 2. GET ALL ACTIVITIES OF A TRIP
// ======================================================

const getItinerary = async (req, res) => {
    try {
        const { tripId } = req.params;

        // Find the trip
        const trip = await Trip.findById(tripId);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Only trip members can view its itinerary
        const isMember = trip.members.some(
            (member) => member.user.toString() === req.user._id.toString()
        );

        if (!isMember) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to view this itinerary.",
            });
        }

        // Fetch activities belonging to this trip
        const activities = await Itinerary.find({ trip: tripId })
            .populate("addedBy", "name email")
            .sort({ date: 1, startTime: 1 });

        return res.status(200).json({
            success: true,
            count: activities.length,
            activities,
        });

    } catch (error) {
        console.error("Get itinerary error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch itinerary.",
        });
    }
};

// ======================================================
// 3. UPDATE AN EXISTING ACTIVITY
// ======================================================

const updateActivity = async (req, res) => {
    try {
        const { activityId } = req.params;

        // Find the activity
        const activity = await Itinerary.findById(activityId);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: "Activity not found.",
            });
        }

        // Find the trip to check membership and role
        const trip = await Trip.findById(activity.trip);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Check whether the user belongs to this trip
        const member = trip.members.find(
            (member) =>
                member.user.toString() === req.user._id.toString()
        );

        if (!member) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this trip.",
            });
        }

        // Viewers are not allowed to update activities
        if (member.role === "Viewer") {
            return res.status(403).json({
                success: false,
                message: "Viewers cannot update activities.",
            });
        }

        // Only allow these fields to be updated
        const allowedFields = [
            "title",
            "description",
            "location",
            "date",
            "startTime",
            "endTime",
            "estimatedCost",
        ];

        // Copy only allowed fields from the request
        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        // Validate required text fields if they are being updated
        for (const field of ["title", "location", "startTime", "endTime"]) {
            if (
                updates[field] !== undefined &&
                (typeof updates[field] !== "string" ||
                    !updates[field].trim())
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field} cannot be empty.`,
                });
            }
        }

        // Validate activity date if it is being updated
        if (updates.date !== undefined) {
            const updatedDate = new Date(updates.date);

            if (Number.isNaN(updatedDate.getTime())) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid activity date.",
                });
            }

            // Activity date must be within trip dates
            if (
                updatedDate < new Date(trip.startDate) ||
                updatedDate > new Date(trip.endDate)
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Activity date must be within the trip dates.",
                });
            }

            updates.date = updatedDate;
        }

        // Validate estimated cost if it is being updated
        if (updates.estimatedCost !== undefined) {
            const cost = Number(updates.estimatedCost);

            if (!Number.isFinite(cost) || cost < 0) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid estimated cost.",
                });
            }

            updates.estimatedCost = cost;
        }

        // Check that the updated end time is after the start time
        const finalStartTime = updates.startTime || activity.startTime;
        const finalEndTime = updates.endTime || activity.endTime;

        const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;

        if (
            !timePattern.test(finalStartTime) ||
            !timePattern.test(finalEndTime) ||
            finalEndTime <= finalStartTime
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide valid times. End time must be after start time.",
            });
        }

        // Apply updates and save
        Object.assign(activity, updates);

        await activity.save();

        return res.status(200).json({
            success: true,
            message: "Activity updated successfully!",
            activity,
        });

    } catch (error) {
        console.error("Update activity error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to update activity.",
        });
    }
};


// ======================================================
// 4. DELETE AN EXISTING ACTIVITY
// ======================================================

const deleteActivity = async (req, res) => {
    try {
        const { activityId } = req.params;

        // Find the activity
        const activity = await Itinerary.findById(activityId);

        if (!activity) {
            return res.status(404).json({
                success: false,
                message: "Activity not found.",
            });
        }

        // Find the trip associated with this activity
        const trip = await Trip.findById(activity.trip);

        if (!trip) {
            return res.status(404).json({
                success: false,
                message: "Trip not found.",
            });
        }

        // Check whether the logged-in user is a trip member
        const member = trip.members.find(
            (member) =>
                member.user.toString() === req.user._id.toString()
        );

        if (!member) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this trip.",
            });
        }

        // Viewers cannot delete activities
        if (member.role === "Viewer") {
            return res.status(403).json({
                success: false,
                message: "Viewers cannot delete activities.",
            });
        }

        // Delete the activity from MongoDB
        await Itinerary.findByIdAndDelete(activityId);

        return res.status(200).json({
            success: true,
            message: "Activity deleted successfully!",
        });

    } catch (error) {
        console.error("Delete activity error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete activity.",
        });
    }
};


// Export functions for the routes
module.exports = {
    addActivity,
    getItinerary,
    updateActivity,
    deleteActivity,
};
