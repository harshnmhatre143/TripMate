
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/useAuth";
import api from "../services/api";

import {
    LayoutDashboard,
    Plane,
    Compass,
    MessageCircle,
    Settings,
    LogIn,
    LogOut,
    UserPlus,
    PlusCircle,
    Users,
    Globe,
    Umbrella,
    Mountain,
    Tent,
    Trees,
    Building2,
    Menu,
    X,
} from "lucide-react";

function Sidebar() {
    const navigate = useNavigate();
    const { user, setUser, authLoading } = useAuth();

    const [logoutLoading, setLogoutLoading] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = async () => {
        try {
            setLogoutLoading(true);
            await api.post("/auth/logout");
            setUser(null);
            setMobileOpen(false);
            navigate("/login", { replace: true });
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to logout. Please try again.");
        } finally {
            setLogoutLoading(false);
        }
    };

    const closeMobileMenu = () => {
        setMobileOpen(false);
    };

    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
        { name: "My Trips", path: "/my-trips", icon: Plane },
        { name: "Create Trip", path: "/create-trip", icon: PlusCircle },
        { name: "Join Trip", path: "/join-trip", icon: Users },
    ];

    const categories = [
        { name: "All destinations", icon: Globe },
        { name: "Beaches", icon: Umbrella },
        { name: "Mountains", icon: Mountain },
        { name: "Adventure", icon: Tent },
        { name: "Nature", icon: Trees },
        { name: "City escapes", icon: Building2 },
    ];

    const navClass = ({ isActive }) =>
        `flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm transition ${
            isActive
                ? "bg-[#1b2b40] text-blue-400"
                : "text-gray-400 hover:bg-white/5 hover:text-white"
        }`;

    return (
        <>
            {/* Mobile menu button */}
            <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="fixed left-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0d1623] text-white shadow-lg md:hidden"
            >
                <Menu size={21} />
            </button>

            {/* Mobile backdrop */}
            {mobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={closeMobileMenu}
                    className="fixed inset-0 z-40 bg-black/60 md:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed inset-y-0 left-0 z-50
                    flex h-screen w-64 shrink-0 flex-col
                    overflow-y-auto border-r border-white/10
                    bg-[#0d1623] px-5 py-7
                    transition-transform duration-300
                    md:static md:z-auto md:translate-x-0
                    ${
                        mobileOpen
                            ? "translate-x-0"
                            : "-translate-x-full md:translate-x-0"
                    }
                `}
            >
                {/* Mobile close button */}
                <button
                    type="button"
                    onClick={closeMobileMenu}
                    aria-label="Close navigation menu"
                    className="absolute right-4 top-5 text-gray-400 hover:text-white md:hidden"
                >
                    <X size={21} />
                </button>

                <Link
                    to="/dashboard"
                    onClick={closeMobileMenu}
                    className="mb-12 text-xl font-semibold tracking-wide text-white"
                >
                    ✳ TripMate
                </Link>

                {/* Workspace */}
                <div>
                    <p className="mb-4 text-[11px] uppercase tracking-[2px] text-gray-500">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    onClick={closeMobileMenu}
                                    className={navClass}
                                >
                                    <Icon size={18} />
                                    {item.name}
                                </NavLink>
                            );
                        })}

                        <button
                            type="button"
                            disabled
                            title="Explore page coming soon"
                            className="flex w-full cursor-not-allowed items-center gap-3 rounded-md px-3 py-3 text-sm text-gray-500 opacity-60"
                        >
                            <Compass size={18} />
                            Explore
                        </button>

                        <NavLink
                            to="/ai-concierge"
                            onClick={closeMobileMenu}
                            className={navClass}
                        >
                            <MessageCircle size={18} />
                            Ask Ai
                        </NavLink>
                    </nav>
                </div>

                {/* Categories */}
                <div className="mt-10">
                    <p className="mb-5 text-[11px] uppercase tracking-[2px] text-gray-500">
                        Categories
                    </p>

                    <div className="space-y-1">
                        {categories.map((category) => {
                            const Icon = category.icon;

                            return (
                                <button
                                    key={category.name}
                                    type="button"
                                    disabled
                                    title="Destination categories will be available in Explore"
                                    className="flex w-full cursor-not-allowed items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm text-gray-500 opacity-60"
                                >
                                    <Icon size={17} />
                                    {category.name}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom section */}
                <div className="mt-auto pt-8">
                    <button
                        type="button"
                        disabled
                        className="flex cursor-not-allowed items-center gap-3 px-3 py-3 text-sm text-gray-500 opacity-60"
                    >
                        <Settings size={18} />
                        Settings
                    </button>

                    <div className="mt-4 border-t border-white/10 pt-5">
                        {authLoading ? (
                            <p className="px-3 text-xs text-gray-500">
                                Loading account...
                            </p>
                        ) : user ? (
                            <div className="flex items-center justify-between gap-2">
                                <div className="flex min-w-0 items-center gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#26374d] text-sm font-semibold">
                                        {user.name?.charAt(0).toUpperCase() || "U"}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-medium">
                                            {user.name || "User"}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Trip planner
                                        </p>
                                    </div>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    disabled={logoutLoading}
                                    title="Logout"
                                    className="text-gray-400 transition hover:text-red-400 disabled:opacity-50"
                                >
                                    {logoutLoading ? (
                                        <span className="text-xs">...</span>
                                    ) : (
                                        <LogOut size={18} />
                                    )}
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <Link
                                    to="/login"
                                    onClick={closeMobileMenu}
                                    className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-gray-300 transition hover:bg-white/5"
                                >
                                    <LogIn size={18} />
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    onClick={closeMobileMenu}
                                    className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-blue-400 transition hover:bg-white/5"
                                >
                                    <UserPlus size={18} />
                                    Create account
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;
