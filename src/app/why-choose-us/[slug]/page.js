
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default async function WhyChooseUsPage({ params }) {
  const { slug } = await params;

  let feature;

  try {
    feature = await getContentBySlug("why-choose", slug);
  } catch (error) {
    console.error("Why Choose Us API Error:", error);
    throw error;
  }

  if (
    !feature ||
    feature.status === "inactive" ||
    feature.status === 0 ||
    feature.status === "0"
  ) {
    notFound();
  }

  const paragraphs = [
    feature.desc1,
    feature.desc2,
    feature.desc3,
  ].filter((paragraph) => paragraph && paragraph.trim());

  return (
    <main className="min-h-screen bg-background">

      <Banner />

      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

          {/* Heading */}
          <div className="mb-9">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-muted">
              Our Strengths • MVN
            </span>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {feature.title}
            </h1>

            <p className="mt-3 text-base font-medium text-muted sm:text-lg">
              {feature.subtitle}
            </p>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main Image */}
          {feature.img1 && (
            <div className="relative mb-10 overflow-hidden rounded-xl border border-secondary/20 bg-background-secondary shadow-md">
              <div className="relative aspect-[16/8] w-full sm:aspect-[16/7]">
                <Image
                  src={feature.img1}
                  alt={feature.title || "MVN campus"}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-7">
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
                Information will be updated soon.
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
