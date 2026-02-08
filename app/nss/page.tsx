"use client";

import { useState } from "react";
import DynamicQR from "@/components/DynamicQR";
import { Leaf, Calendar, Users, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function NSSPage() {
    const [eventName, setEventName] = useState("");
    const [isEventActive, setIsEventActive] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-emerald-50 to-teal-100 p-6 flex flex-col items-center">
            <header className="w-full max-w-md mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-teal-800">
                    <Leaf className="w-8 h-8" />
                    <h1 className="text-2xl font-bold">NSS Admin</h1>
                </div>
            </header>

            <div className="w-full max-w-md bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 space-y-6">
                {!isEventActive ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-6"
                    >
                        <div className="bg-gradient-to-br from-teal-100 to-emerald-200 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                            <Plus size={40} className="text-teal-700" />
                        </div>

                        <h2 className="text-2xl font-bold text-center text-gray-800">Create New Event</h2>

                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500 ml-1">Event Name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Beach Cleanup Drive"
                                    className="w-full border-2 border-gray-200 rounded-xl p-3 text-gray-900 focus:border-teal-500 focus:outline-none transition-colors bg-white/50 focus:bg-white"
                                    value={eventName}
                                    onChange={(e) => setEventName(e.target.value)}
                                />
                            </div>

                            <button
                                onClick={() => setIsEventActive(true)}
                                disabled={!eventName}
                                className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-transform active:scale-95"
                            >
                                Generate Event QR
                            </button>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center space-y-6"
                    >
                        <div className="space-y-2">
                            <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Active Event</h2>
                            <p className="text-2xl font-bold text-teal-900">{eventName}</p>
                        </div>

                        <div className="bg-white p-4 rounded-2xl border-2 border-teal-100 inline-block shadow-sm">
                            <DynamicQR
                                dataPrefix={`nss:${eventName}:${Date.now()}`}
                                refreshInterval={15000} // Longer validity for events
                                size={240}
                            />
                        </div>
                        <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono text-gray-500 break-all cursor-pointer hover:bg-gray-100 mx-auto max-w-xs" title="Click to copy for demo">
                            nss:{eventName}:{Date.now()}
                        </div>

                        <p className="text-sm text-gray-500 max-w-xs mx-auto">
                            Volunteers can scan this code to mark their attendance and receive points.
                        </p>

                        <button
                            onClick={() => {
                                setIsEventActive(false);
                                setEventName("");
                            }}
                            className="text-red-500 font-bold hover:bg-red-50 px-6 py-2 rounded-lg transition-colors"
                        >
                            End Event
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Recent Events List (Mock) */}
            <div className="w-full max-w-md mt-8 space-y-4">
                <h3 className="font-bold text-gray-700 ml-4">Recent Events</h3>
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 shadow-sm space-y-4">
                    <div className="flex items-center justify-between border-b pb-3 border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="bg-teal-50 p-2 rounded-lg text-teal-600">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800">Campus Cleanliness</p>
                                <p className="text-xs text-gray-400">Feb 2, 2026</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                            <Users size={14} />
                            <span>42</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="bg-teal-50 p-2 rounded-lg text-teal-600">
                                <Calendar size={20} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800">Tree Plantation</p>
                                <p className="text-xs text-gray-400">Jan 28, 2026</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500 text-sm">
                            <Users size={14} />
                            <span>18</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
