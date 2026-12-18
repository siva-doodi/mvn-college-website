
"use client";

import {
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

const API_ORIGIN = "https://api.mvnjsrvr.in";

const getMediaUrl = (src) => {
    if (!src || typeof src !== "string") return "";

    src = src.trim();

    const markdownMatch = src.match(/^\[.*?\]\((.*?)\)$/);

    if (markdownMatch) {
        src = markdownMatch[1];
    }

    if (/^https?:\/\//i.test(src)) {
        return src;
    }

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
    const [loadedImages, setLoadedImages] = useState({});
    const [failedImages, setFailedImages] = useState({});

    const imageCache = useRef(new Map());
    const errorHandled = useRef(false);

    // =========================================
    // GET ALL BANNERS FROM DATABASE
    // =========================================

    const banners = useMemo(() => {
        return Object.entries(data || {})
            .filter(
                ([key, value]) =>
                    /^bannerimg\d+$/.test(key) &&
                    typeof value === "string" &&
                    value.trim() !== ""
            )
            .sort(
                (a, b) =>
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
    }, [data]);

    const currentBanner = banners[currentIndex];

    const bannerSignature = banners
        .map((banner) => `${banner.id}:${banner.src}`)
        .join("|");

    // =========================================
    // PRELOAD AND DECODE ALL IMAGES
    // =========================================

    const preloadImage = useCallback((src) => {
        if (!src || typeof window === "undefined") {
            return Promise.resolve(false);
        }

        if (imageCache.current.has(src)) {
            return imageCache.current.get(src);
        }

        const promise = new Promise((resolve) => {
            const image = new window.Image();

            image.decoding = "async";

            image.onload = async () => {
                try {
                    if (image.decode) {
                        await image.decode();
                    }
                } catch {
                    // Continue if browser decoding is already complete.
                }

                resolve(true);
            };

            image.onerror = () => {
                console.error("Banner image failed:", src);
                resolve(false);
            };

            image.src = src;

            if (image.complete && image.naturalWidth > 0) {
                resolve(true);
            }
        });

        imageCache.current.set(src, promise);

        return promise;
    }, []);

    // =========================================
    // LOAD EVERY BANNER IMAGE AT INITIAL LOAD
    // =========================================

    useEffect(() => {
        let cancelled = false;

        const imageBanners = banners.filter(
            (banner) => banner.type === "image"
        );

        Promise.all(
            imageBanners.map(async (banner) => {
                const success = await preloadImage(banner.src);

                if (cancelled) return;

                if (success) {
                    setLoadedImages((prev) => ({
                        ...prev,
                        [banner.src]: true,
                    }));
                } else {
                    setFailedImages((prev) => ({
                        ...prev,
                        [banner.src]: true,
                    }));
                }
            })
        );

        return () => {
            cancelled = true;
        };
    }, [bannerSignature, preloadImage]);

    // =========================================
    // RESET WHEN API BANNERS CHANGE
    // =========================================

    useEffect(() => {
        setCurrentIndex(0);
        setLoadedImages({});
        setFailedImages({});
        errorHandled.current = false;
    }, [bannerSignature]);

    // =========================================
    // SWITCH ONLY AFTER IMAGE IS READY
    // =========================================

    const goToIndex = useCallback(
        async (index) => {
            if (!banners.length) return;

            const nextIndex =
                (index + banners.length) % banners.length;

            const nextBanner = banners[nextIndex];

            if (!nextBanner) return;

            if (nextBanner.type === "image") {
                if (failedImages[nextBanner.src]) {
                    return;
                }

                const ready = await preloadImage(nextBanner.src);

                if (!ready) {
                    setFailedImages((prev) => ({
                        ...prev,
                        [nextBanner.src]: true,
                    }));

                    return;
                }

                setLoadedImages((prev) => ({
                    ...prev,
                    [nextBanner.src]: true,
                }));
            }

            errorHandled.current = false;
            setCurrentIndex(nextIndex);
        },
        [banners, preloadImage, failedImages]
    );

    // =========================================
    // AUTOMATIC SLIDE
    // =========================================

    useEffect(() => {
        if (!currentBanner || currentBanner.type === "video") {
            return;
        }

        const timer = setTimeout(() => {
            goToIndex(currentIndex + 1);
        }, 4000);

        return () => clearTimeout(timer);
    }, [currentIndex, currentBanner?.type, goToIndex]);

    // =========================================
    // NEXT SLIDE
    // =========================================

    const handleNext = () => {
        if (errorHandled.current) return;

        errorHandled.current = true;

        goToIndex(currentIndex + 1);
    };

    // =========================================
    // PREVIOUS SLIDE
    // =========================================

    const handlePrevious = () => {
        goToIndex(currentIndex - 1);
    };

    if (!banners.length) return null;

    return (
        <section
            className="
                relative isolate
                h-[320px] w-full
                overflow-hidden
                bg-transparent
                sm:h-[400px]
                md:h-[46vw]
                md:min-h-[350px]
                md:max-h-[680px]
            "
        >
            {/* =====================================
                ALL IMAGES STAY MOUNTED
                ONLY OPACITY CHANGES
            ===================================== */}

            {banners.map((banner, index) => {
                if (banner.type !== "image") return null;

                const isActive = currentIndex === index;

                return (
                    <img
                        key={banner.id}
                        src={banner.src}
                        alt={banner.alt}
                        loading="eager"
                        decoding="async"
                        fetchPriority={index === 0 ? "high" : "auto"}
                        draggable={false}
                        onLoad={() => {
                            setLoadedImages((prev) => ({
                                ...prev,
                                [banner.src]: true,
                            }));
                        }}
                        onError={() => {
                            setFailedImages((prev) => ({
                                ...prev,
                                [banner.src]: true,
                            }));
                        }}
                        className={`
                            absolute inset-0
                            h-full w-full
                            object-cover object-center
                            transition-opacity duration-300
                            ${
                                isActive && loadedImages[banner.src]
                                    ? "z-10 opacity-100"
                                    : "z-0 opacity-0"
                            }
                        `}
                    />
                );
            })}

            {/* =====================================
                VIDEO LAYER
            ===================================== */}

            {currentBanner?.type === "video" && (
                <video
                    key={currentBanner.src}
                    className="
                        absolute inset-0 z-20
                        h-full w-full
                        object-cover object-center
                    "
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    onEnded={handleNext}
                    onError={handleNext}
                >
                    <source src={currentBanner.src} />
                </video>
            )}

            {/* =====================================
                INDICATORS
            ===================================== */}

            {banners.length > 1 && (
                <div
                    className="
                        absolute bottom-4 left-1/2 z-30
                        flex -translate-x-1/2
                        items-center gap-2
                        sm:bottom-[18px]
                        sm:gap-[10px]
                    "
                >
                    {banners.map((banner, index) => (
                        <button
                            key={banner.id}
                            type="button"
                            aria-label={`Show banner ${index + 1}`}
                            aria-current={
                                index === currentIndex
                                    ? "true"
                                    : undefined
                            }
                            onClick={() => goToIndex(index)}
                            className={`
                                h-[11px] w-[11px]
                                shrink-0 rounded-full
                                border border-[#fffdf8]
                                transition-all duration-300
                                ${
                                    index === currentIndex
                                        ? "scale-125 bg-[#c3a365]"
                                        : "bg-white/60 hover:bg-white"
                                }
                            `}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
