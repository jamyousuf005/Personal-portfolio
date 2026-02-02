"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export default function ResumeButton() {
    const { scrollY } = useScroll();
    const [isVisible, setIsVisible] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        // Show button after scrolling past roughly 700vh (close to end of canvas/start of projects)
        // Hero section is 800vh.
        if (latest > window.innerHeight * 7) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    });

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
                opacity: isVisible ? 1 : 0,
                scale: isVisible ? 1 : 0.8,
                y: isVisible ? 0 : 20
            }}
            className="fixed bottom-6 right-6 z-50 pointer-events-auto"
        >
            <a
                href="/Jam_Yousuf.pdf"
                download="Jam_Yousuf_Resume.pdf"
                className="flex items-center gap-2 px-4 py-2 bg-white text-black rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-300 cursor-pointer text-sm"
            >
                <span>Download Resume</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M12 9.75l-4.5 4.5m0 0l-4.5-4.5M12 14.25V3" />
                </svg>
            </a>
        </motion.div>
    );
}
