"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import {
  GraduationCap,
  Building2,
  Users,
  Heart,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const featureIcons = {
  "academic-excellence": GraduationCap,
  "established-legacy": Building2,
  "student-development": Users,
  "supportive-campus": Heart,
};

export default function WhyChooseSection({ whyChoose = [] }) {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const sliderRef = useRef(null);

  const [headingVisible, setHeadingVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);

  // Slider state
  const [activeIndex, setActiveIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0); // 0 => everything fits, no slider controls

  const getStep = () => {
    const cards = cardsRef.current.filter(Boolean);
    if (cards.length === 0) return 0;
    return cards.length > 1
      ? cards[1].offsetLeft - cards[0].offsetLeft
      : cards[0].offsetWidth;
  };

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
    const step = getStep();
    if (!el || !step) return;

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
  }, [updateSlider, whyChoose.length]);

  useEffect(() => {
    const heading = headingRef.current;

    const headingObserver = new IntersectionObserver(
      ([entry]) => {
        setHeadingVisible(entry.isIntersecting);
      },
      { threshold: 0.2 }
    );

    if (heading) {
      headingObserver.observe(heading);
    }

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);

          setVisibleCards((previous) => {
            if (entry.isIntersecting) {
              return previous.includes(index)
                ? previous
                : [...previous, index];
            }

            return previous.filter((item) => item !== index);
          });
        });
      },
      { threshold: 0.15 }
    );

    cardsRef.current.forEach((card) => {
      if (card) cardObserver.observe(card);
    });

    return () => {
      headingObserver.disconnect();
      cardObserver.disconnect();
    };
  }, [whyChoose.length]);

  const hasSlider = maxIndex > 0;

  return (
    <section
      id="why-choose-mvn"
      className="relative overflow-hidden bg-background-secondary py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-secondary/5 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div
          ref={headingRef}
          className={`mx-auto mb-12 max-w-3xl text-center transition-all duration-1000 ease-out sm:mb-16 ${
            headingVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-9 bg-secondary" />

            <span className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-gold-muted">
              Our Strengths
            </span>

            <span className="h-px w-9 bg-secondary" />
          </div>

          <h2 className="font-serif text-3xl font-semibold leading-tight text-primary sm:text-4xl lg:text-[42px]">
            Why Choose MVN JS &amp; RVR College?
          </h2>

          <div className="mx-auto mt-6 h-[3px] w-16 rounded-full bg-secondary" />

          <p className="mx-auto mt-6 max-w-2xl font-sans text-sm leading-7 text-muted sm:text-base">
            Building a strong foundation for academic excellence, personal
            growth and a brighter future through quality education and
            meaningful opportunities.
          </p>
        </div>

        {/* Dynamic Features Slider (looks like the grid until there are more cards than fit) */}
        <div
          ref={sliderRef}
          className="-mx-3 -my-6 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth px-3 py-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {whyChoose.map((item, index) => {
            const Icon = featureIcons[item.slug] || Award;
            const isVisible = visibleCards.includes(index);

            return (
              <Link
                key={item.id || item.slug}
                href={`/why-choose-us/${item.slug}`}
                ref={(el) => {
                  cardsRef.current[index] = el;
                }}
                data-index={index}
                style={{
                  transitionDelay: `${index * 120}ms`,
                }}
                className={`group relative flex min-h-[300px] w-full shrink-0 snap-start flex-col overflow-hidden rounded-sm border border-secondary/20 bg-background-card p-7 shadow-sm transition-all duration-700 ease-out hover:-translate-y-2 hover:border-secondary/60 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-[calc(50%-12px)] sm:p-8 lg:w-[calc(25%-18px)] ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-10 opacity-0"
                }`}
              >
                {/* Number */}
                <span className="absolute right-6 top-5 font-serif text-4xl font-bold text-primary/5 transition-colors duration-500 group-hover:text-secondary/20">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Icon */}
                <div className="relative mb-7 flex h-[68px] w-[68px] items-center justify-center rounded-sm border border-secondary/30 bg-background-secondary text-primary transition-all duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon
                    size={34}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="relative flex flex-1 flex-col">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-primary transition-colors duration-300 group-hover:text-gold-muted">
                    {item.name}
                  </h3>

                  {/* Dynamic Description */}
                  <p className="mt-4 font-sans text-sm leading-7 text-muted">
                    {item.text ||
                      ""}
                  </p>

                  {/* Bottom Accent */}
                  <div className="mt-auto flex items-center justify-between pt-7">
                    <span className="h-[2px] w-10 bg-secondary transition-all duration-500 group-hover:w-16" />

                    <ArrowUpRight
                      size={19}
                      strokeWidth={1.5}
                      className="text-gold-muted opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100"
                    />
                  </div>
                </div>

                {/* Bottom Hover Border */}
                <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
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
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-secondary/30 bg-background-card text-gold-muted transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-secondary/30 disabled:hover:bg-background-card disabled:hover:text-gold-muted"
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
                      ? "w-6 bg-secondary"
                      : "w-2 bg-secondary/35 hover:bg-secondary/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-secondary/30 bg-background-card text-gold-muted transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-secondary/30 disabled:hover:bg-background-card disabled:hover:text-gold-muted"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}