import portrait from "../assets/alejo-martinez.jpg";
import type { Profile } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type HeroProps = {
  profile: Profile;
  ui: UiCopy;
};

export function Hero({ profile, ui }: HeroProps) {
  return (
    <section id="inicio" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex justify-center">
          <img
            src={portrait}
            alt={ui.portraitAlt}
            width={768}
            height={768}
            className="h-72 w-72 rounded-[14px] border border-line object-cover object-center shadow-[0_24px_70px_rgba(0,0,0,0.32)] md:h-80 md:w-80"
          />
        </div>
        <p className="text-xs font-extrabold tracking-[0.16em] text-blue-soft uppercase">
          {ui.heroEyebrow}
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-5xl font-extrabold tracking-tight text-white md:text-7xl">
          {profile.name}
          <span className="text-teal">.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-ink">{profile.headline}</p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
          {profile.summary}
        </p>
        <p className="mt-3 text-sm text-muted">{profile.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-blue px-5 py-3 text-sm font-bold text-white"
            href={`mailto:${profile.email}`}
          >
            {ui.email}
          </a>
          <a
            className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white"
            href={profile.phoneHref}
          >
            {ui.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
