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
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.16em] text-blue-soft uppercase">
            {ui.heroEyebrow}
          </p>
          <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-white md:text-7xl">
            {profile.name}
            <span className="text-teal">.</span>
          </h1>
          <p className="mt-6 text-lg text-ink">{profile.headline}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {profile.summary}
          </p>
          <p className="mt-3 text-sm text-muted">{profile.location}</p>
          <dl className="mt-8 space-y-2 text-sm">
            <div>
              <dt className="inline text-muted">{ui.email}: </dt>
              <dd className="inline text-ink">{profile.email}</dd>
            </div>
            <div>
              <dt className="inline text-muted">{ui.phone}: </dt>
              <dd className="inline text-ink">{profile.phone}</dd>
            </div>
          </dl>
        </div>
        <img
          src={portrait}
          alt={ui.portraitAlt}
          width={768}
          height={768}
          className="h-72 w-72 shrink-0 rounded-[14px] border border-line object-cover object-center shadow-[0_24px_70px_rgba(0,0,0,0.32)] md:h-80 md:w-80"
        />
      </div>
    </section>
  );
}
