import type { Profile } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";
import { SectionHeading } from "./SectionHeading.tsx";

type ContactProps = {
  profile: Profile;
  ui: UiCopy;
};

export function Contact({ profile, ui }: ContactProps) {
  return (
    <section id="contacto" className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={ui.contactIndex} title={ui.contact} />
        <p className="mt-4 text-muted">{profile.location}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="rounded-full bg-blue px-5 py-3 text-sm font-bold text-white"
            href={`mailto:${profile.email}`}
          >
            {profile.email}
          </a>
          <a
            className="rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white"
            href={profile.phoneHref}
          >
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
