"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Images mapped by slug
const activityImages = {
  "nss-community-service": "/assets/Images/Nss.jpeg",
  "sports-and-games": "/assets/Images/Sports.jpeg",
  "cultural-activities": "/assets/Images/Culturals.jpeg",
  "seminars-and-workshops": "/assets/Images/Seminars.jpeg",
  "campus-life": "/assets/Images/Nss.jpeg",
};

export default function LifeAtMVN({ items = [] }) {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const sliderRef = useRef(null);

  // Slider state
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0); // 0 => everything fits, no slider controls

  // Measure how many cards are visible and where we are
  const updateSlider = useCallback(() => {
    const el = sliderRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!el || cards.length === 0) return;

    const step =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;
    if (!step) return;

    const gap = step - cards[0].offsetWidth;
    const perView = Math.max(1, Math.round((el.clientWidth + gap) / step));
    const max = Math.max(0, cards.length - perView);

    setMaxIndex(max);
    setActiveIndex(Math.min(max, Math.max(0, Math.round(el.scrollLeft / step))));
  }, []);

  const scrollToIndex = (index) => {
    const el = sliderRef.current;
    const cards = cardsRef.current.filter(Boolean);
    if (!el || cards.length === 0) return;

    const step =
      cards.length > 1
        ? cards[1].offsetLeft - cards[0].offsetLeft
        : cards[0].offsetWidth;

    el.scrollTo({
      left: Math.max(0, Math.min(maxIndex, index)) * step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    updateSlider();
    el.addEventListener("scroll", updateSlider, { passive: true });
    window.addEventListener("resize", updateSlider);

    return () => {
      el.removeEventListener("scroll", updateSlider);
      window.removeEventListener("resize", updateSlider);
    };
  }, [updateSlider, items.length]);

  useEffect(() => {
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);

    const headingObserver = new IntersectionObserver(
      ([entry]) => {
        if (heading) {
          heading.classList.toggle("opacity-100", entry.isIntersecting);
          heading.classList.toggle("translate-y-0", entry.isIntersecting);
          heading.classList.toggle("opacity-0", !entry.isIntersecting);
          heading.classList.toggle("translate-y-8", !entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    const cardsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle(
            "opacity-100",
            entry.isIntersecting
          );
          entry.target.classList.toggle(
            "translate-y-0",
            entry.isIntersecting
          );
          entry.target.classList.toggle(
            "opacity-0",
            !entry.isIntersecting
          );
          entry.target.classList.toggle(
            "translate-y-10",
            !entry.isIntersecting
          );
        });
      },
      { threshold: 0.12 }
    );

    if (heading) {
      headingObserver.observe(heading);
    }

    cards.forEach((card) => {
      cardsObserver.observe(card);
    });

    return () => {
      headingObserver.disconnect();
      cardsObserver.disconnect();
    };
  }, [items.length]);

  const hasSlider = maxIndex > 0;

  return (
    <section
      id="campus-life"
      className="relative overflow-hidden bg-[#f5f1e7] py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-[#c3a365]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#075e59]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div
          ref={headingRef}
          className="mx-auto mb-14 max-w-3xl translate-y-8 text-center opacity-0 transition-all duration-1000 ease-out sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#92723a] sm:text-sm">
            <span className="h-px w-7 bg-[#c3a365]" />
            STUDENT LIFE
            <span className="h-px w-7 bg-[#c3a365]" />
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-[#064b47] sm:text-4xl lg:text-5xl">
            Life at MVN
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#647473] sm:text-base sm:leading-8">
            Learning, friendships and experiences that shape the future.
            Discover the activities and opportunities that make campus
            life memorable.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-[2px] w-10 bg-[#c3a365]" />
            <span className="h-2 w-2 rotate-45 bg-[#c3a365]" />
            <span className="h-[2px] w-10 bg-[#c3a365]" />
          </div>
        </div>

        {/* Dynamic Activities Slider (looks like the grid until there are more cards than fit) */}
        <div
          ref={sliderRef}
          className="-mx-3 -my-6 flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth px-3 py-6 lg:gap-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, index) => {
            const image =
              item.image ||
              activityImages[item.slug] ||
              "/assets/Images/Nss.jpeg";

            return (
              <Link
                key={item.id || item.slug}
                href={`/life-at-mvn/${item.slug}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
                className="group block w-full shrink-0 translate-y-10 snap-start overflow-hidden rounded-2xl border border-[#e8e2d4] bg-white opacity-0 shadow-[0_5px_25px_rgba(6,75,71,0.05)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#c3a365]/60 hover:shadow-[0_18px_40px_rgba(6,75,71,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075e59] sm:w-[calc(50%-14px)] lg:w-[calc(25%-18px)]"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden sm:h-52 lg:h-56">
                  <Image
                    src={item.img1}
                    alt={item.name || "Life at MVN"}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#064b47]/65 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />

                  {/* Gold Top Accent */}
                  <div className="absolute left-0 top-0 h-1 w-0 bg-[#c3a365] transition-all duration-500 group-hover:w-full" />
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7">
                  <h3 className="font-serif text-xl font-bold leading-snug text-[#064b47] transition-colors duration-300 group-hover:text-[#92723a]">
                    {item.name}
                  </h3>

                  {/* Gold Divider */}
                  <div className="my-4 flex items-center gap-2">
                    <span className="h-[2px] w-9 bg-[#c3a365] transition-all duration-500 group-hover:w-14" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c3a365]" />
                  </div>

                  {/* Dynamic Description */}
                  <p className="text-sm leading-7 text-[#647473]">
                    {item.text ||
                      "Discover the activities, experiences and opportunities that make campus life memorable."}
                  </p>

                  {/* Bottom Icon */}
                  <div className="mt-6 flex justify-end">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8e2d4] text-[#92723a] transition-all duration-300 group-hover:border-[#075e59] group-hover:bg-[#075e59] group-hover:text-white">
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Slider Controls (only appear when cards overflow) */}
        {hasSlider && (
          <div className="mt-10 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e2d4] bg-white text-[#92723a] transition-all duration-300 hover:border-[#075e59] hover:bg-[#075e59] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075e59] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#e8e2d4] disabled:hover:bg-white disabled:hover:text-[#92723a]"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="flex items-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === activeIndex}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === activeIndex
                      ? "w-6 bg-[#c3a365]"
                      : "w-2 bg-[#c3a365]/35 hover:bg-[#c3a365]/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e2d4] bg-white text-[#92723a] transition-all duration-300 hover:border-[#075e59] hover:bg-[#075e59] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#075e59] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[#e8e2d4] disabled:hover:bg-white disabled:hover:text-[#92723a]"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        {/* Bottom Message */}
        <div className="mt-14 text-center sm:mt-16">
          <p className="text-sm font-medium text-[#647473] sm:text-base">
            More than education — experiences that last a lifetime.
          </p>

          <div className="mx-auto mt-4 h-[2px] w-16 bg-[#c3a365]" />
        </div>
      </div>
    </section>
  );
}