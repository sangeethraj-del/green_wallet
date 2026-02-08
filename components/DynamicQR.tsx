"use client";

import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCw } from "lucide-react";

interface DynamicQRProps {
    dataPrefix: string;
    refreshInterval?: number; // in milliseconds
    size?: number;
}

export default function DynamicQR({
    dataPrefix,
    refreshInterval = 5000,
    size = 256
}: DynamicQRProps) {
    const [qrData, setQrData] = useState<string>("");
    const [timeLeft, setTimeLeft] = useState(refreshInterval / 1000);

    useEffect(() => {
        const generateQR = () => {
            const timestamp = Date.now();
            // In a real app, this would be a signed token from the backend
            const data = JSON.stringify({
                prefix: dataPrefix,
                ts: timestamp,
                valid: timestamp + refreshInterval
            });
            setQrData(data);
            setTimeLeft(refreshInterval / 1000);
        };

        generateQR();

        const intervalId = setInterval(generateQR, refreshInterval);
        const timerId = setInterval(() => {
            setTimeLeft((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => {
            clearInterval(intervalId);
            clearInterval(timerId);
        };
    }, [dataPrefix, refreshInterval]);

    return (
        <div className="flex flex-col items-center space-y-4">
            <div className="relative p-6 bg-white rounded-2xl shadow-lg border border-gray-100">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={qrData}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <QRCodeSVG value={qrData} size={size} level="M" />
                    </motion.div>
                </AnimatePresence>

                <div className="absolute -top-3 -right-3 z-10 bg-green-500 text-white rounded-full p-2 shadow-md">
                    <RefreshCw className="w-4 h-4 animate-spin-slow" />
                </div>
            </div>

            <div className="flex items-center space-x-2 text-sm text-gray-500 font-medium">
                <span>Refreshes in</span>
                <span className="bg-gray-100 px-2 py-0.5 rounded text-gray-900 font-bold">{timeLeft}s</span>
            </div>
        </div>
    );
}
