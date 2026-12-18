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
    <section id="inicio" className="pt-16 pb-6 md:pt-20 md:pb-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold tracking-[0.16em] text-blue-soft uppercase">
            {ui.heroEyebrow}
          </p>
          <h1 className="mt-4 font-heading text-5xl font-extrabold tracking-tight text-heading md:text-7xl">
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
                <a className="text-blue" href={`mailto:${profile.email}`}>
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
          className="h-80 w-80 shrink-0 rounded-[14px] border border-line object-cover object-center shadow-[var(--shadow)] md:h-[26rem] md:w-[26rem]"
        />
      </div>
    </section>
  );
}
