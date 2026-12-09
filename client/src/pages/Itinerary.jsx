

import { Link, useParams } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import {
    ArrowLeft,
    CalendarDays,
    
    MapPin,
    Wallet,
    Plus,
    Pencil,
    Trash2,
    X,
    LoaderCircle,
    Save,
    Plane,
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/useAuth";

function Itinerary() {
    const { tripId } = useParams();
    const { user } = useAuth();

    const [trip, setTrip] = useState(null);
    const [activities, setActivities] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");

    const [showForm, setShowForm] = useState(false);
    const [editingActivity, setEditingActivity] = useState(null);
    const [saving, setSaving] = useState(false);
    const [deletingId, setDeletingId] = useState(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        location: "",
        date: "",
        startTime: "",
        endTime: "",
        estimatedCost: "0",
    });

    // Get a date in YYYY-MM-DD format
    const getDateKey = (date) => {
        if (!date) return "";

        if (typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
            return date;
        }

        return new Date(date).toISOString().split("T")[0];
    };

    // Format date for display
    const formatDate = (date) => {
        return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    // Format currency
    const formatCost = (cost) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: trip?.currency || "INR",
            maximumFractionDigits: 0,
        }).format(cost || 0);
    };

    // Fetch trip details and itinerary activities
const fetchItinerary = useCallback(() => {
    return Promise.all([
        api.get("/trips"),
        api.get(`/itinerary/${tripId}`),
    ])
        .then(([tripResponse, itineraryResponse]) => {
            const selectedTrip = tripResponse.data.trips.find(
                (item) => item._id === tripId
            );

            if (!selectedTrip) {
                setError("Trip not found or you are not a member.");
                return;
            }

            setTrip(selectedTrip);
            setActivities(itineraryResponse.data.activities || []);
        })
        .catch((err) => {
            console.error("Fetch itinerary error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load the itinerary."
            );
        })
        .finally(() => {
            setLoading(false);
        });
}, [tripId]);

useEffect(() => {
    fetchItinerary();
}, [fetchItinerary]);

    // Find the current user's trip role
    const currentMember = trip?.members?.find(
        (member) =>
            String(member.user?._id || member.user) === String(user?._id)
    );

    const isViewer = currentMember?.role === "Viewer";

    // Generate all dates between trip start and end
    const getTripDays = () => {
        if (!trip) return [];

        const start = new Date(getDateKey(trip.startDate) + "T00:00:00Z");
        const end = new Date(getDateKey(trip.endDate) + "T00:00:00Z");

        const days = [];

        for (
            let current = new Date(start);
            current <= end;
            current.setUTCDate(current.getUTCDate() + 1)
        ) {
            days.push(current.toISOString().split("T")[0]);
        }

        return days;
    };

    // Open form for a new activity
    const openAddForm = (date = "") => {
        setEditingActivity(null);
        setFormError("");

        setFormData({
            title: "",
            description: "",
            location: "",
            date: date || getDateKey(trip.startDate),
            startTime: "",
            endTime: "",
            estimatedCost: "0",
        });

        setShowForm(true);
    };

    // Open form for editing an activity
    const openEditForm = (activity) => {
        setEditingActivity(activity);
        setFormError("");

        setFormData({
            title: activity.title || "",
            description: activity.description || "",
            location: activity.location || "",
            date: getDateKey(activity.date),
            startTime: activity.startTime || "",
            endTime: activity.endTime || "",
            estimatedCost: String(activity.estimatedCost ?? 0),
        });

        setShowForm(true);
    };

    // Handle form input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };
    // Convert 24-hour time into 12-hour AM/PM format
