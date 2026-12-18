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
    <header className="sticky top-0 z-10 border-b border-zinc-800 bg-zinc-950">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a href="#inicio" className="text-sm font-medium text-zinc-100">
          {name}
        </a>
        <nav aria-label={ui.language}>
          <ul className="flex flex-wrap gap-4 text-sm text-zinc-400">
            {ui.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-zinc-100">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex gap-2 text-sm" role="group" aria-label={ui.language}>
          <button
            type="button"
            aria-pressed={locale === "es"}
            className={localeButtonClass(locale === "es")}
            onClick={() => onLocaleChange("es")}
          >
            ES
          </button>
          <button
            type="button"
            aria-pressed={locale === "en"}
            className={localeButtonClass(locale === "en")}
            onClick={() => onLocaleChange("en")}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}

function localeButtonClass(active: boolean) {
  return active
    ? "rounded border border-zinc-100 px-2 py-1 text-zinc-100"
    : "rounded border border-zinc-700 px-2 py-1 text-zinc-400";
}
