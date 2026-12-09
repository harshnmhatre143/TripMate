
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plane, Mail, Lock, ArrowRight } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/useAuth";

function Login() {
    const navigate = useNavigate();
    const { refreshUser } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
  e.preventDefault();

  setError("");
  setLoading(true);

  try {
    // Send login request
    await api.post("/auth/login", formData);

    // Update shared authentication state
    const loggedInUser = await refreshUser();

    if (!loggedInUser) {
      throw new Error("Login succeeded, but authentication could not be verified.");
    }

    // Navigate only after authentication state is updated
    navigate("/dashboard", { replace: true });

  } catch (error) {
    setError(
      error.response?.data?.message ||
      error.message ||
      "Invalid email or password."
    );
  } finally {
    setLoading(false);
  }
};

    return (
        <div
            className="min-h-screen flex items-center justify-center px-4 py-8 bg-cover bg-center bg-no-repeat relative"
            style={{
                backgroundImage: "url('/images/travel-banner.png')",
            }}
        >
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-[#080d18]/60" />

            {/* Login container */}
            <div className="relative z-10 w-full max-w-md">

                <div className="bg-[#101827]/90 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8 sm:p-10">

                    {/* Logo */}
                    <Link
                        to="/"
                        className="flex items-center justify-center gap-3 mb-8"
                    >
                        <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center">
                            <Plane size={23} className="text-white" />
                        </div>

                        <span className="text-2xl font-semibold text-white">
                            TripMate
                        </span>
                    </Link>

                    {/* Heading */}
                    <div className="text-center mb-8">
                        <p className="text-blue-400 text-xs font-semibold tracking-widest mb-3">
                            WELCOME BACK
                        </p>

                        <h1 className="text-2xl font-semibold text-white">
                            Sign in to TripMate
                        </h1>

                        <p className="text-gray-400 text-sm mt-2">
                            Plan, explore and travel together.
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                            {error}
                        </div>
                    )}

                    {/* Login form */}
                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Email address
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080d18]/80 px-4 focus-within:border-blue-500 transition">
                                <Mail size={18} className="text-gray-500" />

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-500"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm text-gray-300 mb-2">
                                Password
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080d18]/80 px-4 focus-within:border-blue-500 transition">
                                <Lock size={18} className="text-gray-500" />

                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-gray-500"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-60 py-3.5 text-white font-medium transition"
                        >
                            {loading ? "Signing in..." : "Sign in"}

                            {!loading && <ArrowRight size={18} />}
                        </button>

                    </form>

                    {/* Register link */}
                    <p className="text-center text-sm text-gray-400 mt-7">
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="text-blue-400 hover:text-blue-300 font-medium"
                        >
                            Create account
                        </Link>
                    </p>

                </div>

                <p className="text-center text-xs text-white/70 mt-6">
                    © 2026 TripMate. Plan better, travel together.
                </p>

            </div>
        </div>
    );
}

export default Login;

