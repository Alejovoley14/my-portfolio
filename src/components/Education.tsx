import type { Profile } from "../types/profile.ts";

type EducationProps = {
  profile: Profile;
  title: string;
};

export function Education({ profile, title }: EducationProps) {
  if (profile.education.length === 0) return null;

  return (
    <section id="educacion" className="border-b border-zinc-800 py-12">
      <h2 className="text-xl font-medium text-zinc-100">{title}</h2>
      <div className="mt-8 flex flex-col gap-6">
        {profile.education.map((item) => (
          <article key={`${item.institution}-${item.period}`}>
            <h3 className="text-base font-medium text-zinc-100">{item.title}</h3>
            <p className="mt-1 text-sm text-zinc-400">{item.institution}</p>
            <p className="mt-1 text-sm text-zinc-400">{item.period}</p>
            <p className="mt-1 text-sm text-zinc-300">{item.average}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
