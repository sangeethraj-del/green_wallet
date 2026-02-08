"use client";

import { ArrowLeft, Clock, ShoppingBag, Truck, Trees } from "lucide-react";
import Link from "next/link";

// Mock Data - Extended
const historyData = [
    { id: 1, title: "Cloth Bag Bonus", points: 20, date: "Today, 10:23 AM", type: "shop", store: "Fresh Mart" },
    { id: 2, title: "Bus Route 57", points: 50, date: "Yesterday, 6:45 PM", type: "transport", route: "Central - North" },
    { id: 3, title: "Beach Cleanup NSS", points: 100, date: "Feb 5, 2026", type: "nss", event: "Marina Beach" },
    { id: 4, title: "Metro Ride", points: 30, date: "Feb 3, 2026", type: "transport", route: "Blue Line" },
    { id: 5, title: "Organic Purchase", points: 15, date: "Feb 1, 2026", type: "shop", store: "Green Grocer" },
    { id: 6, title: "Tree Plantation", points: 150, date: "Jan 28, 2026", type: "nss", event: "City Park" },
];

export default function HistoryPage() {
    return (
        <div className="min-h-screen bg-gray-50 pb-10">
            {/* Header */}
            <header className="bg-white p-6 shadow-sm sticky top-0 z-10">
                <div className="flex items-center gap-4 max-w-lg mx-auto">
                    <Link href="/user" className="text-gray-500 hover:text-gray-800 transition-colors">
                        <ArrowLeft size={24} />
                    </Link>
                    <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <Clock className="w-6 h-6 text-orange-500" />
                        Transaction History
                    </h1>
                </div>
            </header>

            <main className="max-w-lg mx-auto p-6 space-y-6">
                <div className="space-y-4">
                    {historyData.map((item) => (
                        <div key={item.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${item.type === 'transport' ? 'bg-blue-100 text-blue-600' :
                                        item.type === 'shop' ? 'bg-orange-100 text-orange-600' :
                                            'bg-teal-100 text-teal-600'
                                    }`}>
                                    {item.type === 'transport' ? <Truck size={20} /> :
                                        item.type === 'shop' ? <ShoppingBag size={20} /> : <Trees size={20} />}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-800">{item.title}</h3>
                                    <p className="text-xs text-gray-400">{item.date}</p>
                                    <p className="text-xs text-gray-500 mt-1">
                                        {item.type === 'transport' ? item.route :
                                            item.type === 'shop' ? item.store : item.event}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className="block text-green-600 font-bold text-lg">+{item.points}</span>
                                <span className="text-xs text-gray-400">GP</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center text-gray-400 text-sm py-4">
                    End of History
                </div>
            </main>
        </div>
    );
}
