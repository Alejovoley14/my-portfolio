import type { Profile } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type HeroProps = {
  profile: Profile;
  ui: UiCopy;
};

export function Hero({ profile, ui }: HeroProps) {
  return (
    <section id="inicio" className="border-b border-zinc-800 py-12">
      <p className="text-sm text-zinc-400">{profile.location}</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight text-zinc-100">
        {profile.name}
      </h1>
      <p className="mt-2 text-zinc-300">{profile.headline}</p>
      <p className="mt-6 text-zinc-300">{profile.summary}</p>
      <p className="mt-6 flex flex-wrap gap-4 text-sm">
        <a className="text-zinc-100 underline" href={`mailto:${profile.email}`}>
          {ui.email}: {profile.email}
        </a>
        <a className="text-zinc-100 underline" href={profile.phoneHref}>
          {ui.phone}: {profile.phone}
        </a>
      </p>
    </section>
  );
}
