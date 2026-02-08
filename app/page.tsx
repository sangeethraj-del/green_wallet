"use client";

import Link from "next/link";
import { Bus, ShoppingBag, Leaf, User } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
    {
        id: "user",
        title: "Eco Member",
        description: "Earn rewards for your sustainable actions.",
        icon: User,
        href: "/user",
        color: "bg-green-100 text-green-700",
    },
    {
        id: "transport",
        title: "Public Transport",
        description: "Generate QR codes for passengers.",
        icon: Bus,
        href: "/transport",
        color: "bg-blue-100 text-blue-700",
    },
    {
        id: "shop",
        title: "Eco Shop",
        description: "Verify cloth bag usage for customers.",
        icon: ShoppingBag,
        href: "/shop",
        color: "bg-orange-100 text-orange-700",
    },
    {
        id: "nss",
        title: "NSS Admin",
        description: "Manage eco-events and verify participation.",
        icon: Leaf,
        href: "/nss",
        color: "bg-teal-100 text-teal-700",
    },
];

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-4xl w-full space-y-8">
                <div className="text-center space-y-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600"
                    >
                        Green Wallet
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
                    >
                        Empowering sustainable habits through verified rewards. Choose your role to get started.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {roles.map((role, index) => (
                        <motion.div
                            key={role.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * (index + 1) }}
                        >
                            <Link href={role.href} className="block group">
                                <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 h-full">
                                    <div className="flex items-center space-x-4">
                                        <div className={`p-4 rounded-xl ${role.color} transition-colors duration-300 group-hover:scale-110`}>
                                            <role.icon className="w-8 h-8" />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-bold text-gray-800 group-hover:text-green-700 transition-colors">
                                                {role.title}
                                            </h2>
                                            <p className="text-gray-500 text-sm mt-1">{role.description}</p>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
}