const formatTime = (time) => {
    if (!time) return "";

    const [hours, minutes] = time.split(":");
    const hour = Number(hours);
    const period = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;

    return `${String(formattedHour).padStart(2, "0")}:${minutes} ${period}`;
};

    // Add or update activity
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setFormError("");

            if (formData.endTime <= formData.startTime) {
                setFormError("End time must be after start time.");
                return;
            }

            const activityData = {
                ...formData,
                estimatedCost: Number(formData.estimatedCost),
            };

            if (editingActivity) {
                await api.put(
                    `/itinerary/${editingActivity._id}`,
                    activityData
                );
            } else {
                await api.post("/itinerary", {
                    tripId,
                    ...activityData,
                });
            }

            setShowForm(false);
            setEditingActivity(null);

            await fetchItinerary();

        } catch (err) {
            console.error("Save activity error:", err);

            setFormError(
                err.response?.data?.message ||
                "Unable to save activity. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    // Delete an activity
    const handleDelete = async (activityId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this activity?"
        );

        if (!confirmed) return;

        try {
            setDeletingId(activityId);

            await api.delete(`/itinerary/${activityId}`);

            setActivities((previous) =>
                previous.filter((activity) => activity._id !== activityId)
            );

        } catch (err) {
            console.error("Delete activity error:", err);

            alert(
                err.response?.data?.message ||
                "Unable to delete activity."
            );
        } finally {
            setDeletingId(null);
        }
    };

    // Loading screen
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#080e18]">
                <LoaderCircle
                    size={35}
                    className="animate-spin text-blue-500"
                />
            </div>
        );
    }

    // Error screen
    if (error || !trip) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#080e18] px-5 text-center text-white">
                <h2 className="text-2xl font-bold">
                    Unable to load itinerary
                </h2>

                <p className="mt-3 text-gray-400">
                    {error || "Trip not found."}
                </p>

                <Link
                    to={`/trips/${tripId}`}
                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Back to Trip
                </Link>
            </div>
        );
    }

    const tripDays = getTripDays();

    // Sort activities by date and start time
    const sortedActivities = [...activities].sort((a, b) => {
        const dateDifference =
            getDateKey(a.date).localeCompare(getDateKey(b.date));

        if (dateDifference !== 0) return dateDifference;

        return a.startTime.localeCompare(b.startTime);
    });

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#080e18] text-white">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="h-screen min-w-0 flex-1 overflow-y-auto px-5 py-8 md:px-10 lg:px-12">

                <div className="mx-auto max-w-5xl">

                    {/* Back Button */}
                    <Link
                        to={`/trips/${tripId}`}
                        className="mb-7 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                    >
                        <ArrowLeft size={17} />
                        Back to Trip Details
                    </Link>

                    {/* Page Header */}
                    <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                        <div>
                            <p className="mb-2 text-xs font-semibold tracking-widest text-blue-400">
                                TRIP PLANNING
                            </p>

                            <h1 className="text-3xl font-bold md:text-4xl">
                                {trip.title}
                            </h1>

                            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-400">
                                <span className="flex items-center gap-2">
                                    <MapPin size={16} />
                                    {trip.destination}
                                </span>

                                <span className="flex items-center gap-2">
                                    <CalendarDays size={16} />
                                    {tripDays.length} Days
                                </span>
                            </div>
                        </div>

                        {!isViewer && (
                            <button
                                type="button"
                                onClick={() => openAddForm()}
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                <Plus size={18} />
                                Add Activity
                            </button>
                        )}

                    </div>

                    {/* Trip Summary */}
                    <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2">

                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                    <CalendarDays size={20} />
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Travel Dates
                                    </p>

                                    <p className="mt-1 text-sm font-semibold">
                                        {getDateKey(trip.startDate)} to {getDateKey(trip.endDate)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                    <Wallet size={20} />
                                </div>

                                <div>
                                    <p className="text-xs text-gray-500">
                                        Planned Activity Cost
                                    </p>

                                    <p className="mt-1 text-sm font-semibold">
                                        {formatCost(
                                            activities.reduce(
                                                (total, activity) =>
                                                    total + Number(activity.estimatedCost || 0),
                                                0
                                            )
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Viewer Notice */}
                    {isViewer && (
                        <div className="mb-6 rounded-xl border border-blue-500/20 bg-blue-500/5 px-4 py-3 text-sm text-blue-300">
                            You have view-only access to this itinerary.
                        </div>
                    )}

                    {/* Activity Form */}
                    {showForm && (
                        <div className="mb-8 rounded-2xl border border-blue-500/30 bg-[#111c2a] p-6 md:p-7">

                            <div className="mb-6 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {editingActivity ? "Edit Activity" : "Add New Activity"}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Enter the details of your planned activity.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    className="rounded-lg p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            Activity Title *
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            placeholder="e.g. Visit Hadimba Temple"
                                            required
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            Location *
                                        </label>

                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            placeholder="e.g. Old Manali"
                                            required
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
                                        />
                                    </div>

                                </div>

                                <div>
                                    <label className="mb-2 block text-sm text-gray-300">
                                        Description
                                    </label>

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        rows="3"
                                        placeholder="Add some details about this activity..."
                                        className="w-full resize-none rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500"
                                    />
                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            Date *
                                        </label>

                                        <input
                                            type="date"
                                            name="date"
                                            value={formData.date}
                                            onChange={handleChange}
                                            min={getDateKey(trip.startDate)}
                                            max={getDateKey(trip.endDate)}
                                            required
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            Estimated Cost
                                        </label>

                                        <input
                                            type="number"
                                            name="estimatedCost"
                                            value={formData.estimatedCost}
                                            onChange={handleChange}
                                            min="0"
                                            step="0.01"
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                </div>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            Start Time *
                                        </label>

                                        <input
                                            type="time"
                                            name="startTime"
                                            value={formData.startTime}
                                            onChange={handleChange}
                                            required
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-2 block text-sm text-gray-300">
                                            End Time *
                                        </label>

                                        <input
                                            type="time"
                                            name="endTime"
                                            value={formData.endTime}
                                            onChange={handleChange}
                                            required
                                            className="w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                                        />
                                    </div>

                                </div>

                                {formError && (
                                    <p className="text-sm text-red-400">
                                        {formError}
                                    </p>
                                )}

                                <div className="flex flex-col gap-3 pt-2 sm:flex-row">

                                    <button
                                        type="submit"
                                        disabled={saving}
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {saving ? (
                                            <LoaderCircle size={17} className="animate-spin" />
                                        ) : (
                                            <Save size={17} />
                                        )}

                                        {saving
                                            ? "Saving..."
                                            : editingActivity
                                                ? "Update Activity"
                                                : "Save Activity"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="rounded-xl border border-white/10 px-6 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
                                    >
                                        Cancel
                                    </button>

                                </div>

                            </form>
                        </div>
                    )}

                    {/* Itinerary Days */}
                    <div className="space-y-7">

                        <div>
                            <h2 className="text-xl font-semibold">
                                Daily Itinerary
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Your activities, organized day by day.
                            </p>
                        </div>

                        {tripDays.map((day, index) => {
                            const dayActivities = sortedActivities.filter(
                                (activity) => getDateKey(activity.date) === day
                            );

                            return (
                                <div
                                    key={day}
                                    className="rounded-2xl border border-white/10 bg-[#111c2a] p-5 md:p-6"
                                >

                                    {/* Day Header */}
                                    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                                        <div className="flex items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                                <Plane size={21} />
                                            </div>

                                            <div>
                                                <h3 className="font-semibold">
                                                    Day {index + 1}
                                                </h3>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {formatDate(day)}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="w-fit rounded-lg bg-white/5 px-3 py-1.5 text-xs text-gray-400">
                                            {dayActivities.length} Activities
                                        </span>

                                    </div>

                                    {/* Activities */}
                                    {dayActivities.length === 0 ? (
                                        <div className="rounded-xl border border-dashed border-white/10 px-4 py-8 text-center">

                                            <CalendarDays
                                                size={25}
                                                className="mx-auto text-gray-600"
                                            />

                                            <p className="mt-3 text-sm text-gray-400">
                                                No activities planned for this day.
                                            </p>

                                            {!isViewer && (
                                                <button
                                                    type="button"
                                                    onClick={() => openAddForm(day)}
                                                    className="mt-3 text-sm font-medium text-blue-400 hover:text-blue-300"
                                                >
                                                    + Add an activity
                                                </button>
                                            )}

                                        </div>
                                    ) : (
                                        <div className="space-y-3">

                                            {dayActivities.map((activity) => (
                                                <div
                                                    key={activity._id}
                                                    className="rounded-xl border border-white/10 bg-[#080e18] p-4"
                                                >

                                                    <div className="flex flex-col justify-between gap-4 sm:flex-row">

                                                        <div className="min-w-0 flex-1">

                                                            <div className="flex flex-wrap items-center gap-3">
                                                                <h4 className="font-semibold text-white">
                                                                    {activity.title}
                                                                </h4>

                                                                <span className="rounded-md bg-blue-500/10 px-2 py-1 text-xs text-blue-400">
                                                                   {formatTime(activity.startTime)} – {formatTime(activity.endTime)}
                                                                </span>
                                                            </div>

                                                            <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                                                                <MapPin
                                                                    size={15}
                                                                    className="shrink-0 text-blue-400"
                                                                />
                                                                {activity.location}
                                                            </p>

                                                            {activity.description && (
                                                                <p className="mt-3 text-sm leading-6 text-gray-500">
                                                                    {activity.description}
                                                                </p>
                                                            )}

                                                            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-500">

                                                                <span className="flex items-center gap-1.5">
                                                                    <Wallet size={14} />
                                                                    {formatCost(activity.estimatedCost)}
                                                                </span>

                                                                {activity.addedBy?.name && (
                                                                    <span>
                                                                        Added by {activity.addedBy.name}
                                                                    </span>
                                                                )}

                                                            </div>

                                                        </div>

                                                        {!isViewer && (
                                                            <div className="flex shrink-0 items-start gap-2">

                                                                <button
                                                                    type="button"
                                                                    onClick={() => openEditForm(activity)}
                                                                    title="Edit activity"
                                                                    className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                                                                >
                                                                    <Pencil size={16} />
                                                                </button>

                                                                <button
                                                                    type="button"
                                                                    onClick={() => handleDelete(activity._id)}
                                                                    disabled={deletingId === activity._id}
                                                                    title="Delete activity"
                                                                    className="rounded-lg border border-white/10 p-2.5 text-gray-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                                                                >
                                                                    {deletingId === activity._id ? (
                                                                        <LoaderCircle
                                                                            size={16}
                                                                            className="animate-spin"
                                                                        />
                                                                    ) : (
                                                                        <Trash2 size={16} />
                                                                    )}
                                                                </button>

                                                            </div>
                                                        )}

                                                    </div>

                                                </div>
                                            ))}

                                        </div>
                                    )}

                                </div>
                            );
                        })}

                    </div>

                </div>
            </main>
        </div>
    );
}

export default Itinerary;

