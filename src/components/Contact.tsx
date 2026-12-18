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
        <dl className="mt-8 space-y-2 text-sm">
          <div>
            <dt className="inline text-muted">{ui.email}: </dt>
            <dd className="inline text-ink">{profile.email}</dd>
          </div>
          <div>
            <dt className="inline text-muted">{ui.phone}: </dt>
            <dd className="inline text-ink">{profile.phone}</dd>
          </div>
          <div>
            <dd className="text-muted">{profile.location}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
