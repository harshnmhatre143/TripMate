
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
    ArrowLeft,
    MapPin,
    CalendarDays,
    Wallet,
    Users,
    Copy,
    UserRound,
    LoaderCircle,
    Check,
   
    Ticket,
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";


function TripDetails() {
    const { tripId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [actionLoading, setActionLoading] = useState(false);
    const [actionError, setActionError] = useState("");
    const [trip, setTrip] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchTrip = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/trips");

                const selectedTrip = response.data.trips.find(
                    (item) => item._id === tripId
                );

                if (!selectedTrip) {
                    setError("Trip not found or you are not a member.");
                    return;
                }

                setTrip(selectedTrip);
            } catch (err) {
                console.error("Fetch trip details error:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load trip details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTrip();
    }, [tripId]);

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const formatBudget = (budget, currency) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency || "INR",
            maximumFractionDigits: 0,
        }).format(budget);
    };

    // Destination cover image
    const getDestinationImage = () => {
        const destination = (trip?.destination || "").toLowerCase();

        if (destination.includes("goa")) {
            return "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1400";
        }

        if (destination.includes("manali")) {
            return "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1400";
        }

        if (destination.includes("bali")) {
            return "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1400";
        }

        if (destination.includes("switzerland")) {
            return "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1400";
        }

        return "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400";
    };

    const inviteLink = trip
        ? `${window.location.origin}/join-trip?code=${trip.inviteCode}`
        : "";

    const copyInviteLink = async () => {
        try {
            await navigator.clipboard.writeText(inviteLink);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch  {
            alert("Unable to copy invitation link.");
        }
    };
    const handleTripAction = async () => {
        const isCreator =
            String(trip.createdBy?._id || trip.createdBy) ===
            String(user?._id);

        const action = isCreator ? "delete" : "leave";

        const message = isCreator
            ? "Are you sure you want to delete this trip? This will remove it for all members."
            : "Are you sure you want to leave this trip?";

        if (!window.confirm(message)) {
            return;
        }

        try {
            setActionLoading(true);
            setActionError("");

            if (action === "delete") {
                await api.delete(`/trips/${trip._id}`);
            } else {
                await api.delete(`/trips/${trip._id}/leave`);
            }

            navigate("/my-trips");
        } catch (err) {
            console.error("Trip action error:", err);

            setActionError(
                err.response?.data?.message ||
                "Unable to complete this action. Please try again."
            );
        } finally {
            setActionLoading(false);
        }
    };

    // Loading state
    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-[#080e18]">
                <LoaderCircle
                    className="animate-spin text-blue-500"
                    size={35}
                />
            </div>
        );
    }

    // Error state
    if (error || !trip) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#080e18] px-5 text-center text-white">
                <h2 className="text-2xl font-bold">
                    Unable to open trip
                </h2>

                <p className="mt-3 text-gray-400">
                    {error || "Trip not found."}
                </p>

                <Link
                    to="/my-trips"
                    className="mt-6 rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
                >
                    Back to My Trips
                </Link>
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#080e18] text-white">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="h-screen min-w-0 flex-1 overflow-y-auto px-6 py-8 md:px-10 lg:px-12">

                <div className="mx-auto max-w-6xl">

                    {/* Back Button */}
                    <Link
                        to="/my-trips"
                        className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                    >
                        <ArrowLeft size={17} />
                        Back to My Trips
                    </Link>

                    {/* Trip Cover */}
                    <div className="relative h-64 overflow-hidden rounded-2xl border border-white/10 md:h-80">

                        <img
                            src={getDestinationImage()}
                            alt={trip.destination}
                            onError={(e) => {
                                e.currentTarget.src =
                                    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400";
                            }}
                            className="h-full w-full object-cover"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-9">

                            <p className="mb-3 text-xs font-semibold tracking-widest text-blue-300">
                                YOUR TRIP
                            </p>

                            <h1 className="text-3xl font-bold md:text-4xl">
                                {trip.title}
                            </h1>

                            <p className="mt-3 flex items-center gap-2 text-sm text-gray-200 md:text-base">
                                <MapPin size={18} />
                                {trip.destination}
                            </p>

                        </div>
                    </div>

                    {/* Description */}
                    <div className="mt-7">
                        <h2 className="text-lg font-semibold">
                            About this trip
                        </h2>

                        <p className="mt-2 max-w-3xl text-sm leading-7 text-gray-400">
                            {trip.description ||
                                "No trip description added yet."}
                        </p>
                    </div>

                    {/* View Itinerary */}
                    <div className="mt-7 rounded-2xl border border-white/10 bg-[#111c2a] p-6">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <h2 className="text-lg font-semibold text-white">
                                    Trip Activities
                                </h2>

                                <p className="mt-2 text-sm text-gray-400">
                                    Plan your activities, manage schedules and organize
                                    each day of your trip.
                                </p>
                            </div>

                            <Link
                                to={`/trips/${trip._id}/itinerary`}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                <CalendarDays size={18} />
                                View Activities
                            </Link>
                        </div>
                    </div>

                    {/* Delete / Leave Trip */}
                    <div className="mt-6">

                        {actionError && (
                            <p className="mb-3 text-sm text-red-400">
                                {actionError}
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={handleTripAction}
                            disabled={actionLoading}
                            className="rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {actionLoading
                                ? "Please wait..."
                                : String(trip.createdBy?._id || trip.createdBy) ===
                                    String(user?._id)
                                    ? "Delete Trip"
                                    : "Leave Trip"}
                        </button>

                    </div>

                    {/* Trip Information */}
                    <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

                        {/* Dates */}
                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-6">
                            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <CalendarDays size={22} />
                            </div>

                            <p className="text-sm text-gray-500">
                                Travel Dates
                            </p>

                            <h3 className="mt-2 text-sm font-semibold text-white">
                                {formatDate(trip.startDate)}
                            </h3>

                            <p className="my-1 text-xs text-gray-500">
                                to
                            </p>

                            <h3 className="text-sm font-semibold text-white">
                                {formatDate(trip.endDate)}
                            </h3>
                        </div>

                        {/* Budget */}
                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-6">
                            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <Wallet size={22} />
                            </div>

                            <p className="text-sm text-gray-500">
                                Total Budget
                            </p>

                            <h3 className="mt-2 text-2xl font-bold">
                                {formatBudget(
                                    trip.budget,
                                    trip.currency
                                )}
                            </h3>

                            <p className="mt-2 text-xs text-gray-500">
                                Planned trip budget
                            </p>
                        </div>

                        {/* Members */}
                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-6">
                            <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <Users size={22} />
                            </div>

                            <p className="text-sm text-gray-500">
                                Trip Members
                            </p>

                            <h3 className="mt-2 text-2xl font-bold">
                                {trip.members?.length || 0}
                            </h3>

                            <p className="mt-2 text-xs text-gray-500">
                                People in this trip
                            </p>
                        </div>

                    </div>

                    {/* Invite Friends */}
                    <div className="mt-8 rounded-2xl border border-white/10 bg-[#111c2a] p-6 md:p-7">

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <Ticket size={22} />
                            </div>

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Invite Friends
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    Share this link with friends to join your trip.
                                </p>
                            </div>
                        </div>

                        <div className="mt-6">
                            <label className="mb-2 block text-sm font-medium text-gray-300">
                                Invitation Code
                            </label>

                            <p className="rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm font-semibold tracking-widest text-blue-400">
                                {trip.inviteCode}
                            </p>
                        </div>

                        <div className="mt-4 flex flex-col gap-3 sm:flex-row">

                            <input
                                type="text"
                                value={inviteLink}
                                readOnly
                                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-gray-400 outline-none"
                            />

                            <button
                                type="button"
                                onClick={copyInviteLink}
                                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                {copied ? (
                                    <>
                                        <Check size={18} />
                                        Copied!
                                    </>
                                ) : (
                                    <>
                                        <Copy size={18} />
                                        Copy Link
                                    </>
                                )}
                            </button>

                        </div>

                    </div>

                    {/* Members List */}
                    <div className="mt-8 rounded-2xl border border-white/10 bg-[#111c2a] p-6 md:p-7">

                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Trip Members
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    People who are part of this adventure.
                                </p>
                            </div>

                            <span className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-sm font-semibold text-blue-400">
                                {trip.members?.length || 0} Members
                            </span>
                        </div>

                        <div className="space-y-4">

                            {trip.members?.map((member, index) => (
                                <div
                                    key={member.user?._id || index}
                                    className="flex items-center justify-between gap-3 border-b border-white/5 pb-4 last:border-0 last:pb-0"
                                >

                                    <div className="flex min-w-0 items-center gap-3">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-500/10 text-blue-400">
                                            <UserRound size={21} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {member.user?.name ||
                                                    "Trip Member"}
                                            </p>

                                            <p className="truncate text-xs text-gray-500">
                                                {member.user?.email || ""}
                                            </p>
                                        </div>

                                    </div>

                                    <span className="shrink-0 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-400">
                                        {member.role}
                                    </span>

                                </div>
                            ))}

                        </div>

                    </div>

                </div>

            </main>
        </div>
    );
}

export default TripDetails;

