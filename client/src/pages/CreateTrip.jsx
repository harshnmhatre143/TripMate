
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    MapPin,
    CalendarDays,
    Wallet,
    FileText,
    Plane,
    Image,
    Loader2,
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";

function CreateTrip() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        destination: "",
        startDate: "",
        endDate: "",
        budget: "",
        currency: "INR",
        description: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Destination image preview
    const getDestinationImage = () => {
        const destination = formData.destination.toLowerCase();

        if (destination.includes("goa")) {
            return "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200";
        }

        if (destination.includes("manali")) {
            return "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200";
        }

        if (destination.includes("bali")) {
            return "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200";
        }

        if (destination.includes("switzerland")) {
            return "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200";
        }

        return "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200";
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (new Date(formData.endDate) < new Date(formData.startDate)) {
            setError("End date cannot be before start date.");
            return;
        }

        if (
            formData.budget === "" ||
            !Number.isFinite(Number(formData.budget)) ||
            Number(formData.budget) < 0
        ) {
            setError("Please enter a valid budget.");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/trips", {
                ...formData,
                budget: Number(formData.budget),
            });

            if (response.data.success) {
                navigate("/my-trips", { replace: true });
            }
        } catch (err) {
            console.error("Create trip error:", err);

            setError(
                err.response?.data?.message ||
                "Unable to create trip. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const inputClass =
        "w-full rounded-xl border border-white/10 bg-[#080e18] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500";

    const labelClass =
        "mb-2 block text-sm font-medium text-gray-300";

    const today = new Date();
    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    )
        .toISOString()
        .split("T")[0];

    return (
        <div className="flex h-screen w-full overflow-hidden bg-[#080e18] text-white">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <main className="h-screen min-w-0 flex-1 overflow-y-auto px-6 py-8 md:px-10 lg:px-12">

                <div className="mx-auto max-w-6xl">

                    {/* Header */}
                    <div className="mb-8">

                        <Link
                            to="/my-trips"
                            className="mb-5 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-blue-400"
                        >
                            <ArrowLeft size={17} />
                            Back to My Trips
                        </Link>

                        <div>
                            <p className="mb-2 text-sm font-medium text-blue-400">
                                PLAN YOUR NEXT ADVENTURE
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                                Create a New Trip
                            </h1>

                            <p className="mt-2 text-sm text-gray-400 md:text-base">
                                Add your trip details and start planning with your friends.
                            </p>
                        </div>

                    </div>

                    {/* Main Layout */}
                    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_0.8fr]">

                        {/* Form */}
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 rounded-2xl border border-white/10 bg-[#111c2a] p-5 md:p-7"
                        >

                            {/* Basic Information */}
                            <div>
                                <div className="mb-5">
                                    <h2 className="text-lg font-semibold">
                                        Trip Information
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Give your trip a name and choose your destination.
                                    </p>
                                </div>

                                <div className="space-y-5">

                                    {/* Trip Title */}
                                    <div>
                                        <label className={labelClass}>
                                            Trip Name
                                        </label>

                                        <input
                                            type="text"
                                            name="title"
                                            value={formData.title}
                                            onChange={handleChange}
                                            placeholder="e.g. Goa Weekend Getaway"
                                            required
                                            className={inputClass}
                                        />
                                    </div>

                                    {/* Destination */}
                                    <div>
                                        <label className={labelClass}>
                                            Destination
                                        </label>

                                        <div className="relative">
                                            <MapPin
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                            />

                                            <input
                                                type="text"
                                                name="destination"
                                                value={formData.destination}
                                                onChange={handleChange}
                                                placeholder="Where are you going?"
                                                required
                                                className={`${inputClass} pl-11`}
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="h-px bg-white/10" />

                            {/* Dates */}
                            <div>
                                <h2 className="mb-4 text-lg font-semibold">
                                    Travel Dates
                                </h2>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className={labelClass}>
                                            Start Date
                                        </label>

                                        <div className="relative">
                                            <CalendarDays
                                                size={17}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                            />

                                            <input
                                                type="date"
                                                name="startDate"
                                                value={formData.startDate}
                                                onChange={handleChange}
                                                min={localToday}
                                                required
                                                className={`${inputClass} pl-11 [color-scheme:dark]`}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            End Date
                                        </label>

                                        <div className="relative">
                                            <CalendarDays
                                                size={17}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                            />

                                            <input
                                                type="date"
                                                name="endDate"
                                                value={formData.endDate}
                                                onChange={handleChange}
                                                min={formData.startDate || localToday}
                                                required
                                                className={`${inputClass} pl-11 [color-scheme:dark]`}
                                            />
                                        </div>
                                    </div>

                                </div>
                            </div>

                            <div className="h-px bg-white/10" />

                            {/* Budget */}
                            <div>
                                <h2 className="mb-4 text-lg font-semibold">
                                    Trip Budget
                                </h2>

                                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                    <div>
                                        <label className={labelClass}>
                                            Total Budget
                                        </label>

                                        <div className="relative">
                                            <Wallet
                                                size={18}
                                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                            />

                                            <input
                                                type="number"
                                                name="budget"
                                                value={formData.budget}
                                                onChange={handleChange}
                                                placeholder="50000"
                                                min="0"
                                                required
                                                className={`${inputClass} pl-11`}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Currency
                                        </label>

                                        <select
                                            name="currency"
                                            value={formData.currency}
                                            onChange={handleChange}
                                            className={`${inputClass} [color-scheme:dark]`}
                                        >
                                            <option value="INR">INR (₹)</option>
                                            <option value="USD">USD ($)</option>
                                            <option value="EUR">EUR (€)</option>
                                            <option value="GBP">GBP (£)</option>
                                        </select>
                                    </div>

                                </div>
                            </div>

                            <div className="h-px bg-white/10" />

                            {/* Description */}
                            <div>
                                <label className={labelClass}>
                                    Trip Description
                                    <span className="ml-2 text-xs font-normal text-gray-500">
                                        Optional
                                    </span>
                                </label>

                                <div className="relative">
                                    <FileText
                                        size={17}
                                        className="absolute left-4 top-4 text-gray-500"
                                    />

                                    <textarea
                                        name="description"
                                        value={formData.description}
                                        onChange={handleChange}
                                        placeholder="Tell your group about this trip..."
                                        rows="4"
                                        className={`${inputClass} resize-none pl-11`}
                                    />
                                </div>
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={19} className="animate-spin" />
                                        Creating Trip...
                                    </>
                                ) : (
                                    <>
                                        <Plane size={18} />
                                        Create Trip
                                    </>
                                )}
                            </button>

                        </form>

                        {/* Destination Preview */}
                        <div className="space-y-5">

                            <div>
                                <h2 className="text-lg font-semibold">
                                    Destination Preview
                                </h2>

                                <p className="mt-1 text-sm text-gray-500">
                                    A preview of the place you're planning to visit.
                                </p>
                            </div>

                            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111c2a]">

                                <div className="relative h-64 overflow-hidden">
                                    <img
                                        src={getDestinationImage()}
                                        alt="Destination preview"
                                        className="h-full w-full object-cover transition duration-500"
                                        onError={(e) => {
                                            e.currentTarget.src =
                                                "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200";
                                        }}
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                    <div className="absolute bottom-5 left-5 right-5">
                                        <p className="mb-2 text-xs font-medium uppercase tracking-wider text-blue-300">
                                            Your Destination
                                        </p>

                                        <h3 className="text-2xl font-bold">
                                            {formData.destination || "Your next adventure"}
                                        </h3>
                                    </div>
                                </div>

                                <div className="space-y-4 p-5">

                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
                                            <Plane size={19} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                {formData.title || "Your trip name"}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Trip name
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
                                            <CalendarDays size={19} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                {formData.startDate && formData.endDate
                                                    ? `${formData.startDate} — ${formData.endDate}`
                                                    : "Travel dates not selected"}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Travel period
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-400">
                                            <Wallet size={19} />
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                {formData.budget
                                                    ? `${formData.currency} ${Number(formData.budget).toLocaleString()}`
                                                    : "Budget not added"}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                Estimated trip budget
                                            </p>
                                        </div>
                                    </div>

                                </div>
                            </div>

                            {/* Helpful Note */}
                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
                                <div className="flex gap-3">
                                    <Image
                                        size={20}
                                        className="shrink-0 text-blue-400"
                                    />

                                    <div>
                                        <p className="text-sm font-medium text-gray-200">
                                            Your trip cover
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-400">
                                            This is currently a visual preview. We'll connect the destination image to your saved trip and My Trips cards in the next step.
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>

                </div>

            </main>
        </div>
    );
}

export default CreateTrip;
