import type { Profile } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type ContactProps = {
  profile: Profile;
  ui: UiCopy;
};

export function Contact({ profile, ui }: ContactProps) {
  return (
    <section id="contacto" className="border-b border-zinc-800 py-12">
      <h2 className="text-xl font-medium text-zinc-100">{ui.contact}</h2>
      <ul className="mt-6 space-y-2 text-sm text-zinc-300">
        <li>
          <a className="underline" href={`mailto:${profile.email}`}>
            {ui.email}: {profile.email}
          </a>
        </li>
        <li>
          <a className="underline" href={profile.phoneHref}>
            {ui.phone}: {profile.phone}
          </a>
        </li>
        <li>{profile.location}</li>
      </ul>
    </section>
  );
}
