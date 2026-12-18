import type { Profile } from "../types/profile.ts";

type ExperienceProps = {
  profile: Profile;
  title: string;
};

export function Experience({ profile, title }: ExperienceProps) {
  if (profile.experience.length === 0) return null;

  return (
    <section id="experiencia" className="border-b border-zinc-800 py-12">
      <h2 className="text-xl font-medium text-zinc-100">{title}</h2>
      <div className="mt-8 flex flex-col gap-10">
        {profile.experience.map((item) => (
          <article key={`${item.company}-${item.period}`}>
            <h3 className="text-base font-medium text-zinc-100">{item.role}</h3>
            <p className="mt-1 text-sm text-zinc-400">
              {item.company} — {item.period}
            </p>
            {item.points.length > 0 && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-zinc-300">
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            {item.stages && item.stages.length > 0 && (
              <div className="mt-6 flex flex-col gap-6 border-l border-zinc-800 pl-4">
                {item.stages.map((stage) => (
                  <div key={`${stage.title}-${stage.period}`}>
                    <h4 className="text-sm font-medium text-zinc-100">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-sm text-zinc-400">{stage.period}</p>
                    {stage.points.length > 0 && (
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-zinc-300">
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
    </section>
  );
}
