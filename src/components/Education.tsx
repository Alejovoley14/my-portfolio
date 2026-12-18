import type { Profile } from "../types/profile.ts";
import { SectionHeading } from "./SectionHeading.tsx";

type EducationProps = {
  profile: Profile;
  title: string;
  index: string;
};

export function Education({ profile, title, index }: EducationProps) {
  if (profile.education.length === 0) return null;

  return (
    <section id="educacion" className="py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading index={index} title={title} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {profile.education.map((item) => (
            <article
              key={`${item.institution}-${item.period}`}
              className="rounded-[14px] border border-line bg-surface p-6"
            >
              <h3 className="font-heading text-xl font-extrabold tracking-tight text-balance text-heading md:text-2xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm text-muted">{item.institution}</p>
              <p className="mt-1 text-sm text-muted">{item.period}</p>
              <p className="mt-3 text-sm text-ink">{item.average}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
