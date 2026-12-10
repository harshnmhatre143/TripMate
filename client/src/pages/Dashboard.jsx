
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Sidebar from "../components/Sidebar";
import { getDestinationImage } from "../utils/destinationImages";
import Footer from "../components/Footer";
import {
    Search,
    MapPin,
    ArrowUpRight,
    Wallet,
} from "lucide-react";

// Available destinations
const destinations = [
    {
        name: "Goa",
        location: "India",
        category: "BEACH ESCAPE",
    },
    {
        name: "Manali",
        location: "India",
        category: "MOUNTAIN ADVENTURE",
    },
    {
        name: "Bali",
        location: "Indonesia",
        category: "TROPICAL GETAWAY",
    },
    {
        name: "Switzerland",
        location: "Europe",
        category: "SCENIC ESCAPE",
    },
    {
        name: "Jaipur",
        location: "India",
        category: "CULTURAL GETAWAY",
    },
];

function Dashboard() {
    const navigate = useNavigate();

    const { user, authLoading } = useAuth();

    const [activeDestination, setActiveDestination] = useState(0);

    // Automatically change destination image
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveDestination((current) =>
                (current + 1) % destinations.length
            );
        }, 4500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-[#080e18] text-white">

            {/* LEFT SIDEBAR */}
            <Sidebar />

            {/* MAIN CONTENT */}
            <main className="h-screen min-w-0 flex-1 overflow-y-auto px-4 pb-8 pt-20 sm:px-6 md:px-10 md:py-8 lg:px-12">

                {/* TOP HEADER */}
                <header className="mb-10 flex items-center justify-between gap-3 md:mb-14">

                    <div>
                        <p className="text-lg text-gray-500 md:text-xl">
                            My Trips
                        </p>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3">

                        {authLoading ? null : user ? (
                            <button
                                onClick={() => navigate("/create-trip")}
                                className="rounded-md bg-white px-3 py-2.5 text-xs font-semibold text-[#080e18] transition hover:bg-gray-200 sm:px-5 sm:py-3 sm:text-sm"
                            >
                                + Create Trip
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-2 py-2.5 text-xs text-gray-300 transition hover:text-white sm:px-5 sm:py-3 sm:text-sm"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="rounded-md bg-blue-600 px-3 py-2.5 text-xs font-semibold transition hover:bg-blue-500 sm:px-5 sm:py-3 sm:text-sm"
                                >
                                    Register
                                </Link>
                            </>
                        )}

                    </div>
                </header>

                {/* HERO SECTION */}
                <section className="mb-10 grid grid-cols-1 items-center gap-7 lg:mb-12 lg:grid-cols-2 lg:gap-10">

                    {/* HERO TEXT */}
                    <div>

                        <p className="mb-4 text-[10px] uppercase tracking-[2px] text-blue-400 sm:text-xs sm:tracking-[3px] md:mb-5">
                            Discover new destinations
                        </p>

                        <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                            Explore places worth visiting.

                            <span className="mt-2 block text-gray-400">
                                Plan your next trip together.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base">
                            Find your next destination, bring your friends together,
                            and create a trip everyone will remember.
                        </p>

                    </div>

                    {/* AUTOMATIC DESTINATION SLIDER */}
                    <div className="group relative h-60 overflow-hidden rounded-xl sm:h-72 lg:h-80">

                        {destinations.map((destination, index) => (
                            <img
                                key={destination.name}
                                src={getDestinationImage(destination.name)}
                                alt={destination.name}
                                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${activeDestination === index
                                        ? "opacity-100"
                                        : "opacity-0"
                                    }`}
                            />
                        ))}

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        {/* DESTINATION INFORMATION */}
                        <div className="absolute bottom-5 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">

                            <p className="mb-2 text-[10px] tracking-[2px] text-blue-300 sm:text-xs">
                                {destinations[activeDestination].category}
                            </p>

                            <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                                {destinations[activeDestination].name},{" "}
                                {destinations[activeDestination].location}
                            </h3>

                            <p className="mt-2 text-xs text-gray-300 sm:text-sm">
                                Your next adventure starts here.
                            </p>

                            {/* SLIDER INDICATORS */}
                            <div className="mt-4 flex gap-2 sm:mt-5">

                                {destinations.map((destination, index) => (
                                    <button
                                        key={destination.name}
                                        onClick={() => setActiveDestination(index)}
                                        aria-label={`Show ${destination.name}`}
                                        className={`h-1.5 rounded-full transition-all ${activeDestination === index
                                                ? "w-8 bg-white"
                                                : "w-3 bg-white/40"
                                            }`}
                                    />
                                ))}

                            </div>

                        </div>
                    </div>

                </section>

                {/* SEARCH SECTION */}
                <section className="mb-10 grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#111c2a] p-4 sm:gap-4 sm:p-5 md:mb-14 md:grid-cols-[1fr_1fr_auto]">

                    {/* DESTINATION INPUT */}
                    <div className="border-b border-white/10 p-3 pb-5 md:border-r md:border-b-0 md:pb-3">

                        <label className="mb-3 block text-sm font-semibold sm:text-base">
                            Destination
                        </label>

                        <div className="flex items-center gap-3">

                            <MapPin
                                size={20}
                                className="shrink-0 text-blue-400"
                            />

                            <input
                                type="text"
                                placeholder="Where do you want to go?"
                                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-500 sm:text-base"
                            />

                        </div>
                    </div>

                    {/* BUDGET INPUT */}
                    <div className="p-3">

                        <label className="mb-3 block text-sm font-semibold sm:text-base">
                            Group Budget
                        </label>

                        <div className="flex items-center gap-3">

                            <Wallet
                                size={20}
                                className="shrink-0 text-blue-400"
                            />

                            <input
                                type="number"
                                placeholder="Enter your budget (₹)"
                                className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-500 sm:text-base"
                            />

                        </div>
                    </div>

                    {/* EXPLORE BUTTON */}
                    <button
                        onClick={() =>
                            navigate(user ? "/create-trip" : "/register")
                        }
                        className="flex items-center justify-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-semibold text-[#080e18] transition hover:bg-blue-100 sm:py-5 sm:text-base md:px-9"
                    >
                        <Search size={20} />
                        Explore
                    </button>

                </section>

                {/* POPULAR DESTINATIONS */}
                <section className="mb-8">

                    <div className="mb-6 flex items-end justify-between sm:mb-7">

                        <div>
                            <h3 className="text-xl font-semibold sm:text-2xl">
                                Popular destinations
                            </h3>

                            <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                                Choose a destination for your next group trip
                            </p>
                        </div>

                    </div>

                    {/* DESTINATION CARDS */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

                        {destinations.map((destination) => (

                            <article
                                key={destination.name}
                                className="overflow-hidden rounded-xl border border-white/10 bg-[#111c2a] transition hover:border-blue-400/50"
                            >

                                <img
                                    src={getDestinationImage(destination.name)}
                                    alt={`${destination.name} destination`}
                                    className="h-48 w-full object-cover sm:h-52"
                                />

                                <div className="p-4 sm:p-5">

                                    <p className="mb-2 text-xs tracking-wider text-blue-400">
                                        {destination.category}
                                    </p>

                                    <h4 className="text-lg font-semibold sm:text-xl">
                                        {destination.name}
                                    </h4>

                                    <div className="mt-2 flex items-center gap-2 text-sm text-gray-400">

                                        <MapPin
                                            size={15}
                                            className="text-blue-400"
                                        />

                                        {destination.location}

                                    </div>

                                    <p className="mt-4 text-sm leading-6 text-gray-400">
                                        Discover {destination.name} and plan an unforgettable
                                        trip with your friends.
                                    </p>

                                    <button
                                        onClick={() =>
                                            navigate(
                                                user
                                                    ? `/create-trip?destination=${encodeURIComponent(destination.name)}`
                                                    : "/register"
                                            )
                                        }
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-md bg-[#1d3047] px-5 py-3 text-sm font-medium transition hover:bg-[#263e5b]"
                                    >
                                        Plan a Trip
                                        <ArrowUpRight size={16} />
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                </section>

                {/* FOOTER */}
                <Footer />

            </main>

        </div>
    );
}

export default Dashboard;
