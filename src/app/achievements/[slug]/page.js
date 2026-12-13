
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug, getAllContentByType } from "@/services/contentService";

export async function generateStaticParams() {
  try {
    const achievements = await getAllContentByType("achievements");

    return achievements
      .filter(
        (item) =>
          item?.slug &&
          item.status !== "inactive" &&
          item.status !== 0 &&
          item.status !== "0"
      )
      .map((item) => ({
        slug: String(item.slug),
      }));
  } catch (error) {
    console.error("Failed to fetch achievement slugs at build time:", error);
    return [];
  }
}
export default async function AchievementDetailsPage({ params }) {
  const { slug } = await params;

  let achievement;

  try {
    achievement = await getContentBySlug("achievements", slug);
  } catch (error) {
    console.error("Achievements API Error:", error);
    throw error;
  }

  if (
    !achievement ||
    achievement.status === "inactive" ||
    achievement.status === 0 ||
    achievement.status === "0"
  ) {
    notFound();
  }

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

      {/* Achievement Content */}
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

          {/* Three Descriptions */}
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
