
"use client";

import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  Navigation,
} from "lucide-react";

// STATIC CONTACT DETAILS
const CONTACT_CARDS = [
  {
    id: "address",
    icon: MapPin,
    label: "Our Location",
    lines: [
      "Main Road, Malikipuram – 533253",
      "Dr. B.R. Ambedkar Konaseema District",
      "Andhra Pradesh, India",
    ],
  },
  {
    id: "phone",
    icon: Phone,
    label: "Phone / Mobile",
    lines: [
      {
        text: "08862-294077",
        href: "tel:08862294077",
      },
      {
        text: "9396939655",
        href: "tel:9396939655",
      },
    ],
  },
  {
    id: "email",
    icon: Mail,
    label: "Email",
    lines: [
      {
        text: "prinmvn@mvnjsrvrcollege.ac.in",
        href: "mailto:prinmvn@mvnjsrvrcollege.ac.in",
      },
      {
        text: "prinmvn@yahoo.com",
        href: "mailto:prinmvn@yahoo.com",
      },
      {
        text: "malikipuram.mvnrvr.jkc@gmail.com",
        href: "mailto:malikipuram.mvnrvr.jkc@gmail.com",
      },
    ],
  },
];

// GOOGLE MAPS
const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=MVN+JS+%26+RVR+College+of+Arts+and+Science+Malikipuram+Andhra+Pradesh+533253&output=embed&z=15";

const DIRECTIONS_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=MVN+JS+%26+RVR+College+of+Arts+and+Science,+Malikipuram,+Andhra+Pradesh+533253";

export default function ContactSection() {
  const headingRef = useRef(null);
  const cardsRef = useRef([]);
  const mapRef = useRef(null);

  const [headingVisible, setHeadingVisible] = useState(false);
  const [visibleCards, setVisibleCards] = useState([]);
  const [mapVisible, setMapVisible] = useState(false);

  // SCROLL ANIMATIONS
  useEffect(() => {
    const observers = [];

    const observe = (element, callback) => {
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          callback(entry.isIntersecting);
        },
        { threshold: 0.15 }
      );

      observer.observe(element);
      observers.push(observer);
    };

    observe(headingRef.current, setHeadingVisible);
    observe(mapRef.current, setMapVisible);

    cardsRef.current.forEach((card, index) => {
      observe(card, (visible) => {
        setVisibleCards((prev) => {
          const next = [...prev];
          next[index] = visible;
          return next;
        });
      });
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);

  return (
    <section id="contact" className="relative overflow-hidden bg-background px-5 py-16 sm:px-8 lg:py-24" >
      {/* DECORATIVE BACKGROUND */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative mx-auto max-w-7xl">
        {/* SECTION HEADING */}
        <div
          ref={headingRef}
          className={`mx-auto mb-12 max-w-2xl text-center transition-all duration-700 sm:mb-14 ${headingVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
            }`}
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-gold sm:text-sm">
            <span className="h-px w-7 bg-secondary" />
            Contact &amp; Location
            <span className="h-px w-7 bg-secondary" />
          </span>
          <h2 className="mt-4 font-serif text-3xl font-bold text-primary sm:text-4xl lg:text-5xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
            We're here to help. Reach us by phone, email or visit us on campus.
          </p>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-secondary" />
        </div>
        {/* MAIN CONTENT */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
          {/* LEFT: CONTACT CARDS */}
          <div className="flex flex-col gap-4">
            {CONTACT_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.id}
                  ref={(el) => {
                    cardsRef.current[index] = el;
                  }}
                  style={{
                    transitionDelay: `${index * 120}ms`,
                  }}
                  className={`group flex gap-4 rounded-xl border border-primary/10 bg-background-card p-4 shadow-sm transition-all duration-700 hover:-translate-y-1 hover:border-secondary/60 hover:shadow-lg sm:p-5 ${visibleCards[index]
                      ? "translate-y-0 opacity-100"
                      : "translate-y-8 opacity-0"
                    }`}
                >
                  {/* ICON */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white sm:h-12 sm:w-12">
                    <Icon size={21} strokeWidth={1.8} />
                  </div>

                  {/* DETAILS */}
                  <div className="min-w-0 flex-1">
                    <h3 className="mb-2 font-serif text-base font-bold text-foreground sm:text-lg">
                      {card.label}
                    </h3>

                    <div className="flex flex-col gap-1.5">
                      {card.lines.map((line, lineIndex) =>
                        typeof line === "string" ? (
                          <p
                            key={lineIndex}
                            className="break-words text-xs leading-5 text-muted sm:text-sm"
                          >
                            {line}
                          </p>
                        ) : (
                          <a
                            key={lineIndex}
                            href={line.href}
                            className="w-fit break-all text-xs leading-5 text-muted transition-colors hover:text-primary hover:underline sm:text-sm"
                          >
                            {line.text}
                          </a>
                        )
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            ref={mapRef}
            className={`transition-all duration-700 ${mapVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-8 opacity-0"
              }`}
          >
            <div className="overflow-hidden rounded-xl border border-primary/10 bg-background-card p-2 shadow-lg sm:p-3">
              <div className="flex items-center gap-3 px-3 py-2 sm:px-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/20 text-primary">
                  <MapPin size={19} />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-foreground sm:text-base">
                    Find Our Campus
                  </h3>
                  <p className="text-[11px] text-muted sm:text-xs">
                    MVN JS &amp; RVR College of Arts and Science
                  </p>
                </div>
              </div>

              {/* GOOGLE MAP EMBED */}
              <div className="relative h-[280px] overflow-hidden rounded-lg sm:h-[350px] lg:h-[400px]">
                <iframe
                  title="MVN JS & RVR College Location"
                  src={MAP_EMBED_SRC}
                  width="100%"
                  height="100%"
                  className="absolute inset-0 border-0"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* DIRECTIONS BUTTON */}
            <a
              href={DIRECTIONS_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-4 flex min-h-12 w-full items-center justify-center gap-3 rounded-xl border border-primary bg-background-card px-5 py-3 text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg"
            >
              <Navigation
                size={17}
                strokeWidth={2.2}
                className="transition-transform duration-300 group-hover:-translate-y-1"
              />
              Get Directions
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}