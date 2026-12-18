import type { Profile } from "../types/profile.ts";

type SkillsProps = {
  profile: Profile;
  title: string;
};

export function Skills({ profile, title }: SkillsProps) {
  if (profile.skills.length === 0) return null;

  return (
    <section id="habilidades" className="border-b border-zinc-800 py-12">
      <h2 className="text-xl font-medium text-zinc-100">{title}</h2>
      <div className="mt-8 flex flex-col gap-6">
        {profile.skills.map((group) => (
          <div key={group.name}>
            <h3 className="text-sm font-medium text-zinc-100">{group.name}</h3>
            {group.items.length > 0 && (
              <ul className="mt-2 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-zinc-800 px-2 py-1 text-sm text-zinc-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
