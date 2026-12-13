
"use client";

import { useEffect, useState } from "react";

export default function HeroSlider({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Convert API banner object into slider array
    const BANNERS = Object.entries(data || {})
        .filter(([key, src]) => key.startsWith("bannerimg") && src)
        .sort((a, b) => {
            const numA = Number(a[0].replace("bannerimg", ""));
            const numB = Number(b[0].replace("bannerimg", ""));
            return numA - numB;
        })
        .map(([key, src]) => ({
            src,
            alt: `MVN College Campus Banner ${key.replace("bannerimg", "")}`,
            type: /\.(mp4|webm|ogg)(\?.*)?$/i.test(src)
                ? "video"
                : "image",
        }));

    const currentBanner = BANNERS[currentIndex];

    useEffect(() => {
        if (!currentBanner || currentBanner.type === "video") return;

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, currentBanner?.type, BANNERS.length]);

    // Reset slider when API banners change
    useEffect(() => {
        setCurrentIndex(0);
    }, [data]);

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    };

    if (!BANNERS.length) {
        return null;
    }

    return (
        <section className="relative isolate h-[320px] w-full overflow-hidden bg-[#075e59] sm:h-[400px] md:h-[46vw] md:min-h-[350px] md:max-h-[680px]">

            {/* DYNAMIC VIDEO */}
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
                /* DYNAMIC IMAGES */
                <img
                    key={currentBanner.src}
                    src={currentBanner.src}
                    alt={currentBanner.alt}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    onError={handleNext}
                />
            )}

            {/* DYNAMIC BANNER INDICATORS */}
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
