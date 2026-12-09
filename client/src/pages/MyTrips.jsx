
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    MapPin,
    CalendarDays,
    Wallet,
    Users,
    Plus,
    Plane,
    RefreshCw,
    ArrowUpRight,
    Trash2,
    LogOut,
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/useAuth";
import { getDestinationImage } from "../utils/destinationImages";

function MyTrips() {
    const { user } = useAuth();

    const [trips, setTrips] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionLoading, setActionLoading] = useState(null);

   const fetchTrips = async () => {
    try {
        const response = await api.get("/trips");
        setTrips(response.data.trips || []);
    } catch (err) {
        console.error("Fetch trips error:", err);
        setError(err.response?.data?.message || "Unable to load your trips.");
    } finally {
        setLoading(false);
    }
};

useEffect(() => {
    const loadTrips = () => {
        fetchTrips();
    };

    loadTrips();
}, []);

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatBudget = (budget, currency) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: currency || "INR",
            maximumFractionDigits: 0,
        }).format(Number(budget) || 0);
    };

    const getCurrentUserId = () => {
        return String(user?.id || user?._id || "");
    };

    const getUserRole = (trip) => {
        const currentUserId = getCurrentUserId();

        const membership = trip.members?.find((member) => {
            const memberId = member.user?._id || member.user;
            return String(memberId) === currentUserId;
        });

        return membership?.role || "Member";
    };

    const isTripCreator = (trip) => {
        const creatorId = trip.createdBy?._id || trip.createdBy;

        return String(creatorId) === getCurrentUserId();
    };

    // Delete or leave a trip
    const handleTripAction = async (trip, action) => {
        const isDeleting = action === "delete";

        const confirmed = window.confirm(
            isDeleting
                ? `Are you sure you want to permanently delete "${trip.title}"? This will remove the trip for all members.`
                : `Are you sure you want to leave "${trip.title}"?`
        );

        if (!confirmed) return;

        try {
            setActionLoading(`${trip._id}-${action}`);
            setError("");

            if (isDeleting) {
                await api.delete(`/trips/${trip._id}`);
            } else {
                await api.delete(`/trips/${trip._id}/leave`);
            }

            // Remove the trip from the current user's list
            setTrips((previousTrips) =>
                previousTrips.filter(
                    (item) => item._id !== trip._id
                )
            );

        } catch (err) {
            console.error(`${action} trip error:`, err);

            setError(
                err.response?.data?.message ||
                `Unable to ${action} this trip. Please try again.`
            );
        } finally {
            setActionLoading(null);
        }
    };

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#080e18] text-white">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="h-screen min-w-0 flex-1 overflow-y-auto px-6 py-8 md:px-10 lg:px-12">

                <div className="mx-auto max-w-7xl">

                    {/* Header */}
                    <header className="mb-12 flex flex-wrap items-center justify-between gap-5">

                        <div>
                            <p className="mb-3 text-xs uppercase tracking-[3px] text-blue-400">
                                Your Workspace
                            </p>

                            <h1 className="text-3xl font-semibold tracking-tight">
                                My Trips
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Manage your trips and travel plans.
                            </p>
                        </div>

                        <Link
                            to="/create-trip"
                            className="flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#080e18] transition hover:bg-blue-100"
                        >
                            <Plus size={18} />
                            Create Trip
                        </Link>

                    </header>

                    {/* Summary Cards */}
                    {!loading && !error && (
                        <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2">

                            <div className="rounded-xl border border-white/10 bg-[#111c2a] p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Total Trips
                                        </p>

                                        <h2 className="mt-3 text-3xl font-semibold">
                                            {trips.length}
                                        </h2>
                                    </div>

                                    <div className="rounded-lg bg-[#1d3047] p-3 text-blue-400">
                                        <Plane size={23} />
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-white/10 bg-[#111c2a] p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Travel Companions
                                        </p>

                                        <h2 className="mt-3 text-3xl font-semibold">
                                            {trips.reduce(
                                                (total, trip) =>
                                                    total + (trip.members?.length || 0),
                                                0
                                            )}
                                        </h2>
                                    </div>

                                    <div className="rounded-lg bg-[#1d3047] p-3 text-blue-400">
                                        <Users size={23} />
                                    </div>
                                </div>
                            </div>

                        </section>
                    )}

                    {/* Action Error */}
                    {error && (
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-500/20 bg-red-500/5 p-4">
                            <p className="text-sm text-red-400">
                                {error}
                            </p>

                            <button
                                onClick={() => setError("")}
                                className="text-sm text-gray-400 hover:text-white"
                            >
                                Dismiss
                            </button>
                        </div>
                    )}

                    {/* Loading */}
                    {loading && (
                        <div className="rounded-xl border border-white/10 bg-[#111c2a] py-24 text-center">
                            <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />

                            <p className="text-sm text-gray-500">
                                Loading your trips...
                            </p>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && trips.length === 0 && (
                        <div className="rounded-xl border border-white/10 bg-[#111c2a] px-6 py-24 text-center">

                            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-xl bg-[#1d3047] text-blue-400">
                                <Plane size={30} />
                            </div>

                            <h2 className="text-2xl font-semibold">
                                No trips planned yet
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500">
                                Your next adventure starts here. Create your own trip
                                or join an existing trip using an invitation code.
                            </p>

                            <div className="mt-7 flex flex-wrap justify-center gap-3">
                                <Link
                                    to="/create-trip"
                                    className="inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-sm font-semibold text-[#080e18] transition hover:bg-blue-100"
                                >
                                    <Plus size={18} />
                                    Create a Trip
                                </Link>

                                <Link
                                    to="/join-trip"
                                    className="inline-flex items-center gap-2 rounded-md bg-[#1d3047] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263e5b]"
                                >
                                    Join a Trip
                                </Link>
                            </div>

                        </div>
                    )}

                    {/* Trips List */}
                    {!loading && trips.length > 0 && (
                        <section>

                            <div className="mb-7 flex items-end justify-between">
                                <div>
                                    <h2 className="text-2xl font-semibold">
                                        Your Destinations
                                    </h2>

                                    <p className="mt-2 text-sm text-gray-500">
                                        Places you're planning to explore.
                                    </p>
                                </div>

                                <span className="text-sm text-blue-400">
                                    {trips.length} {trips.length === 1 ? "Trip" : "Trips"}
                                </span>
                            </div>

                            <div className="space-y-6">

                                {trips.map((trip) => {
                                    const isCreator = isTripCreator(trip);
                                    const currentAction = actionLoading?.startsWith(
                                        `${trip._id}-`
                                    );

                                    return (
                                        <article
                                            key={trip._id}
                                            className="flex flex-col gap-6 rounded-xl border border-white/10 bg-[#111c2a] p-5 transition hover:border-blue-400/40 xl:flex-row"
                                        >

                                            {/* Destination Image */}
                                            <div className="h-52 w-full shrink-0 overflow-hidden rounded-lg bg-[#1d3047] xl:h-56 xl:w-64">
                                                {getDestinationImage(trip.destination) ? (
                                                    <img
                                                        src={getDestinationImage(trip.destination)}
                                                        alt={trip.destination}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-full flex-col items-center justify-center gap-3 text-blue-400">
                                                        <MapPin size={36} />
                                                        <span className="text-sm font-medium">
                                                            {trip.destination}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Trip Information */}
                                            <div className="min-w-0 flex-1 py-2">

                                                <div className="flex flex-wrap items-start justify-between gap-3">

                                                    <div>
                                                        <p className="mb-2 text-xs tracking-wider text-blue-400">
                                                            YOUR TRIP
                                                        </p>

                                                        <h3 className="text-2xl font-semibold">
                                                            {trip.title}
                                                        </h3>

                                                        <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
                                                            <MapPin size={16} className="text-blue-400" />
                                                            {trip.destination}
                                                        </p>
                                                    </div>

                                                    <span className="rounded-md bg-[#1d3047] px-3 py-2 text-xs font-semibold text-blue-300">
                                                        {getUserRole(trip)}
                                                    </span>

                                                </div>

                                                <p className="mt-5 text-sm leading-7 text-gray-400">
                                                    {trip.description || "Get ready to explore and create unforgettable memories."}
                                                </p>

                                                <div className="mt-6 flex flex-wrap gap-x-7 gap-y-4 text-sm text-gray-400">

                                                    <span className="flex items-center gap-2">
                                                        <CalendarDays size={17} className="text-blue-400" />
                                                        {formatDate(trip.startDate)} – {formatDate(trip.endDate)}
                                                    </span>

                                                    <span className="flex items-center gap-2">
                                                        <Wallet size={17} className="text-blue-400" />
                                                        {formatBudget(trip.budget, trip.currency)}
                                                    </span>

                                                    <span className="flex items-center gap-2">
                                                        <Users size={17} className="text-blue-400" />
                                                        {trip.members?.length || 0} Members
                                                    </span>

                                                </div>

                                            </div>

                                            {/* Actions */}
                                            <div className="flex flex-col justify-end gap-3 xl:w-40">

                                                <Link
                                                    to={`/trips/${trip._id}`}
                                                    className="flex w-full items-center justify-center gap-2 rounded-md bg-[#1d3047] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263e5b]"
                                                >
                                                    View Trip
                                                    <ArrowUpRight size={17} />
                                                </Link>

                                                <button
                                                    onClick={() =>
                                                        handleTripAction(
                                                            trip,
                                                            isCreator ? "delete" : "leave"
                                                        )
                                                    }
                                                    disabled={currentAction}
                                                    className="flex w-full items-center justify-center gap-2 rounded-md border border-red-500/20 px-5 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    {currentAction ? (
                                                        <RefreshCw size={16} className="animate-spin" />
                                                    ) : isCreator ? (
                                                        <Trash2 size={16} />
                                                    ) : (
                                                        <LogOut size={16} />
                                                    )}

                                                    {currentAction
                                                        ? "Please wait..."
                                                        : isCreator
                                                            ? "Delete Trip"
                                                            : "Leave Trip"}
                                                </button>

                                            </div>

                                        </article>
                                    );
                                })}

                            </div>

                        </section>
                    )}

                    <div className="h-12" />

                </div>
            </main>
        </div>
    );
}

export default MyTrips;

