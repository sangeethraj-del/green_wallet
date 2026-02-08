"use client";

import { useState } from "react";
import DynamicQR from "@/components/DynamicQR";
import { ShoppingBag, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShopPage() {
    const [activeSession, setActiveSession] = useState<string | null>(null);
    const [verificationCode, setVerificationCode] = useState("");
    const [status, setStatus] = useState<"idle" | "waiting" | "success" | "error">("idle");

    const startVerification = () => {
        setActiveSession(Date.now().toString());
        setStatus("waiting");
        setVerificationCode("");
        // Hint for demo: The user app will generate the last 4 digits of this timestamp
    };

    const handleVerify = () => {
        const correctCode = activeSession ? activeSession.slice(-4) : "";
        if (verificationCode === correctCode) {
            setStatus("success");
            setTimeout(() => {
                setActiveSession(null);
                setStatus("idle");
                setVerificationCode("");
            }, 3000);
        } else {
            setStatus("error");
        }
    };

    return (
        <div className="min-h-screen bg-orange-50 p-6 flex flex-col items-center">
            <header className="w-full max-w-md mb-8 flex items-center justify-between">
                <div className="flex items-center gap-2 text-orange-800">
                    <ShoppingBag className="w-8 h-8" />
                    <h1 className="text-2xl font-bold">Shop Console</h1>
                </div>
            </header>

            <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 space-y-8">
                {!activeSession ? (
                    <div className="text-center space-y-6">
                        <div className="bg-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
                            <ShoppingBag size={40} className="text-orange-600" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800">New Purchase</h2>
                        <p className="text-gray-500">
                            Verify that a customer is using a cloth bag to award Green Points.
                        </p>
                        <button
                            onClick={startVerification}
                            className="w-full bg-orange-600 hover:bg-orange-700 text-white py-4 rounded-xl font-bold text-lg shadow-lg transition-transform active:scale-95"
                        >
                            Verify Cloth Bag
                        </button>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="text-center">
                            <h3 className="font-bold text-gray-800 text-lg mb-2">Scan to Verify</h3>
                            <p className="text-sm text-gray-400 mb-4">Ask customer to scan this QR</p>
                            <div className="flex justify-center">
                                <DynamicQR
                                    dataPrefix={`shop:${activeSession}`}
                                    refreshInterval={10000}
                                    size={200}
                                />
                            </div>
                            <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono text-gray-500 break-all cursor-pointer hover:bg-gray-100" title="Click to copy for demo">
                                shop:{activeSession}
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 border-t border-gray-100">
                            <label className="block text-sm font-medium text-gray-700">
                                Enter Customer Code
                            </label>
                            <input
                                type="text"
                                placeholder="e.g. 1234"
                                className="w-full text-center text-3xl font-mono tracking-widest border-2 border-gray-200 rounded-xl p-3 focus:border-orange-500 focus:outline-none transition-colors"
                                maxLength={4}
                                value={verificationCode}
                                onChange={(e) => setVerificationCode(e.target.value)}
                            />

                            <button
                                onClick={handleVerify}
                                disabled={verificationCode.length !== 4}
                                className="w-full bg-gray-900 disabled:bg-gray-300 hover:bg-black text-white py-3 rounded-xl font-bold transition-all"
                            >
                                Confirm Code
                            </button>

                            {status === "error" && (
                                <p className="text-red-500 text-center font-medium animate-pulse">
                                    Invalid Code. Try again.
                                </p>
                            )}
                        </div>

                        <button
                            onClick={() => setActiveSession(null)}
                            className="w-full text-gray-400 text-sm hover:text-gray-600"
                        >
                            Cancel Transaction
                        </button>
                    </div>
                )}

                <AnimatePresence>
                    {status === "success" && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-white/90 backdrop-blur-sm rounded-3xl flex flex-col items-center justify-center z-10"
                        >
                            <CheckCircle size={80} className="text-green-500 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-800">Verified!</h2>
                            <p className="text-gray-500">Points awarded to customer.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
