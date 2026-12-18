import type { Locale } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type HeaderProps = {
  name: string;
  locale: Locale;
  ui: UiCopy;
  onLocaleChange: (locale: Locale) => void;
};

export function Header({ name, locale, ui, onLocaleChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-white/10 bg-navy-bar/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a
          href="#inicio"
          className="font-heading text-lg font-extrabold tracking-tight text-white"
        >
          {name}
        </a>
        <nav aria-label={ui.language}>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink">
            {ui.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-blue-soft">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2" role="group" aria-label={ui.language}>
          <LocaleButton
            active={locale === "es"}
            label="ES"
            onClick={() => onLocaleChange("es")}
          />
          <LocaleButton
            active={locale === "en"}
            label="EN"
            onClick={() => onLocaleChange("en")}
          />
        </div>
      </div>
    </header>
  );
}

function LocaleButton({
  active,
  label,
  onClick,
}: {
  active: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={
        active
          ? "grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/10 text-xs font-bold text-white"
          : "grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-xs font-bold text-white/70"
      }
    >
      {label}
    </button>
  );
}
