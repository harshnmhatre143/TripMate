
import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import {
    Users,
    ArrowRight,
  
    ArrowLeft,
    Ticket,
    ShieldCheck,
    Loader2,
   
} from "lucide-react";

import api from "../services/api";
import Sidebar from "../components/Sidebar";

function JoinTrip() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const [inviteCode, setInviteCode] = useState(
        searchParams.get("code") || ""
    );

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleJoinTrip = async (e) => {
        e.preventDefault();

        if (!inviteCode.trim()) {
            setError("Please enter an invitation code.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const response = await api.post("/trips/join", {
                inviteCode: inviteCode.trim().toUpperCase(),
            });

            setSuccess(
                response.data.message ||
                "Successfully joined the trip!"
            );

            setTimeout(() => {
                navigate("/my-trips", { replace: true });
            }, 1000);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to join trip. Please check your invitation code."
            );
        } finally {
            setLoading(false);
        }
    };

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

                        <p className="mb-2 text-sm font-medium tracking-wider text-blue-400">
                            TRAVEL TOGETHER
                        </p>

                        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                            Join a Trip
                        </h1>

                        <p className="mt-2 text-sm text-gray-400 md:text-base">
                            Connect with your friends and become part of their next adventure.
                        </p>

                    </div>

                    {/* Main Layout */}
                    <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[1fr_0.85fr]">

                        {/* Join Form */}
                        <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-6 md:p-8">

                            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                <Users size={27} />
                            </div>

                            <h2 className="text-xl font-semibold">
                                Enter Invitation Code
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-400">
                                Enter the unique invitation code shared by your friend to join their trip.
                            </p>

                            <form
                                onSubmit={handleJoinTrip}
                                className="mt-8"
                            >

                                <label className="mb-2 block text-sm font-medium text-gray-300">
                                    Invitation Code
                                </label>

                                <div className="relative">
                                    <Ticket
                                        size={19}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
                                    />

                                    <input
                                        type="text"
                                        value={inviteCode}
                                        onChange={(e) => {
                                            setInviteCode(
                                                e.target.value.toUpperCase()
                                            );
                                            setError("");
                                            setSuccess("");
                                        }}
                                        placeholder="ENTER INVITATION CODE"
                                        maxLength={30}
                                        autoComplete="off"
                                        className="w-full rounded-xl border border-white/10 bg-[#080e18] py-4 pl-12 pr-4 text-sm font-semibold uppercase tracking-[0.2em] text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                                    />
                                </div>

                                {/* Error */}
                                {error && (
                                    <div className="mt-4 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
                                        {error}
                                    </div>
                                )}

                                {/* Success */}
                                {success && (
                                    <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-sm text-blue-400">
                                        {success}
                                    </div>
                                )}

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2
                                                size={19}
                                                className="animate-spin"
                                            />
                                            Joining Trip...
                                        </>
                                    ) : (
                                        <>
                                            Join Trip
                                            <ArrowRight size={19} />
                                        </>
                                    )}
                                </button>

                            </form>

                            {/* Information */}
                            <div className="mt-7 flex items-start gap-3 border-t border-white/10 pt-5">
                                <ShieldCheck
                                    size={20}
                                    className="mt-0.5 shrink-0 text-blue-400"
                                />

                                <p className="text-xs leading-6 text-gray-500">
                                    Make sure you are logged in before joining.
                                    Once you successfully join, the trip will appear in your My Trips section.
                                </p>
                            </div>

                        </div>

                        {/* Right Side */}
                        <div className="space-y-5">

                            {/* Image */}
                            <div className="group relative h-72 overflow-hidden rounded-2xl border border-white/10">
                                <img
                                    src="https://images.unsplash.com/photo-1527529482837-4698179dc6ce?w=1200"
                                    alt="Friends enjoying a trip together"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                                <div className="absolute bottom-6 left-6 right-6">
                                    <p className="mb-2 text-xs font-medium tracking-wider text-blue-300">
                                        BETTER TOGETHER
                                    </p>

                                    <h2 className="text-2xl font-bold">
                                        Adventures are better with friends.
                                    </h2>

                                    <p className="mt-2 text-sm text-gray-300">
                                        Join your group and start planning your next journey.
                                    </p>
                                </div>
                            </div>

                            {/* How it works */}
                            <div className="rounded-2xl border border-white/10 bg-[#111c2a] p-6">

                                <h3 className="mb-5 text-lg font-semibold">
                                    How to join a trip
                                </h3>

                                <div className="space-y-5">

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-400">
                                            01
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                Get an invitation
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                                Ask your friend to share their trip invitation code.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-400">
                                            02
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                Enter the code
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                                Enter the invitation code in the form.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-400">
                                            03
                                        </div>

                                        <div>
                                            <p className="text-sm font-medium">
                                                Start planning
                                            </p>
                                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                                Find your joined trip in the My Trips section.
                                            </p>
                                        </div>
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

export default JoinTrip;
