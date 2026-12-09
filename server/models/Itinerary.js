
const mongoose = require("mongoose");

const itinerarySchema = new mongoose.Schema(
    {
        // Trip to which this activity belongs
        trip: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Trip",
            required: true,
        },

        // Activity title
        title: {
            type: String,
            required: true,
            trim: true,
        },

        // Activity description
        description: {
            type: String,
            default: "",
        },

        // Location of the activity
        location: {
            type: String,
            required: true,
        },

        // Date of the activity
        date: {
            type: Date,
            required: true,
        },

        // Starting and ending times
        startTime: {
            type: String,
            required: true,
        },

        endTime: {
            type: String,
            required: true,
        },

        // Estimated cost of the activity
        estimatedCost: {
            type: Number,
            default: 0,
            min: 0,
        },

        // User who added this activity
        addedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("Itinerary", itinerarySchema);
