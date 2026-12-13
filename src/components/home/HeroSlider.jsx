
"use client";

import { useEffect, useState } from "react";

const API_ORIGIN = "https://api.mvnjsrvr.in";

const getMediaUrl = (src) => {
    if (!src || typeof src !== "string") return "";

    const markdownMatch = src.match(/^\[.*?\]\((.*?)\)$/);
    if (markdownMatch) src = markdownMatch[1];

    if (/^https?:\/\//i.test(src)) return src;

    return `${API_ORIGIN}/${src.replace(/^\/+/, "")}`;
};

const getMediaType = (url) => {
    const cleanUrl = url.split("?")[0].toLowerCase();

    if (/\.(mp4|webm|ogg|mov|m4v)$/.test(cleanUrl)) {
        return "video";
    }

    return "image";
};

export default function HeroSlider({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Get ALL available media from database
    const banners = Object.entries(data || {})
        .filter(([key, value]) =>
            /^bannerimg\d+$/.test(key) &&
            typeof value === "string" &&
            value.trim() !== ""
        )
        .sort((a, b) =>
            Number(a[0].replace("bannerimg", "")) -
            Number(b[0].replace("bannerimg", ""))
        )
        .map(([key, value]) => {
            const src = getMediaUrl(value);

            return {
                id: key,
                src,
                type: getMediaType(src),
                alt: `MVN College Banner ${key}`,
            };
        })
        .filter((item) => item.src);

    const currentBanner = banners[currentIndex];

    // Reset when database data changes
    useEffect(() => {
        setCurrentIndex(0);
    }, [data]);

    // Automatically move to next image
    useEffect(() => {
        if (!currentBanner || currentBanner.type === "video") return;

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, currentBanner?.type, banners.length]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
    };

    if (!banners.length) return null;

    return (
        <section className="relative isolate h-[320px] w-full overflow-hidden bg-[#075e59] sm:h-[400px] md:h-[46vw] md:min-h-[350px] md:max-h-[680px]">

            {currentBanner.type === "video" ? (
                <video
                    key={currentBanner.src}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onEnded={handleNext}
                    onError={() => {
                        console.error("Video failed:", currentBanner.src);
                        handleNext();
                    }}
                >
                    <source src={currentBanner.src} />
                </video>
            ) : (
                <img
                    key={currentBanner.src}
                    src={currentBanner.src}
                    alt={currentBanner.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    onError={() => {
                        console.error("Image failed:", currentBanner.src);
                        handleNext();
                    }}
                />
            )}

            {/* DATABASE-BASED INDICATORS */}
            <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-[18px] sm:gap-[10px]">
                {banners.map((banner, index) => (
                    <button
                        key={banner.id}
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
