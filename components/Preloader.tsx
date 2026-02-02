"use client";

import { motion } from "framer-motion";

export default function Preloader() {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#121212]"
        >
            <div className="loader" />
            {/* Optional: Show percentage below loader if desired, otherwise just spinner */}
            {/* <p className="mt-4 text-white font-mono">{Math.round(progress)}%</p> */}
        </motion.div>
    );
}
