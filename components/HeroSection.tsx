"use client";

import { useState } from "react";
import ScrollyCanvas from "./ScrollyCanvas";
import Overlay from "./Overlay";

interface HeroSectionProps {
    imageUrls: string[];
}

export default function HeroSection({ imageUrls }: HeroSectionProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    return (
        <div className="relative h-[800vh]">
            {/* Sticky Canvas Wrapper */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <ScrollyCanvas
                    imageUrls={imageUrls}
                    onLoaded={() => setIsLoaded(true)}
                />
            </div>

            {/* Parallax Overlay */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                <Overlay isLoaded={isLoaded} />
            </div>
        </div>
    );
}
