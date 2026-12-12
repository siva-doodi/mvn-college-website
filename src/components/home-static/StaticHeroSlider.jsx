
"use client";

import { useEffect, useState } from "react";

// STATIC BANNERS: FIRST VIDEO, THEN IMAGES
const BANNERS = [
    {
        src: "/video/Campus Video.mp4",
        alt: "MVN College Campus Video",
        type: "video",
    },
    {
        src: "/images/video/Mvn - 5.jpeg",
        alt: "MVN College Campus Banner 1",
        type: "image",
    },
    {
        src: "/images/hero/Mvn - 6.jpeg",
        alt: "MVN College Campus Banner 2",
        type: "image",
    },
    {
        src: "/images/hero/Mvn - 4.jpeg",
        alt: "MVN College Campus Banner 3",
        type: "image",
    },
    {
        src: "/images/hero/Mvn - 7.jpeg",
        alt: "MVN College Campus Banner 4",
        type: "image",
    },
];

export default function StaticHeroSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const currentBanner = BANNERS[currentIndex];

    // Automatically change images every 4 seconds
    useEffect(() => {
        if (currentBanner.type === "video") return;

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, currentBanner.type]);

    // Move to next banner
    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    };

    return (
        <section className="relative isolate h-[320px] w-full overflow-hidden bg-[#075e59] sm:h-[400px] md:h-[46vw] md:min-h-[350px] md:max-h-[680px]">

            {/* VIDEO */}
            {currentBanner.type === "video" ? (
                <video
                    key={currentBanner.src}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onEnded={handleNext}
                    onError={handleNext}
                >
                    <source
                        src={currentBanner.src}
                        type="video/mp4"
                    />
                </video>
            ) : (
                /* IMAGES */
                <img
                    key={currentBanner.src}
                    src={currentBanner.src}
                    alt={currentBanner.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    onError={handleNext}
                />
            )}

            {/* BANNER INDICATORS */}
            <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-[18px] sm:gap-[10px]">
                {BANNERS.map((banner, index) => (
                    <button
                        key={`${banner.src}-${index}`}
                        type="button"
                        aria-label={`Show banner ${index + 1}`}
                        aria-current={
                            index === currentIndex ? "true" : undefined
                        }
                        onClick={() => setCurrentIndex(index)}
                        className={`h-[11px] w-[11px] shrink-0 rounded-full border border-[#fffdf8] transition-all duration-300 ${
                            index === currentIndex
                                ? "scale-125 bg-[#c3a365]"
                                : "bg-white/60 hover:bg-white"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
