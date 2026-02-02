"use client";

import { useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import Preloader from "./Preloader";

interface ScrollyCanvasProps {
    imageUrls: string[];
    onLoaded?: () => void;
}

export default function ScrollyCanvas({ imageUrls, onLoaded }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll();

    // 1. Preload Images
    useEffect(() => {
        if (imageUrls.length === 0) return;

        let loadedCount = 0;
        const imgObjs: HTMLImageElement[] = [];

        imageUrls.forEach((url, index) => {
            const img = new Image();
            img.src = url;
            img.onload = () => {
                loadedCount++;

                if (loadedCount === imageUrls.length) {
                    setImages(imgObjs);
                    // Add a small delay for the 100% state to be visible
                    setTimeout(() => {
                        setIsLoaded(true);
                        if (onLoaded) onLoaded();
                    }, 500);
                }
            };
            imgObjs[index] = img; // Ensure order
        });
    }, [imageUrls, onLoaded]);

    // 2. Draw to Canvas
    const renderFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Object-fit: cover logic
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        const bgRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;

        let renderWidth, renderHeight, xOffset, yOffset;

        if (imgRatio > bgRatio) {
            renderHeight = canvas.height;
            renderWidth = img.width * (renderHeight / img.height);
            xOffset = (canvas.width - renderWidth) / 2;
            yOffset = 0;
        } else {
            renderWidth = canvas.width;
            renderHeight = img.height * (renderWidth / img.width);
            xOffset = 0;
            yOffset = (canvas.height - renderHeight) / 2;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, xOffset, yOffset, renderWidth, renderHeight);
    }, [images]);

    // 3. Sync with Scroll
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;

        // Map 0-1 to 0-(total-1)
        const frameIndex = Math.min(
            Math.max(Math.floor(latest * (images.length - 1)), 0),
            images.length - 1
        );

        requestAnimationFrame(() => renderFrame(frameIndex));
    });

    // Initial draw on load
    useEffect(() => {
        if (isLoaded) renderFrame(0);
    }, [isLoaded, renderFrame]);

    // Resize handler
    useEffect(() => {
        const handleResize = () => {
            if (isLoaded) {
                // Redraw the current frame based on scroll position
                const progress = scrollYProgress.get();
                const index = Math.min(
                    Math.max(Math.floor(progress * (images.length - 1)), 0),
                    images.length - 1
                );
                requestAnimationFrame(() => renderFrame(index));
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [isLoaded, renderFrame, images.length, scrollYProgress]);

    return (
        <div className="fixed top-0 left-0 w-full h-full z-0">
            <AnimatePresence mode="wait">
                {!isLoaded && <Preloader />}
            </AnimatePresence>
            <canvas
                ref={canvasRef}
                className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
            />
        </div>
    );
}
