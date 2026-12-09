
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, UserPlus } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/useAuth";

function Register() {
  const navigate = useNavigate();
  const { refreshUser } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Update form fields
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 
// Register a new user
const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
        // Register the new user
        await api.post("/auth/register", formData);

        // Update shared authentication state
        const loggedInUser = await refreshUser();

        if (!loggedInUser) {
            throw new Error("Authentication verification failed.");
        }

        // Redirect directly to dashboard
        navigate("/dashboard", { replace: true });

    } catch (error) {
        setError(
            error.response?.data?.message ||
            error.message ||
            "Registration failed."
        );
    } finally {
        setLoading(false);
    }
};

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-8 bg-cover bg-center relative"
      style={{
        backgroundImage: "url('/images/travel-banner.png')",
      }}
    >
      {/* Dark background overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Registration Card */}
      <div className="relative z-10 w-full max-w-md bg-[#101827]/95 border border-white/10 rounded-2xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-7">
          <div className="bg-blue-600 p-2 rounded-lg">
            <UserPlus size={22} className="text-white" />
          </div>
          <span className="text-2xl font-bold text-white">
            TripMate
          </span>
        </div>

        {/* Heading */}
        <div className="text-center mb-7">
          <h1 className="text-3xl font-bold text-white">
            Create your account
          </h1>
          <p className="text-gray-400 mt-2 text-sm">
            Start planning your next adventure together.
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-lg p-3 mb-5">
            {error}
          </div>
        )}

        {/* Registration Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Full Name
            </label>
            <div className="flex items-center gap-3 bg-[#1c293b] border border-white/10 rounded-lg px-4">
              <User size={18} className="text-gray-400" />
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Email Address
            </label>
            <div className="flex items-center gap-3 bg-[#1c293b] border border-white/10 rounded-lg px-4">
              <Mail size={18} className="text-gray-400" />
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Password
            </label>
            <div className="flex items-center gap-3 bg-[#1c293b] border border-white/10 rounded-lg px-4">
              <Lock size={18} className="text-gray-400" />
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
                autoComplete="new-password"
                className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm text-gray-300 mb-2">
              Confirm Password
            </label>
            <div className="flex items-center gap-3 bg-[#1c293b] border border-white/10 rounded-lg px-4">
              <Lock size={18} className="text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                autoComplete="new-password"
                className="w-full bg-transparent py-3 text-white outline-none placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition duration-200"
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-400 text-sm mt-7">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-400 hover:text-blue-300 font-semibold"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

