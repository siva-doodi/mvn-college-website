
"use client";

import { useEffect, useState } from "react";

// Backend image URL
const API_ORIGIN = (() => {
    try {
        return new URL(
            process.env.NEXT_PUBLIC_API_URL || "https://api.mvnjsrvr.in"
        ).origin;
    } catch {
        return "https://api.mvnjsrvr.in";
    }
})();

// Convert database image paths into complete URLs
const getMediaUrl = (src) => {
    if (!src || typeof src !== "string") return "";

    // Handle Markdown-formatted URLs if present
    const markdownMatch = src.match(/^\[.*?\]\((.*?)\)$/);
    if (markdownMatch) {
        src = markdownMatch[1];
    }

    // Already a complete URL
    if (/^https?:\/\//i.test(src)) {
        return src;
    }

    // Convert relative URL to backend URL
    return `${API_ORIGIN}/${src.replace(/^\/+/, "")}`;
};

export default function HeroSlider({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Dynamic banners from API
    const BANNERS = Object.entries(data || {})
        .filter(([key, src]) => key.startsWith("bannerimg") && src)
        .sort((a, b) => {
            return (
                Number(a[0].replace("bannerimg", "")) -
                Number(b[0].replace("bannerimg", ""))
            );
        })
        .map(([key, src]) => {
            const imageUrl = getMediaUrl(src);

            return {
                src: imageUrl,
                alt: `MVN College Campus Banner ${key.replace("bannerimg", "")}`,
                type: /\.(mp4|webm|ogg)(\?.*)?$/i.test(imageUrl)
                    ? "video"
                    : "image",
            };
        })
        .filter((banner) => banner.src);

    const currentBanner = BANNERS[currentIndex];

    // Automatically change images every 4 seconds
    useEffect(() => {
        if (!currentBanner || currentBanner.type === "video") return;

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, currentBanner?.type, BANNERS.length]);

    // Reset when API data changes
    useEffect(() => {
        setCurrentIndex(0);
    }, [data]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    };

    if (!currentBanner) return null;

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
                    <source src={currentBanner.src} />
                </video>
            ) : (
                /* DYNAMIC IMAGE */
                <img
                    key={currentBanner.src}
                    src={currentBanner.src}
                    alt={currentBanner.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    onError={(e) => {
                        console.error(
                            "Banner image failed:",
                            e.currentTarget.src
                        );
                        handleNext();
                    }}
                />
            )}

            {/* INDICATORS */}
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
