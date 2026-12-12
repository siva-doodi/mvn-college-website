
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  ShieldCheck,
  BookMarked,
  Star,
  TrendingUp,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// STATIC ACHIEVEMENT DATA
const achievementItems = [
  {
    id: 1,
    slug: "naac-accreditation",
    name: "NAAC Accreditation",
    text: "Recognising our commitment to maintaining academic standards, quality education and continuous institutional improvement.",
  },
  {
    id: 2,
    slug: "ugc-recognition",
    name: "UGC Recognition",
    text: "Recognised by the University Grants Commission for our contribution to higher education and academic development.",
  },
  {
    id: 3,
    slug: "centre-of-excellence",
    name: "Centre of Excellence",
    text: "Promoting excellence in education through quality teaching, learning opportunities and student development.",
  },
  {
    id: 4,
    slug: "academic-milestones",
    name: "Academic Milestones",
    text: "Celebrating our academic journey, institutional growth and achievements in delivering quality education.",
  },
];

const achievementIcons = {
  "naac-accreditation": ShieldCheck,
  "ugc-recognition": BookMarked,
  "centre-of-excellence": Star,
  "academic-milestones": TrendingUp,
};

export default function AchievementsSection() {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const sliderRef = useRef(null);

  // Slider state
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const getStep = () => {
    const cards = cardsRef.current.filter(Boolean);
    if (cards.length === 0) return 0;

    return cards.length > 1
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : cards[0].offsetWidth;
  };

  // Measure visible cards and slider position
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
    const perView = Math.max(
      1,
      Math.round((el.clientWidth + gap) / step)
    );

    const max = Math.max(0, cards.length - perView);

    setMaxIndex(max);
    setActiveIndex(
      Math.min(max, Math.max(0, Math.round(el.scrollLeft / step)))
    );
  }, []);

  const scrollToIndex = (index) => {
    const el = sliderRef.current;
    const step = getStep();

    if (!el || !step) return;

    el.scrollTo({
      left: Math.max(0, Math.min(maxIndex, index)) * step,
      behavior: "smooth",
    });
  };

  // Slider resize and scroll events
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    updateSlider();

    el.addEventListener("scroll", updateSlider, {
      passive: true,
    });

    window.addEventListener("resize", updateSlider);

    return () => {
      el.removeEventListener("scroll", updateSlider);
      window.removeEventListener("resize", updateSlider);
    };
  }, [updateSlider]);

  // Heading and card animations
  useEffect(() => {
    const heading = headingRef.current;
    const cards = cardsRef.current.filter(Boolean);

    const headingObserver = new IntersectionObserver(
      ([entry]) => {
        if (heading) {
          heading.classList.toggle(
            "opacity-100",
            entry.isIntersecting
          );
          heading.classList.toggle(
            "translate-y-0",
            entry.isIntersecting
          );
          heading.classList.toggle(
            "opacity-0",
            !entry.isIntersecting
          );
          heading.classList.toggle(
            "translate-y-8",
            !entry.isIntersecting
          );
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
  }, []);

  const hasSlider = maxIndex > 0;

  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-background-secondary py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-16 h-72 w-72 rounded-full bg-[#c3a365]/10 blur-3xl" />

      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-[#075e59]/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div
          ref={headingRef}
          className="mx-auto mb-14 max-w-3xl translate-y-8 text-center opacity-0 transition-all duration-1000 ease-out sm:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] text-[#92723a] sm:text-sm">
            <span className="h-px w-7 bg-[#c3a365]" />
            RECOGNITION &amp; MILESTONES
            <span className="h-px w-7 bg-[#c3a365]" />
          </span>

          <h2 className="mt-5 font-serif text-3xl font-bold leading-tight text-[#064b47] sm:text-4xl lg:text-5xl">
            Achievements &amp; Accreditations
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#647473] sm:text-base sm:leading-8">
            Recognising our journey of academic excellence and our
            commitment to quality education, institutional growth and
            student development.
          </p>

          <div className="mx-auto mt-7 flex items-center justify-center gap-2">
            <span className="h-[2px] w-10 bg-[#c3a365]" />
            <span className="h-2 w-2 rotate-45 bg-[#c3a365]" />
            <span className="h-[2px] w-10 bg-[#c3a365]" />
          </div>
        </div>

        {/* STATIC ACHIEVEMENT SLIDER */}
        <div
          ref={sliderRef}
          className="-mx-3 -my-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-3 py-6 lg:gap-7 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {achievementItems.map((item, index) => {
            const Icon = achievementIcons[item.slug] || Award;

            return (
              <Link
                key={item.id}
                href={`/achievements/${item.slug}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                style={{
                  transitionDelay: `${index * 130}ms`,
                }}
                className="group relative block w-full shrink-0 translate-y-10 snap-start overflow-hidden rounded-2xl border border-[#e8e2d4] bg-white p-7 opacity-0 shadow-[0_5px_25px_rgba(6,75,71,0.05)] transition-all duration-700 ease-out hover:-translate-y-2 hover:border-[#c3a365]/60 hover:shadow-[0_18px_40px_rgba(6,75,71,0.12)] sm:w-[calc(50%-12px)] sm:p-8 lg:w-[calc(25%-21px)]"
              >
                {/* Top Gold Accent */}
                <div className="absolute left-0 top-0 h-1 w-0 bg-[#c3a365] transition-all duration-500 group-hover:w-full" />

                {/* Decorative Circle */}
                <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-[#075e59]/[0.03] transition-transform duration-700 group-hover:scale-150" />

                {/* Icon */}
                <div className="relative mb-6 flex h-[70px] w-[70px] items-center justify-center rounded-2xl bg-[#075e59]/[0.07] text-[#075e59] transition-all duration-500 group-hover:bg-[#075e59] group-hover:text-white group-hover:shadow-lg group-hover:shadow-[#075e59]/20">
                  <Icon
                    size={34}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Headline */}
                <h3 className="mt-3 min-h-[60px] font-serif text-xl font-bold leading-snug text-primary transition-colors duration-300 group-hover:text-[#92723a]">
                  {item.name}
                </h3>

                {/* Divider */}
                <div className="my-5 flex items-center gap-2">
                  <span className="h-[2px] w-9 bg-[#c3a365] transition-all duration-500 group-hover:w-14" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c3a365]" />
                </div>

                {/* Description */}
                <p className="text-sm leading-7 text-[#647473]">
                  {item.text}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Slider Controls */}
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
      </div>
    </section>
  );
}
