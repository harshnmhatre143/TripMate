
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import Sidebar from "../components/Sidebar";
import { getDestinationImage } from "../utils/destinationImages";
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
        <div className="h-screen bg-[#080e18] text-white flex overflow-hidden">

            {/* LEFT SIDEBAR */}
            <Sidebar />

            {/* MAIN CONTENT */}
            <main className="flex-1 min-w-0 h-screen overflow-y-auto px-6 md:px-10 lg:px-12 py-8">

                {/* TOP HEADER */}
                <header className="flex justify-between items-center mb-14">

                    <div>
                        <p className="text-xl text-gray-500">
                            My Trips
                        </p>
                    </div>

                    <div className="flex items-center gap-3">

                        {authLoading ? null : user ? (
                            <button
                                onClick={() => navigate("/create-trip")}
                                className="bg-white text-[#080e18] px-5 py-3 rounded-md text-sm font-semibold hover:bg-gray-200 transition"
                            >
                                + Create Trip
                            </button>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="px-5 py-3 text-sm text-gray-300 hover:text-white transition"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-md text-sm font-semibold transition"
                                >
                                    Register
                                </Link>
                            </>
                        )}

                    </div>
                </header>

                {/* HERO SECTION */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-12">

                    {/* HERO TEXT */}
                    <div>

                        <p className="text-xs uppercase tracking-[3px] text-blue-400 mb-5">
                            Discover new destinations
                        </p>

                        <h2 className="text-4xl lg:text-5xl font-semibold leading-tight tracking-tight">
                            Explore places worth visiting.

                            <span className="block text-gray-400 mt-2">
                                Plan your next trip together.
                            </span>
                        </h2>

                        <p className="text-gray-500 text-base mt-6 max-w-xl leading-7">
                            Find your next destination, bring your friends together,
                            and create a trip everyone will remember.
                        </p>

                    </div>

                    {/* AUTOMATIC DESTINATION SLIDER */}
                    <div className="relative h-72 lg:h-80 rounded-xl overflow-hidden group">

                        {destinations.map((destination, index) => (
                            <img
                                key={destination.name}
                                src={getDestinationImage(destination.name)}
                                alt={destination.name}
                                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
                                    activeDestination === index
                                        ? "opacity-100"
                                        : "opacity-0"
                                }`}
                            />
                        ))}

                        {/* IMAGE OVERLAY */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                        {/* DESTINATION INFORMATION */}
                        <div className="absolute bottom-6 left-6 right-6">

                            <p className="text-xs tracking-[2px] text-blue-300 mb-2">
                                {destinations[activeDestination].category}
                            </p>

                            <h3 className="text-3xl font-semibold text-white">
                                {destinations[activeDestination].name},{" "}
                                {destinations[activeDestination].location}
                            </h3>

                            <p className="text-sm text-gray-300 mt-2">
                                Your next adventure starts here.
                            </p>

                            {/* SLIDER INDICATORS */}
                            <div className="flex gap-2 mt-5">

                                {destinations.map((destination, index) => (
                                    <button
                                        key={destination.name}
                                        onClick={() => setActiveDestination(index)}
                                        aria-label={`Show ${destination.name}`}
                                        className={`h-1.5 rounded-full transition-all ${
                                            activeDestination === index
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
                <section className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 bg-[#111c2a] border border-white/10 rounded-xl p-5 mb-14">

                    {/* DESTINATION INPUT */}
                    <div className="p-3 md:border-r border-white/10">

                        <label className="block text-base font-semibold mb-4">
                            Destination
                        </label>

                        <div className="flex items-center gap-3">

                            <MapPin
                                size={20}
                                className="text-blue-400 shrink-0"
                            />

                            <input
                                type="text"
                                placeholder="Where do you want to go?"
                                className="bg-transparent outline-none text-base w-full placeholder:text-gray-500"
                            />

                        </div>
                    </div>

                    {/* BUDGET INPUT */}
                    <div className="p-3">

                        <label className="block text-base font-semibold mb-4">
                            Group Budget
                        </label>

                        <div className="flex items-center gap-3">

                            <Wallet
                                size={20}
                                className="text-blue-400 shrink-0"
                            />

                            <input
                                type="number"
                                placeholder="Enter your budget (₹)"
                                className="bg-transparent outline-none text-base w-full placeholder:text-gray-500"
                            />

                        </div>
                    </div>

                    {/* EXPLORE BUTTON */}
                    <button
                        onClick={() =>
                            navigate(user ? "/create-trip" : "/register")
                        }
                        className="bg-white text-[#080e18] rounded-lg px-9 py-5 text-base font-semibold hover:bg-blue-100 transition flex items-center justify-center gap-3"
                    >
                        <Search size={20} />
                        Explore
                    </button>

                </section>

                {/* POPULAR DESTINATIONS */}
                <section className="mb-8">

                    <div className="flex justify-between items-end mb-7">

                        <div>
                            <h3 className="text-2xl font-semibold">
                                Popular destinations
                            </h3>

                            <p className="text-sm text-gray-500 mt-2">
                                Choose a destination for your next group trip
                            </p>
                        </div>

                    </div>

                    {/* DESTINATION CARDS */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

                        {destinations.map((destination) => (

                            <article
                                key={destination.name}
                                className="bg-[#111c2a] border border-white/10 rounded-xl overflow-hidden hover:border-blue-400/50 transition"
                            >

                                <img
                                    src={getDestinationImage(destination.name)}
                                    alt={`${destination.name} destination`}
                                    className="w-full h-52 object-cover"
                                />

                                <div className="p-5">

                                    <p className="text-xs text-blue-400 tracking-wider mb-2">
                                        {destination.category}
                                    </p>

                                    <h4 className="text-xl font-semibold">
                                        {destination.name}
                                    </h4>

                                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">

                                        <MapPin
                                            size={15}
                                            className="text-blue-400"
                                        />

                                        {destination.location}

                                    </div>

                                    <p className="text-sm text-gray-400 leading-6 mt-4">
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
                                        className="w-full mt-5 bg-[#1d3047] hover:bg-[#263e5b] text-sm font-medium px-5 py-3 rounded-md flex items-center justify-center gap-2 transition"
                                    >
                                        Plan a Trip
                                        <ArrowUpRight size={16} />
                                    </button>

                                </div>

                            </article>

                        ))}

                    </div>

                </section>

                {/* BOTTOM SPACING */}
                <div className="h-12" />

            </main>

        </div>
    );
}

export default Dashboard;

