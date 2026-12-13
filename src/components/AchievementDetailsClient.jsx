
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default function AchievementDetailsClient() {
  const params = useParams();
  const slug = params?.slug;

  const [achievement, setAchievement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchAchievement = async () => {
      if (!slug) return;

      try {
        setLoading(true);
        setError(false);
        setAchievement(null);

        const data = await getContentBySlug("achievements", slug);

        if (!isMounted) return;

        if (
          !data ||
          data.status === "inactive" ||
          data.status === 0 ||
          data.status === "0"
        ) {
          setError(true);
          return;
        }

        setAchievement(data);
      } catch (err) {
        console.error("Alumni API Error:", err);

        if (isMounted) {
          setError(true);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchAchievement();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // Loading state
  if (loading) {
    return (
      <main className="min-h-screen bg-background">
        <Banner />

        <section className="mx-auto max-w-6xl px-5 py-24 text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-secondary/30 border-t-secondary" />

          <p className="mt-5 text-sm text-foreground">
            Loading alumni details...
          </p>
        </section>
      </main>
    );
  }

  // Not found or API error
  if (error || !achievement) {
    return (
      <main className="min-h-screen bg-background">
        <Banner />

        <section className="mx-auto max-w-6xl px-5 py-24 text-center">
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">
            Alumni details not found
          </h1>

          <p className="mt-4 text-sm text-foreground sm:text-base">
            The requested alumni information is unavailable or may have been
            removed.
          </p>
        </section>
      </main>
    );
  }

  // Prepare descriptions
  const paragraphs = [
    achievement.desc1,
    achievement.desc2,
    achievement.desc3,
  ].filter(
    (paragraph) =>
      typeof paragraph === "string" && paragraph.trim()
  );

  return (
    <main className="min-h-screen bg-background">
      {/* Banner */}
      <Banner />

      {/* Alumni / Achievement Content */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

          {/* Heading */}
          <div className="mb-8">
            <span className="inline-flex rounded-sm bg-secondary/15 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-muted">
              {achievement.subtitle || "Achievements"}
            </span>

            <h1 className="mt-5 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {achievement.title}
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main Achievement Image */}
          {achievement.img1 && (
            <div className="relative mb-10 h-[240px] w-full overflow-hidden rounded-xl shadow-md sm:h-[380px] lg:h-[460px]">
              <Image
                src={achievement.img1}
                alt={achievement.title || "College achievement"}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1152px"
                className="object-cover"
              />
            </div>
          )}

          {/* Descriptions */}
          <div className="max-w-5xl space-y-7">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-justify text-sm leading-8 text-foreground sm:text-base sm:leading-9"
                >
                  {paragraph}
                </p>
              ))
            ) : (
              <p className="text-sm leading-8 text-foreground sm:text-base sm:leading-9">
                {achievement.text ||
                  "Achievement information will be updated soon."}
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
