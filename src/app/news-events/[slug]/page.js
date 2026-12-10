
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default async function NewsDetailsPage({ params }) {
  const { slug } = await params;

  let news;

  try {
    news = await getContentBySlug("news-and-events", slug);
  } catch (error) {
    console.error("News & Events API Error:", error);
    throw error;
  }

  if (
    !news ||
    news.status === "inactive" ||
    news.status === 0 ||
    news.status === "0"
  ) {
    notFound();
  }

  const paragraphs = [
    news.desc1,
    news.desc2,
    news.desc3,
  ].filter((paragraph) => paragraph && paragraph.trim());

  return (
    <main className="min-h-screen bg-background">

      {/* Static Banner */}
      <Banner />

      {/* News Content */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

          {/* News Heading */}
          <div className="mb-9">
            <span className="inline-flex rounded-sm bg-secondary/15 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-muted">
              {news.tag || "News & Events"}
            </span>

            <p className="mt-5 text-sm font-semibold text-gold-muted">
              {news.subtitle}
            </p>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {news.title}
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main News Image */}
          {news.img1 && (
            <div className="relative mb-10 overflow-hidden rounded-xl border border-secondary/20 bg-background-secondary shadow-md">
              <div className="relative aspect-[16/8] w-full sm:aspect-[16/7]">
                <Image
                  src={news.img1}
                  alt={news.title || "News and Events"}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  className="object-cover"
                />

              </div>
            </div>
          )}

          {/* Three Paragraphs */}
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
                News and event information will be updated soon.
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
