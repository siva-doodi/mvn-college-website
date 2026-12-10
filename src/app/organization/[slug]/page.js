import Image from "next/image";
import { notFound } from "next/navigation";

import { Banner } from "@/components";
import { getOrganizationDetailsBySlug } from "@/services/organizationDetailsService";

export default async function OrganizationDetailPage({ params }) {
    const { slug } = await params;

    let members = [];

    try {
        members = await getOrganizationDetailsBySlug(slug);
    } catch (error) {
        console.error("Organization API Error:", error);
        throw error;
    }

    if (!Array.isArray(members) || members.length === 0) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background">
            <Banner />

            <section className="py-12 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">

                    {/* Page Heading */}
                    <div className="mb-12 text-center">
                        <span className="inline-flex rounded-sm bg-secondary/15 px-3 py-2 text-xs font-bold uppercase tracking-[0.18em] text-gold-muted">
                            College Administration
                        </span>

                        <h1 className="mt-5 font-serif text-3xl font-bold uppercase leading-tight text-primary sm:text-4xl lg:text-5xl">
                            {slug.replace(/-/g, " ")}
                        </h1>

                        <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-secondary" />
                    </div>

                    {/* Organization Members */}
                    <div className="space-y-16">
                        {members.map((member, index) => {
                            const paragraphs = [
                                member.desc1,
                                member.desc2,
                                member.desc3,
                            ].filter(
                                (paragraph) =>
                                    paragraph &&
                                    paragraph.trim()
                            );

                            return (
                                <div
                                    key={member.id || index}
                                    className="grid items-start gap-10 border-b border-secondary/20 pb-12 last:border-b-0 lg:grid-cols-[320px_1fr] lg:gap-14"
                                >
                                    {/* Image Column */}
                                    {member.img1 ? (
                                        <div className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:max-w-none">
                                            <div className="relative">
                                                {/* Decorative frame */}
                                                <div className="absolute -bottom-3 -right-3 h-full w-full rounded-xl border-2 border-secondary/40" />

                                                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-secondary/20 bg-background-secondary shadow-lg">
                                                    <Image
                                                        src={member.img1}
                                                        alt={
                                                            member.title ||
                                                            "Organization member"
                                                        }
                                                        fill
                                                        priority={index === 0}
                                                        unoptimized
                                                        sizes="(max-width: 1024px) 384px, 320px"
                                                        className="object-cover object-top"
                                                    />
                                                </div>
                                            </div>

                                            {/* Name Plate */}
                                            <div className="mt-8 rounded-lg border border-secondary/20 bg-secondary/10 px-5 py-4 text-center">
                                                <p className="font-serif text-lg font-bold text-primary">
                                                    {member.title}
                                                </p>

                                                {member.designation && (
                                                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-gold-muted">
                                                        {member.designation}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex min-h-[180px] items-center justify-center rounded-xl border border-secondary/20 bg-secondary/5 px-6 text-center">
                                            <div>
                                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary/15 font-serif text-3xl font-bold text-primary">
                                                    {member.title
                                                        ?.charAt(0)
                                                        ?.toUpperCase() || "M"}
                                                </div>

                                                <p className="mt-4 font-serif text-lg font-bold text-primary">
                                                    {member.title}
                                                </p>

                                                {member.designation && (
                                                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-gold-muted">
                                                        {member.designation}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Details Column */}
                                    <div>
                                        <h2 className="mt-5 font-serif text-2xl font-bold leading-tight text-primary sm:text-3xl lg:text-4xl">
                                            {member.title}
                                        </h2>

                                        {member.designation && (
                                            <h3 className="mt-3 font-serif text-lg font-semibold text-gold-muted sm:text-xl">
                                                {member.designation}
                                            </h3>
                                        )}

                                        <div className="mt-5 h-1 w-16 rounded-full bg-secondary" />

                                        <div className="mt-8 space-y-6">
                                            {paragraphs.length > 0 ? (
                                                paragraphs.map(
                                                    (paragraph, paragraphIndex) => (
                                                        <p
                                                            key={paragraphIndex}
                                                            className={
                                                                paragraphIndex === 0
                                                                    ? "border-l-4 border-secondary pl-5 text-base font-medium leading-8 text-foreground sm:text-lg sm:leading-9"
                                                                    : "text-sm leading-8 text-foreground/90 sm:text-base sm:leading-9"
                                                            }
                                                        >
                                                            {paragraph}
                                                        </p>
                                                    )
                                                )
                                            ) : (
                                                <p className="text-sm leading-8 text-foreground/90 sm:text-base sm:leading-9">
                                                    Information will be updated soon.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </main>
    );
}