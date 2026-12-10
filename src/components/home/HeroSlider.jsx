
"use client";

import { useEffect, useState } from "react";

const IMAGE_BASE_URL =
    process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000";

const DEFAULT_BANNER = "/images/mvn-college-camp.jpeg";

// Static fallback banners: 5 images + 1 video
const STATIC_BANNERS = [
    {
        src: "/images/hero/Campus Video.mp4",
        alt: "MVN College Campus Video",
    },
    {
        src: "/images/video/Mvn - 5.jpeg",
        alt: "MVN College Campus Banner 1",
    },
    {
        src: "/images/hero/Mvn - 6.jpeg",
        alt: "MVN College Campus Banner 2",
    },
    {
        src: "/images/hero/Mvn - 4.jpeg",
        alt: "MVN College Campus Banner 3",
    },
    {
        src: "/images/hero/Mvn - 7.jpeg",
        alt: "MVN College Campus Banner 4",
    },
   
];

const getMediaUrl = (src) => {
    if (!src) return "";

    if (src.startsWith("http://") || src.startsWith("https://")) {
        return src;
    }

    return `${IMAGE_BASE_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

const isVideo = (src) => {
    return /\.(mp4|webm|ogg|mov|m4v)(?:[?#]|$)/i.test(src);
};

export default function HeroSlider({ data }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [imageError, setImageError] = useState(false);

    // Get banners dynamically from API
    const apiBanners = data
        ? Object.keys(data)
              .filter((key) => /^bannerimg[1-7]$/.test(key))
              .sort(
                  (a, b) =>
                      Number(a.replace("bannerimg", "")) -
                      Number(b.replace("bannerimg", ""))
              )
              .map((key) => data[key])
              .filter(
                  (src) => typeof src === "string" && src.trim() !== ""
              )
              .map((src, index) => ({
                  src: getMediaUrl(src.trim()),
                  alt: `MVN College Banner ${index + 1}`,
              }))
        : [];

    // Use static banners when API banners are empty
    const banners =
        apiBanners.length > 0 ? apiBanners : STATIC_BANNERS;

    const hasBanners = banners.length > 0;

    const currentBanner = hasBanners
        ? banners[currentIndex] || banners[0]
        : {
              src: DEFAULT_BANNER,
              alt: "MVN JS & RVR College Campus",
          };

    // Reset slider when API data changes
    useEffect(() => {
        setCurrentIndex(0);
        setImageError(false);
    }, [data]);

    // Automatically change images every 4 seconds
    useEffect(() => {
        if (
            !hasBanners ||
            imageError ||
            !currentBanner ||
            isVideo(currentBanner.src)
        ) {
            return;
        }

        const timer = setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % banners.length);
        }, 4000);

        return () => clearTimeout(timer);
    }, [
        currentIndex,
        banners.length,
        currentBanner,
        hasBanners,
        imageError,
    ]);

    // Move to next banner
    const handleNext = () => {
        if (banners.length <= 1) {
            setImageError(true);
            return;
        }

        setCurrentIndex((prev) => (prev + 1) % banners.length);
        setImageError(false);
    };

    // Handle image or video loading errors
    const handleMediaError = () => {
        if (currentIndex < banners.length - 1) {
            setCurrentIndex((prev) => prev + 1);
        } else {
            setImageError(true);
        }
    };

    return (
        <section className="relative isolate h-[320px] w-full overflow-hidden bg-[#075e59] sm:h-[400px] md:h-[46vw] md:min-h-[350px] md:max-h-[680px]">

            {/* Dynamic Image / Video / Default Image */}
            {imageError ? (
                <img
                    src={DEFAULT_BANNER}
                    alt="MVN JS & RVR College Campus"
                    className="absolute inset-0 h-full w-full object-cover object-center"
                />
            ) : currentBanner && isVideo(currentBanner.src) ? (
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
            {!imageError && banners.length > 1 && (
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
                                setImageError(false);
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
