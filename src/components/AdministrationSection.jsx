
import Image from "next/image";
import { Users, GraduationCap } from "lucide-react";

export default function AdministrationSection({ members = [] }) {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="mb-12 border-b border-secondary/30 pb-7">
          <div className="flex items-center gap-3">
            <Users className="text-gold-muted" size={25} />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-muted">
              College Administration
            </span>
          </div>

          <h2 className="mt-4 font-serif text-3xl font-semibold text-primary sm:text-4xl">
            Members of the Governing Body
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-muted sm:text-base">
            The governing body provides leadership, guidance and
            administrative direction for the effective functioning
            and continuous development of the institution.
          </p>
        </div>

        {members.length > 0 ? (
          <div className="divide-y divide-secondary/20">
           {members.map((member, index) => (
              <article
                 key={`${member.title}-${index}`}
                className="group flex flex-col gap-6 py-8 transition-colors duration-300 sm:flex-row sm:items-start sm:gap-9"
              >
                {/* Member Image */}
                <div className="relative h-40 w-36 shrink-0 overflow-hidden border border-secondary/30 bg-background-secondary sm:h-44 sm:w-40">
                  {member.img1 ? (
                    <Image
                      src={member.img1}
                      alt={member.title || member.designation || "Member"}
                      fill
                      unoptimized
                      sizes="160px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-primary/40">
                      <GraduationCap size={48} strokeWidth={1.2} />
                    </div>
                  )}
                </div>

                {/* Member Information */}
                <div className="flex-1">
                  <span className="inline-block border-l-[3px] border-secondary pl-3 text-xs font-bold uppercase tracking-[0.18em] text-gold-muted">
                    {member.designation}
                  </span>

                  <h3 className="mt-3 font-serif text-xl font-bold text-primary transition-colors group-hover:text-gold-muted sm:text-2xl">
                    {member.title}
                  </h3>

                  <div className="mt-4 max-w-4xl space-y-3">
                    {[member.desc1, member.desc2, member.desc3]
                      .filter(Boolean)
                      .map((description, index) => (
                        <p
                          key={index}
                          className="text-sm leading-7 text-muted sm:text-[15px]"
                        >
                          {description}
                        </p>
                      ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <Users
              size={42}
              className="mx-auto mb-4 text-primary/40"
            />

            <h3 className="font-serif text-xl font-semibold text-primary">
              No Governing Body Members Found
            </h3>

            <p className="mt-3 text-sm text-muted">
              Governing Body information will be displayed here once
              records are available.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
