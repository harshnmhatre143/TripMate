
import { useState } from "react";
import {
    Bot,
    Sparkles,
    Send,
    UserRound,
    MapPin,
    LoaderCircle,
    Plus,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import api from "../services/api";

const initialMessage = {
    role: "assistant",
    content:
        "Hello! I'm your TripMate AI travel assistant. Ask me about restaurants, attractions, activities or places to visit at your destination.",
};

function AIConcierge() {
    const [destination, setDestination] = useState("Goa");
    const [messages, setMessages] = useState([initialMessage]);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSendMessage = async (e) => {
        e.preventDefault();

        const userMessage = input.trim();

        if (!userMessage || loading) return;

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                content: userMessage,
            },
        ]);

        setInput("");
        setLoading(true);
        setError("");

        try {
            const history = messages
                .filter((msg) => msg.role === "user" || msg.role === "assistant")
                .slice(1)
                .map((msg) => ({
                    role: msg.role,
                    content: msg.content,
                }));

            const response = await api.post("/ai/chat", {
                message: userMessage,
                destination,
                history,
            });
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: response.data.response,
                    retrievedCount: response.data.retrievedCount,
                },
            ]);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to get a response. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleNewChat = () => {
        setMessages([initialMessage]);
        setInput("");
        setError("");
    };

    const handleDestinationChange = (e) => {
        setDestination(e.target.value);
        setMessages([initialMessage]);
        setInput("");
        setError("");
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#080e18] text-white">

            <Sidebar />

            <main className="flex min-w-0 flex-1 flex-col">

                {/* Header */}
                <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5 lg:px-10">

                    <div>
                        <div className="flex items-center gap-2">
                            <Sparkles size={20} className="text-blue-400" />
                            <h1 className="text-xl font-semibold">
                                TripMate AI 
                            </h1>
                        </div>

                        <p className="mt-1 text-sm text-gray-500">
                            Your personal travel planning assistant
                        </p>
                    </div>

                    <button
                        onClick={handleNewChat}
                        disabled={loading}
                        className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5 disabled:opacity-50"
                    >
                        <Plus size={16} />
                        New Chat
                    </button>

                </header>

                {/* Destination selection */}
                <div className="border-b border-white/10 px-6 py-4 lg:px-10">

                    <div className="flex flex-wrap items-center gap-4">

                        <div className="flex items-center gap-2 text-sm text-gray-400">
                            <MapPin size={17} className="text-blue-400" />
                            Select destination
                        </div>

                        <select
                            value={destination}
                            onChange={handleDestinationChange}
                            disabled={loading}
                            className="rounded-lg border border-white/10 bg-[#111c2a] px-4 py-2.5 text-sm text-white outline-none focus:border-blue-500 disabled:opacity-50"
                        >
                            <option value="Goa">Goa</option>
                            <option value="Manali">Manali</option>
                            <option value="Bali">Bali</option>
                            <option value="Switzerland">Switzerland</option>
                            <option value="Jaipur">Jaipur</option>
                        </select>

                    </div>

                </div>

                {/* Chat messages */}
                <div className="flex-1 overflow-y-auto px-5 py-8 lg:px-10">

                    <div className="mx-auto flex max-w-4xl flex-col gap-6">

                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex gap-3 ${message.role === "user"
                                        ? "justify-end"
                                        : "justify-start"
                                    }`}
                            >

                                {message.role === "assistant" && (
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1b2b40] text-blue-400">
                                        <Bot size={19} />
                                    </div>
                                )}

                                <div
                                    className={`max-w-[85%] rounded-2xl px-5 py-4 ${message.role === "user"
                                            ? "bg-blue-600 text-white"
                                            : "border border-white/10 bg-[#111c2a] text-gray-200"
                                        }`}
                                >

                                    <p className="mb-2 text-xs font-semibold opacity-70">
                                        {message.role === "user"
                                            ? "You"
                                            : "TripMate AI"}
                                    </p>

                                    <p className="whitespace-pre-wrap text-sm leading-7">
                                        {message.content}
                                    </p>

                                    {message.role === "assistant" &&
                                        message.retrievedCount !== undefined && (
                                            <p className="mt-3 border-t border-white/10 pt-2 text-xs text-gray-500">
                                                Based on {message.retrievedCount} matching venues
                                                in our destination data.
                                            </p>
                                        )}

                                </div>

                                {message.role === "user" && (
                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#26374d] text-gray-300">
                                        <UserRound size={18} />
                                    </div>
                                )}

                            </div>
                        ))}

                        {/* Loading indicator */}
                        {loading && (
                            <div className="flex items-start gap-3">

                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1b2b40] text-blue-400">
                                    <Bot size={19} />
                                </div>

                                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#111c2a] px-5 py-4">
                                    <LoaderCircle
                                        size={17}
                                        className="animate-spin text-blue-400"
                                    />
                                    <span className="text-sm text-gray-400">
                                        TripMate AI is thinking...
                                    </span>
                                </div>

                            </div>
                        )}

                        {error && (
                            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                                {error}
                            </div>
                        )}

                    </div>

                </div>

                {/* Message input */}
                <div className="border-t border-white/10 bg-[#0d1623] px-5 py-5 lg:px-10">

                    <form
                        onSubmit={handleSendMessage}
                        className="mx-auto flex max-w-4xl items-center gap-3 rounded-xl border border-white/10 bg-[#111c2a] p-2 focus-within:border-blue-500/50"
                    >

                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={`Ask anything about ${destination}...`}
                            disabled={loading}
                            className="min-w-0 flex-1 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-gray-500 disabled:opacity-50"
                        />

                        <button
                            type="submit"
                            disabled={!input.trim() || loading}
                            className="flex h-10 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <Send size={18} />
                        </button>

                    </form>

                    <p className="mt-3 text-center text-xs text-gray-600">
                        TripMate AI uses destination information available in its dataset.
                    </p>

                </div>

            </main>

        </div>
    );
}

export default AIConcierge;
