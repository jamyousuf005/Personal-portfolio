"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface OverlayProps {
    isLoaded?: boolean;
}

export default function Overlay({ isLoaded = true }: OverlayProps) {
    // Track scroll progress of THIS specific container (500vh)
    // 0 = Start of video sequence
    // 1 = End of video sequence (right before Projects)
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Parallax transforms - SEQUENTIAL & LONGER VISIBILITY

    // Section 1: Intro
    // Visible 0 -> 0.25 (1.25 screens)
    // Fades out 0.25 -> 0.35
    const y1 = useTransform(scrollYProgress, [0, 0.35], [0, -50]);
    const opacity1 = useTransform(scrollYProgress, [0, 0.25, 0.35], [1, 1, 0]);

    // Section 2: Role
    // Fades in 0.35 -> 0.45
    // Visible 0.45 -> 0.65 (Visible for ~1 screen)
    // Fades out 0.65 -> 0.75
    const y2 = useTransform(scrollYProgress, [0.35, 0.75], [100, -100]);
    const opacity2 = useTransform(scrollYProgress, [0.35, 0.45, 0.65, 0.75], [0, 1, 1, 0]);

    // Section 3: Philosophy
    // Fades in earlier (0.7) to ensure it's seen
    // Visible (0.8 -> 0.95)
    // Fades out strictly before 1.0 (at 0.98) to avoid overlap with Projects
    const y3 = useTransform(scrollYProgress, [0.75, 1], [100, -50]);
    const opacity3 = useTransform(scrollYProgress, [0.75, 0.85, 0.98, 1], [0, 1, 1, 0]);

    return (
        <div ref={containerRef} className="relative z-10 w-full h-[800vh] pointer-events-none">
            {/* Section 1: Intro */}
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
                <motion.div
                    style={{ y: y1, opacity: opacity1 }}
                    className="text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isLoaded ? 1 : 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }} // Wait slightly for preloader to fade
                >
                    <h1 className="text-6xl md:text-9xl font-extrabold tracking-tighter text-white mb-4 drop-shadow-2xl">
                        Jam Yousuf
                    </h1>
                    <p className="text-xl md:text-3xl text-gray-100 font-bold tracking-widest uppercase drop-shadow-lg">
                        Software Engineer
                    </p>
                </motion.div>
            </div>

            {/* Section 2: Role */}
            {/* Positioned at ~55% of 500vh to align with scroll visibility */}
            <div className="absolute top-[55%] w-full flex items-center justify-start px-8 md:px-24">
                <motion.div style={{ y: y2, opacity: opacity2 }} className="max-w-2xl">
                    <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-xl">
                        Full Stack<br />MERN Developer.
                    </h2>
                    <p className="text-lg md:text-xl text-gray-100 font-bold leading-relaxed drop-shadow-md">
                        Building scalable digital solutions with Next.js, Node.js, and modern web technologies.
                        Focused on performance, security, and seamless user experiences.
                    </p>
                </motion.div>
            </div>

            {/* Section 3: Philosophy */}
            {/* Positioned at 80% to match extended visibility window */}
            <div className="absolute top-[80%] w-full flex items-center justify-end px-8 md:px-24">
                <motion.div style={{ y: y3, opacity: opacity3 }} className="max-w-2xl text-right">
                    <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-xl">
                        Bridging Logic<br />& Creativity.
                    </h2>
                    <p className="text-lg md:text-xl text-white font-bold leading-relaxed drop-shadow-xl">
                        Turning complex problems into elegant code. Experience with URL shorteners,
                        Video Conferencing apps, and POS systems.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}
