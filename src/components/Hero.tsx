import portrait from "../assets/alejo-martinez.jpg";
import { socialLinks } from "../content/social.ts";
import type { Profile } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type HeroProps = {
  profile: Profile;
  ui: UiCopy;
};

export function Hero({ profile, ui }: HeroProps) {
  const linkedin = socialLinks.find((item) => item.id === "linkedin");
  return (
    <section id="inicio" className="pt-10 pb-6 md:pt-20 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 md:flex-row md:items-center md:justify-between md:gap-10 md:px-6">
        <div className="min-w-0 max-w-2xl flex-1">
          <p className="text-xs font-extrabold tracking-[0.16em] text-blue-soft uppercase">
            {ui.heroEyebrow}
          </p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold tracking-tight text-heading sm:text-5xl md:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 text-lg text-ink">{profile.headline}</p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            {profile.summary}
          </p>
          <p className="mt-3 text-sm text-muted">{profile.location}</p>
          <dl className="mt-8 space-y-2 text-sm">
            <div>
              <dt className="inline text-muted">{ui.email}: </dt>
              <dd className="inline text-ink">
                <a className="break-all text-blue" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="inline text-muted">{ui.phone}: </dt>
              <dd className="inline text-blue">
                <a
                  className="text-blue"
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                >
                  {profile.phone}
                </a>
              </dd>
            </div>
            {linkedin && (
              <div>
                <dt className="inline text-muted">{ui.linkedin}: </dt>
                <dd className="inline">
                  <a
                    className="text-blue"
                    href={linkedin.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {ui.linkedinName}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
        <img
          src={portrait}
          alt={ui.portraitAlt}
          width={768}
          height={768}
          className="aspect-square w-full max-w-72 shrink-0 rounded-[14px] border border-line object-cover object-center shadow-[var(--shadow)] sm:max-w-80 lg:h-[26rem] lg:w-[26rem] lg:max-w-none"
        />
      </div>
    </section>
  );
}
