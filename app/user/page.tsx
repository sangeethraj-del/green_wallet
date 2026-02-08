"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { QrCode, Wallet, History, X, Check, Camera, ArrowLeft } from "lucide-react";

// Mock Data
const initialTransactions = [
    { id: 1, title: "Cloth Bag Bonus", points: 20, date: "Today, 10:23 AM", type: "shop" },
    { id: 2, title: "Bus Route 57", points: 50, date: "Yesterday, 6:45 PM", type: "transport" },
    { id: 3, title: "Beach Cleanup NSS", points: 100, date: "Feb 5, 2026", type: "nss" },
];

export default function UserPage() {
    const [balance, setBalance] = useState(1250);
    const [transactions, setTransactions] = useState(initialTransactions);
    const [isScanning, setIsScanning] = useState(false);
    const [scanStatus, setScanStatus] = useState<"idle" | "scanning" | "success">("idle");
    const [lastReward, setLastReward] = useState<{ title: string; points: number; type: string; code?: string } | null>(null);
    const [showRedeemPopup, setShowRedeemPopup] = useState(false);
    const [showTransferSuccess, setShowTransferSuccess] = useState(false);

    const handleScan = () => {
        setIsScanning(true);
        setScanStatus("idle");
    };

    const handleRedeem = () => {
        setShowRedeemPopup(true);
    };

    const handleTransfer = () => {
        setShowTransferSuccess(true);
        setTimeout(() => setShowTransferSuccess(false), 3000);
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Header */}
            <header className="bg-white p-6 shadow-sm sticky top-0 z-10">
                <div className="flex justify-between items-center max-w-lg mx-auto">
                    <div className="flex items-center gap-3">
                        <a href="/" className="text-gray-400 hover:text-green-600 transition-colors">
                            <ArrowLeft size={24} />
                        </a>
                        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                            <Wallet className="w-6 h-6 text-green-600" />
                            Green Wallet
                        </h1>
                    </div>
                    <div className="bg-green-100 text-green-800 font-bold px-3 py-1 rounded-full text-sm">
                        {balance} GP
                    </div>
                </div>
            </header>

            <main className="max-w-lg mx-auto p-6 space-y-6">

                {/* Balance Card */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-green-600 to-teal-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Wallet size={120} />
                    </div>
                    <p className="text-green-100 font-medium mb-1">Total Green Points</p>
                    <h2 className="text-5xl font-bold tracking-tight">{balance}</h2>
                    <div className="mt-6 flex gap-3">
                        <button
                            onClick={handleRedeem}
                            className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm py-2 rounded-xl text-sm font-semibold transition-all"
                        >
                            Redeem
                        </button>
                        <button
                            onClick={handleTransfer}
                            className="flex-1 bg-white text-green-700 hover:bg-green-50 py-2 rounded-xl text-sm font-bold shadow-md transition-all"
                        >
                            Transfer
                        </button>
                    </div>
                </motion.div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={handleScan}
                        className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 flex flex-col items-center gap-3 transition-all active:scale-95"
                    >
                        <div className="bg-blue-100 p-4 rounded-full text-blue-600">
                            <QrCode size={32} />
                        </div>
                        <span className="font-semibold text-gray-700">Scan QR</span>
                    </button>
                    <a href="/user/history" className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 flex flex-col items-center gap-3 transition-all active:scale-95">
                        <div className="bg-orange-100 p-4 rounded-full text-orange-600">
                            <History size={32} />
                        </div>
                        <span className="font-semibold text-gray-700">History</span>
                    </a>
                </div>

                {/* Transactions */}
                <div className="space-y-4">
                    <h3 className="font-bold text-gray-800 text-lg">Recent Transactions</h3>
                    <div className="space-y-3">
                        {transactions.map((tx, i) => (
                            <motion.div
                                key={tx.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-4 rounded-xl shadow-sm border border-gray-50 flex justify-between items-center"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${tx.type === 'transport' ? 'bg-blue-100 text-blue-600' :
                                        tx.type === 'shop' ? 'bg-orange-100 text-orange-600' :
                                            'bg-teal-100 text-teal-600'
                                        }`}>
                                        {tx.type === 'transport' ? <QrCode size={18} /> :
                                            tx.type === 'shop' ? <History size={18} /> : <Check size={18} />}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800">{tx.title}</p>
                                        <p className="text-xs text-gray-400">{tx.date}</p>
                                    </div>
                                </div>
                                <span className="text-green-600 font-bold">+{tx.points}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </main>

            {/* Redeem Coupon Popup */}
            <AnimatePresence>
                {showRedeemPopup && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
                        onClick={() => setShowRedeemPopup(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                            className="bg-white w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl relative"
                        >
                            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-6 text-white text-center">
                                <h3 className="text-2xl font-bold">Green Reward</h3>
                                <p className="opacity-90">Eco-friendly Discount</p>
                            </div>
                            <div className="p-8 space-y-6">
                                <div className="border-2 border-dashed border-green-300 bg-green-50 rounded-xl p-6 text-center space-y-2">
                                    <p className="text-gray-500 text-sm font-medium uppercase tracking-wider">Coupon Code</p>
                                    <p className="text-3xl font-mono font-bold text-green-700 tracking-widest">ECO-2026</p>
                                    <p className="text-xs text-green-600">Valid for 24 hours</p>
                                </div>
                                <div className="text-center">
                                    <p className="text-gray-600">Show this code at partner stores to get <span className="font-bold text-green-600">10% OFF</span> on sustainable products.</p>
                                </div>
                                <button
                                    onClick={() => setShowRedeemPopup(false)}
                                    className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition-colors"
                                >
                                    Done
                                </button>
                            </div>
                            {/* Decorative circles for ticket look */}
                            <div className="absolute top-[88px] -left-3 w-6 h-6 bg-gray-500 rounded-full" /> {/* Adjusted color to match backdrop if needed, but simplistic approach */}
                            <div className="absolute top-[88px] -right-3 w-6 h-6 bg-gray-500 rounded-full" />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Transfer Success Toast */}
            <AnimatePresence>
                {showTransferSuccess && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50 }}
                        className="fixed bottom-10 left-0 right-0 mx-auto w-max z-50 pointer-events-none"
                    >
                        <div className="bg-gray-900 text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-3">
                            <div className="bg-green-500 rounded-full p-1">
                                <Check size={16} strokeWidth={3} />
                            </div>
                            <span className="font-medium">Transfer Successful!</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Scanner Overlay - Camera Style */}
            <AnimatePresence>
                {isScanning && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center"
                    >
                        {/* Camera Viewfinder UI */}
                        {scanStatus === "idle" || scanStatus === "scanning" ? (
                            <>
                                <div className="absolute top-0 w-full p-6 flex justify-between items-center z-10">
                                    <div className="text-white/80 bg-black/40 px-3 py-1 rounded-full text-xs font-mono">
                                        SCANNING...
                                    </div>
                                    <button
                                        onClick={() => {
                                            setIsScanning(false);
                                            setScanStatus("idle");
                                            setLastReward(null);
                                        }}
                                        className="text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                                    >
                                        <X size={32} />
                                    </button>
                                </div>

                                {/* Viewfinder Center */}
                                <div className="relative w-72 h-72 border-2 border-white/30 rounded-3xl overflow-hidden">
                                    <div className="absolute inset-0 border-2 border-white/50 rounded-3xl" />
                                    {/* Corner Markers */}
                                    <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-500 rounded-tl-xl" />
                                    <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-green-500 rounded-tr-xl" />
                                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-green-500 rounded-bl-xl" />
                                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-500 rounded-br-xl" />

                                    {/* Scanning Animation */}
                                    <motion.div
                                        animate={{ top: ['0%', '100%', '0%'] }}
                                        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                        className="absolute left-0 right-0 h-0.5 bg-green-500/80 shadow-[0_0_15px_rgba(34,197,94,0.8)]"
                                    />

                                    <p className="absolute bottom-4 left-0 right-0 text-center text-white/50 text-xs font-medium">
                                        Align QR code within frame
                                    </p>
                                </div>

                                {/* Controls / Simulation Input */}
                                <div className="absolute bottom-10 w-full px-6 flex flex-col items-center gap-4">
                                    <p className="text-white/60 text-sm text-center max-w-xs">
                                        Point camera at a Green Wallet QR Code to earn points instantly.
                                    </p>

                                    {/* Fake Camera Shutter / Simulation Trigger */}
                                    {/* Hidden input for demo purposes, styled to be invisible but usable if needed, 
                                        or use a "Simulate Scan" button for the prototype */}
                                    <div className="flex flex-col items-center gap-2 w-full max-w-sm">
                                        <input
                                            autoFocus
                                            type="text"
                                            placeholder="Paste Code Here to Simulate (e.g. shop:1234)"
                                            className="bg-white/10 border border-white/20 text-white rounded-lg px-4 py-2 w-full text-center placeholder:text-white/30 focus:outline-none focus:border-green-500 transition-colors"
                                            onChange={(e) => {
                                                const val = e.target.value.trim();
                                                if (val.includes(":")) {
                                                    const [prefix, ...rest] = val.split(":");
                                                    const payload = rest.join(":");

                                                    if (prefix && payload) {
                                                        setScanStatus("success");
                                                        // Process logic
                                                        let result = { title: "Unknown Code", points: 0, type: "other" as any, code: "" };

                                                        if (prefix === "transport") {
                                                            result = { title: `Bus Route ${payload}`, points: 50, type: "transport", code: "" };
                                                        } else if (prefix === "shop") {
                                                            result = { title: "Cloth Bag Bonus", points: 20, type: "shop", code: payload.slice(-4) }; // Last 4 digits
                                                        } else if (prefix === "nss") {
                                                            const [eventName] = payload.split(":");
                                                            result = { title: `NSS: ${eventName}`, points: 100, type: "nss", code: "" };
                                                        }

                                                        setLastReward(result);

                                                        // Add reward
                                                        const newTx = {
                                                            id: Date.now(),
                                                            title: result.title,
                                                            points: result.points,
                                                            date: "Just now",
                                                            type: result.type
                                                        };
                                                        setTransactions(prev => [newTx, ...prev]);
                                                        setBalance(prev => prev + result.points);
                                                    }
                                                }
                                            }}
                                        />
                                    </div>
                                </div>
                            </>
                        ) : (
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="flex flex-col items-center text-green-500 space-y-6"
                            >
                                <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg shadow-green-900/50">
                                    <Check size={48} strokeWidth={3} />
                                </div>

                                <div className="text-center space-y-2">
                                    <h2 className="text-3xl font-bold text-white">Verified!</h2>
                                    <p className="text-green-400 text-xl font-medium">+{lastReward?.points} GP</p>
                                    <p className="text-gray-400">{lastReward?.title}</p>
                                </div>

                                {lastReward?.type === "shop" && (
                                    <div className="bg-white/10 p-4 rounded-xl border border-white/20 text-center w-full max-w-xs animate-pulse">
                                        <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Show to Shopkeeper</p>
                                        <p className="text-4xl font-mono font-bold text-white tracking-widest">{lastReward.code}</p>
                                    </div>
                                )}
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
