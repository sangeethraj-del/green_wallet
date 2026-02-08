"use client";

import { useState } from "react";
import DynamicQR from "@/components/DynamicQR";
import { Bus, MapPin, Search } from "lucide-react";
import { motion } from "framer-motion";

const routes = [
    { id: "57", name: "Route 57: Downtown Express" },
    { id: "102", name: "Route 102: Cross-City Loop" },
    { id: "A1", name: "Route A1: Airport Shuttle" },
];

export default function TransportPage() {
    const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
    const [isLive, setIsLive] = useState(false);

    return (
        <div className="min-h-screen bg-blue-50 p-6 flex flex-col items-center">
            <header className="w-full max-w-md mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-800">
                    <Bus className="w-8 h-8" />
                    <h1 className="text-2xl font-bold">Driver Console</h1>
                </div>
                {isLive && (
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">LIVE</span>
                )}
            </header>

            {!isLive ? (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 space-y-6"
                >
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-500 ml-1">Select Active Route</label>
                        <div className="grid gap-3">
                            {routes.map((route) => (
                                <button
                                    key={route.id}
                                    onClick={() => setSelectedRoute(route.id)}
                                    className={`flex items-center p-4 rounded-xl border transition-all ${selectedRoute === route.id
                                            ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md ring-1 ring-blue-500"
                                            : "border-gray-200 hover:border-blue-300 hover:bg-gray-50 text-gray-700"
                                        }`}
                                >
                                    <MapPin className={`w-5 h-5 mr-3 ${selectedRoute === route.id ? "text-blue-500" : "text-gray-400"}`} />
                                    <span className="font-semibold">{route.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={() => setIsLive(true)}
                        disabled={!selectedRoute}
                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all transform active:scale-95"
                    >
                        Start Journey
                    </button>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md flex flex-col items-center space-y-8"
                >
                    <div className="bg-white p-8 rounded-3xl shadow-2xl w-full text-center space-y-6 border-t-8 border-blue-500">
                        <div>
                            <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Current Session</h2>
                            <p className="text-2xl font-bold text-gray-800 mt-1">
                                {routes.find(r => r.id === selectedRoute)?.name}
                            </p>
                        </div>

                        <div className="py-4">
                            <DynamicQR
                                dataPrefix={`transport:${selectedRoute}`}
                                refreshInterval={3000} // Fast refresh for demo
                                size={220}
                            />
                        </div>

                        <p className="text-sm text-gray-400 max-w-xs mx-auto">
                            Please ask passengers to scan this code to verify their trip.
                        </p>
                    </div>

                    <button
                        onClick={() => setIsLive(false)}
                        className="text-red-500 font-bold hover:bg-red-50 px-6 py-2 rounded-lg transition-colors"
                    >
                        End Journey
                    </button>
                </motion.div>
            )}
        </div>
    );
}
