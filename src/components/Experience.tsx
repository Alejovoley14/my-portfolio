import type { Profile } from "../types/profile.ts";
import { SectionHeading } from "./SectionHeading.tsx";

type ExperienceProps = {
  profile: Profile;
  title: string;
  index: string;
};

export function Experience({ profile, title, index }: ExperienceProps) {
  if (profile.experience.length === 0) return null;

  return (
    <section id="experiencia" className="pt-6 pb-16 md:pt-8 md:pb-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading index={index} title={title} />
        <div className="mt-10 flex flex-col gap-5">
          {profile.experience.map((item) => (
            <article
              key={`${item.company}-${item.period}`}
              className="rounded-[14px] border border-line bg-surface p-5 md:p-8"
            >
              <h3 className="font-heading text-xl font-extrabold tracking-tight text-balance text-heading md:text-2xl">
                {item.role}
              </h3>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2 text-sm text-muted">
                <span className="text-blue">{item.company}</span>
                <span aria-hidden="true">—</span>
                <span>{item.period}</span>
              </p>
              {item.points.length > 0 && (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {item.stages && item.stages.length > 0 && (
                <div className="mt-6 flex flex-col gap-6 border-l border-line pl-4">
                  {item.stages.map((stage) => (
                    <div key={`${stage.title}-${stage.period}`}>
                      <h4 className="text-sm font-bold text-blue-soft">
                        {stage.title}
                      </h4>
                      <p className="mt-1 text-sm text-muted">{stage.period}</p>
                      {stage.points.length > 0 && (
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink">
                          {stage.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
