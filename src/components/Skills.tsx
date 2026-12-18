import type { Profile } from "../types/profile.ts";
import { SectionHeading } from "./SectionHeading.tsx";

type SkillsProps = {
  profile: Profile;
  title: string;
  index: string;
};

export function Skills({ profile, title, index }: SkillsProps) {
  if (profile.skills.length === 0) return null;

  return (
    <section id="habilidades" className="bg-surface-alt py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading index={index} title={title} />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {profile.skills.map((group) => (
            <div
              key={group.name}
              className="rounded-[14px] border border-line bg-surface p-6"
            >
              <h3 className="text-sm font-extrabold tracking-[0.12em] text-blue-soft uppercase">
                {group.name}
              </h3>
              {group.items.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-3 py-1 text-sm text-ink transition-colors duration-200 hover:border-blue hover:bg-blue hover:text-white active:border-blue active:bg-blue active:text-white"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
