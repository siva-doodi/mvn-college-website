
"use client";

import { useEffect, useState } from "react";

const isVideo = (src) => {
    return /\.(mp4|webm|ogg|mov|m4v)(?:[?#]|$)/i.test(src);
};

export default function HeroSlider({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [mediaError, setMediaError] = useState(false);

    // Get banners only from API
    const banners = data
        ? Object.keys(data)
              .filter((key) => /^bannerimg[1-7]$/.test(key))
              .sort(
                  (a, b) =>
                      Number(a.replace("bannerimg", "")) -
                      Number(b.replace("bannerimg", ""))
              )
              .map((key) => data[key])
              .filter(
                  (src) =>
                      typeof src === "string" &&
                      src.trim() !== ""
              )
              .map((src, index) => ({
                  src: src.trim(),
                  alt: `MVN College Banner ${index + 1}`,
              }))
        : [];

    const currentBanner = banners[currentIndex];

    // Reset slider when API data changes
    useEffect(() => {
        setCurrentIndex(0);
        setMediaError(false);
    }, [data]);

    // Automatically change images every 4 seconds
    useEffect(() => {
        if (
            !currentBanner ||
            mediaError ||
            isVideo(currentBanner.src) ||
            banners.length <= 1
        ) {
            return;
        }

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, banners.length, currentBanner?.src, mediaError]);

    // Next banner
    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % banners.length);
        setMediaError(false);
    };

    // Media loading error
    const handleMediaError = () => {
        if (currentIndex < banners.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setMediaError(true);
        }
    };

    // No API banners available
    if (!banners.length || !currentBanner || mediaError) {
        return null;
    }

    return (
        <section className="relative isolate h-[320px] w-full overflow-hidden bg-[#075e59] sm:h-[400px] md:h-[46vw] md:min-h-[350px] md:max-h-[680px]">

            {/* API Image / Video */}
            {isVideo(currentBanner.src) ? (
                <video
                    key={currentBanner.src}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onEnded={handleNext}
                    onError={handleMediaError}
                >
                    <source
                        src={currentBanner.src}
                        type="video/mp4"
                    />
                </video>
            ) : (
                <img
                    key={currentBanner.src}
                    src={currentBanner.src}
                    alt={currentBanner.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    onError={handleMediaError}
                />
            )}

            {/* Banner Indicators */}
            {banners.length > 1 && (
                <div className="absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:bottom-[18px] sm:gap-[10px]">
                    {banners.map((banner, index) => (
                        <button
                            key={`${banner.src}-${index}`}
                            type="button"
                            aria-label={`Show banner ${index + 1}`}
                            aria-current={
                                index === currentIndex ? "true" : undefined
                            }
                            onClick={() => {
                                setCurrentIndex(index);
                                setMediaError(false);
                            }}
                            className={`h-[11px] w-[11px] shrink-0 rounded-full border border-[#fffdf8] transition-all duration-300 ${
                                index === currentIndex
                                    ? "scale-125 bg-[#c3a365]"
                                    : "bg-white/60 hover:bg-white"
                            }`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
