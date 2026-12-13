
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const BACKEND_URL = (
    process.env.NEXT_PUBLIC_API_URL || ""
).replace(/\/$/, "");

// Convert API image path to absolute URL
const getImageUrl = (src) => {
    if (!src) return null;

    if (/^https?:\/\//i.test(src)) {
        return src;
    }

    return `${BACKEND_URL}${src.startsWith("/") ? "" : "/"}${src}`;
};

export default function AboutSection({ data }) {
    const visualRef = useRef(null);
    const textRef = useRef(null);
    const statsRef = useRef(null);

    const [isVisible, setIsVisible] = useState(false);
    const [isTextVisible, setIsTextVisible] = useState(false);
    const [isStatsVisible, setIsStatsVisible] = useState(false);

    const [stats, setStats] = useState({
        classrooms: 0,
        books: 0,
        journals: 0,
    });

    // API DATA ONLY
    const content = data || {};

    // Statistics from API
    const classrooms = Number(content.stat1_value) || 0;

    const books =
        Number(String(content.stat2_value ?? "").replace(/,/g, "")) || 0;

    const journals = Number(content.stat3_value) || 0;

    // Image from API
    const imageUrl = getImageUrl(content.image);

    // Description paragraphs from API
    const paragraphs = [
        content.desc1,
        content.desc2,
        content.desc3,
    ].filter(
        (paragraph) =>
            typeof paragraph === "string" &&
            paragraph.trim() !== ""
    );

    // IMAGE VISIBILITY
    useEffect(() => {
        const element = visualRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsVisible(entry.isIntersecting),
            { threshold: 0.15 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    // TEXT VISIBILITY
    useEffect(() => {
        const element = textRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsTextVisible(entry.isIntersecting),
            { threshold: 0.1 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    // STATISTICS VISIBILITY
    useEffect(() => {
        const element = statsRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => setIsStatsVisible(entry.isIntersecting),
            { threshold: 0.15 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    // ANIMATED STATISTICS
    useEffect(() => {
        if (!isStatsVisible) {
            setStats({
                classrooms: 0,
                books: 0,
                journals: 0,
            });
            return;
        }

        const duration = 1600;
        let animationFrame;
        let startTime = null;

        function animate(currentTime) {
            if (startTime === null) {
                startTime = currentTime;
            }

            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = 1 - Math.pow(1 - progress, 3);

            setStats({
                classrooms: Math.floor(classrooms * easedProgress),
                books: Math.floor(books * easedProgress),
                journals: Math.floor(journals * easedProgress),
            });

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setStats({
                    classrooms,
                    books,
                    journals,
                });
            }
        }

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [isStatsVisible, classrooms, books, journals]);

    // No API content
    if (!data || Object.keys(data).length === 0) {
        return null;
    }

    return (
        <section
            id="about-college"
            className="overflow-hidden bg-background py-16 sm:py-20 lg:py-24"
        >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* SECTION HEADING */}
                <div className="mb-12 text-center sm:mb-16">
                    {content.section_label && (
                        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.25em] text-gold-muted sm:text-sm">
                            {content.section_label}
                        </span>
                    )}

                    {content.title && (
                        <h2 className="font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
                            {content.title}
                        </h2>
                    )}

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-secondary" />
                </div>

                {/* MAIN CONTENT */}
                <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* COLLEGE IMAGE */}
                    <div
                        ref={visualRef}
                        className={`relative transition-all duration-1000 ease-out ${
                            isVisible
                                ? "translate-x-0 scale-100 opacity-100"
                                : "-translate-x-12 scale-[0.97] opacity-0"
                        }`}
                    >
                        {imageUrl && (
                            <div className="relative overflow-hidden rounded-2xl border border-secondary/30 bg-background-secondary p-3 shadow-xl">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                                    <Image
                                        src={imageUrl}
                                        alt={
                                            content.image_title ||
                                            content.title ||
                                            ""
                                        }
                                        fill
                                        unoptimized
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                        className="object-cover transition-transform duration-700 hover:scale-105"
                                    />
                                </div>

                                {(content.image_title || content.image_location) && (
                                    <div className="flex flex-col gap-1 px-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                                        {content.image_title && (
                                            <span className="font-serif text-base font-bold text-primary sm:text-lg">
                                                {content.image_title}
                                            </span>
                                        )}

                                        {content.image_location && (
                                            <span className="text-sm text-muted">
                                                {content.image_location}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {imageUrl && (
                            <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-2xl border-2 border-secondary/40" />
                        )}
                    </div>

                    {/* COLLEGE DESCRIPTION */}
                    <div
                        ref={textRef}
                        className={`transition-all duration-1000 ease-out ${
                            isTextVisible
                                ? "translate-x-0 opacity-100"
                                : "translate-x-12 opacity-0"
                        }`}
                    >
                        {content.subtitle && (
                            <h3 className="mb-6 font-serif text-2xl font-bold leading-snug text-primary sm:text-3xl">
                                {content.subtitle}
                            </h3>
                        )}

                        {paragraphs.length > 0 && (
                            <div className="space-y-5 text-sm leading-8 text-foreground sm:text-base">
                                {paragraphs.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>
                        )}

                        {/* READ MORE */}
                        <div className="mt-6">
                            <Link
                                href="/about-us"
                                className="group inline-flex items-center gap-2 border-b-2 border-secondary pb-1.5 text-sm font-bold text-primary transition-all duration-300 hover:gap-3 hover:text-gold-muted"
                            >
                                Read More
                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>

                        {/* API STATISTICS */}
                        {(content.stat1_value != null ||
                            content.stat2_value != null ||
                            content.stat3_value != null) && (
                            <div
                                ref={statsRef}
                                className={`mt-9 grid grid-cols-1 gap-4 border-t border-secondary/30 pt-7 transition-all duration-700 sm:grid-cols-3 ${
                                    isStatsVisible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-8 opacity-0"
                                }`}
                            >
                                {content.stat1_value != null && (
                                    <div className="border-b border-secondary/20 pb-4 text-center sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3">
                                        <span className="block font-serif text-3xl font-bold text-primary sm:text-4xl">
                                            {stats.classrooms.toLocaleString("en-US")}
                                            <span className="text-secondary">+</span>
                                        </span>
                                        {content.stat1_label && (
                                            <span className="mt-2 block text-xs leading-5 text-muted sm:text-sm">
                                                {content.stat1_label}
                                            </span>
                                        )}
                                    </div>
                                )}

                                {content.stat2_value != null && (
                                    <div className="border-b border-secondary/20 pb-4 text-center sm:border-b-0 sm:border-r sm:pb-0 sm:pr-3">
                                        <span className="block font-serif text-3xl font-bold text-primary sm:text-4xl">
                                            {stats.books.toLocaleString("en-US")}
                                            <span className="text-secondary">+</span>
                                        </span>
                                        {content.stat2_label && (
                                            <span className="mt-2 block text-xs leading-5 text-muted sm:text-sm">
                                                {content.stat2_label}
                                            </span>
                                        )}
                                    </div>
                                )}

                                {content.stat3_value != null && (
                                    <div className="text-center">
                                        <span className="block font-serif text-3xl font-bold text-primary sm:text-4xl">
                                            {stats.journals.toLocaleString("en-US")}
                                            <span className="text-secondary">+</span>
                                        </span>
                                        {content.stat3_label && (
                                            <span className="mt-2 block text-xs leading-5 text-muted sm:text-sm">
                                                {content.stat3_label}
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
