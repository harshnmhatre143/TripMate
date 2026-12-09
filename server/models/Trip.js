const mongoose = require("mongoose");
// ======================================================
// 1. TRIP MEMBER SCHEMA
// ======================================================

// Defines the users who are part of a trip.
// Each member has a role that controls their permissions.

const memberSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",  // Connects this member to the User collection
            require: true,

        },
          role: {
            type: String,
            enum: ["Leader", "Planner", "Viewer"],
            default: "Planner",
        },

        joinedAt: {
            type: Date,
            default: Date.now,
        },


    },
    { _id: false}
);
// ======================================================
// 2. MAIN TRIP SCHEMA
// ======================================================
const tripSchema = new mongoose.Schema(
    {
          // Name of the trip
        title: {
            type: String,
            required: true,
            trim: true,
        },

        // Destination of the trip
        destination: {
            type: String,
            required: true,
            trim: true,
        },
           // Trip starting date
        startDate: {
            type: Date,
            required: true,
        },
         // Trip ending date
        endDate: {
            type: Date,
            required: true,
        },

        // Total planned budget for the trip
        budget: {
            type: Number,
            required: true,
            min: 0,
        },

        // Currency used for the trip
        currency: {
            type: String,
            default: "INR",
        },
        // Optional trip description
        description: {
            type: String,
            default: "",
            trim: true,
        },
          // Unique code that friends can use to join the trip
        inviteCode: {
            type: String,
            required: true,
            unique: true,
        },

        // User who originally created the trip
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
         // All users who are members of this trip
        members: [memberSchema],
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt
    }
);
// ======================================================
// 3. EXPORT TRIP MODEL
// ======================================================

module.exports = mongoose.model("Trip", tripSchema);