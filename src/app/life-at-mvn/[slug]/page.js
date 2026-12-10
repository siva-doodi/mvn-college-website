
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default async function LifeAtMVNPage({ params }) {
  const { slug } = await params;

  let activity;

  try {
    activity = await getContentBySlug("life-at-mvn", slug);
  } catch (error) {
    console.error("Life at MVN API Error:", error);
    throw error;
  }

  if (
    !activity ||
    activity.status === "inactive" ||
    activity.status === 0 ||
    activity.status === "0"
  ) {
    notFound();
  }

  const paragraphs = [
    activity.desc1,
    activity.desc2,
    activity.desc3,
  ].filter((paragraph) => paragraph && paragraph.trim());

  return (
    <main className="min-h-screen bg-background">
      {/* Static Banner */}
      <Banner />

      {/* Activity Content */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

          {/* Heading */}
          <div className="mb-9">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-muted">
              Student Life • MVN
            </span>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {activity.title}
            </h1>

            <p className="mt-3 text-base font-medium text-muted sm:text-lg">
              {activity.subtitle}
            </p>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main Activity Image */}
          {activity.img1 && (
            <div className="relative mb-10 h-[240px] w-full overflow-hidden rounded-xl shadow-md sm:h-[380px] lg:h-[460px]">
              <Image
                src={activity.img1}
                alt={activity.title || "Life at MVN"}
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
                {activity.text ||
                  "Information about this activity will be updated soon."}
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
