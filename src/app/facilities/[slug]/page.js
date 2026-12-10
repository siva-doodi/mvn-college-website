
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default async function FacilityDetailsPage({ params }) {
  const { slug } = await params;

  let facility;

  try {
    facility = await getContentBySlug("facilities", slug);
  } catch (error) {
    console.error("Facilities API Error:", error);
    throw error;
  }

  if (
    !facility ||
    facility.status === "inactive" ||
    facility.status === 0 ||
    facility.status === "0"
  ) {
    notFound();
  }

  const paragraphs = [
    facility.desc1,
    facility.desc2,
    facility.desc3,
  ].filter((paragraph) => paragraph && paragraph.trim());

  return (
    <main className="min-h-screen bg-background">

      {/* Page Banner */}
      <Banner />

      {/* Facility Details */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

          {/* Heading */}
          <div className="mb-8 max-w-4xl">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-gold-muted">
              Campus Facilities
            </span>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {facility.title}
            </h1>

            <p className="mt-3 text-base font-medium text-muted sm:text-lg">
              {facility.subtitle}
            </p>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main Facility Image */}
          {facility.img1 && (
            <div className="relative mb-10 h-[240px] w-full overflow-hidden rounded-xl shadow-md sm:h-[380px] lg:h-[460px]">
              <Image
                src={facility.img1}
                alt={facility.title || "College facility"}
                fill
                priority
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1152px"
                className="object-cover"
              />
            </div>
          )}

          {/* Facility Description */}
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
                Facility information will be updated soon.
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
