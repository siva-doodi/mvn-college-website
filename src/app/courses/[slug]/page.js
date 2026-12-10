
import { notFound } from "next/navigation";
import Image from "next/image";
import { Banner } from "@/components";
import { getContentBySlug } from "@/services/contentService";

export default async function CoursePage({ params }) {
  const { slug } = await params;

  let course;

  try {
    course = await getContentBySlug("courses", slug);
  } catch (error) {
    console.error("Courses API Error:", error);
    throw error;
  }

  if (
    !course ||
    course.status === "inactive" ||
    course.status === 0 ||
    course.status === "0"
  ) {
    notFound();
  }

  const paragraphs = [
    course.desc1,
    course.desc2,
    course.desc3,
  ].filter((paragraph) => paragraph && paragraph.trim());

  return (
    <main className="min-h-screen bg-background">

      {/* Course Banner */}
      <Banner image={course.img1} />

      {/* Course Description */}
      <section className="py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">

          {/* Course Heading */}
          <div className="mb-9">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-muted">
              {course.subtitle || "Course Programme"}
            </span>

            <h1 className="mt-3 font-serif text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              {course.title}
            </h1>

            <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />
          </div>

          {/* Main Course Image */}
          {course.img1 && (
            <div className="relative mb-10 overflow-hidden rounded-xl border border-secondary/20 bg-background-secondary shadow-md">
              <div className="relative aspect-[16/8] w-full sm:aspect-[16/7]">
                <Image
                  src={course.img1}
                  alt={course.title || "Course image"}
                  fill
                  priority
                  unoptimized
                  sizes="(max-width: 1280px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Course Description */}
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
                Course information will be updated soon.
              </p>
            )}
          </div>

        </div>
      </section>
    </main>
  );
}
