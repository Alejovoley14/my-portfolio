import type { Locale } from "../types/profile.ts";
import type { UiCopy } from "../content/ui.ts";

type Theme = "light" | "dark";

type HeaderProps = {
  name: string;
  locale: Locale;
  theme: Theme;
  ui: UiCopy;
  onLocaleChange: (locale: Locale) => void;
  onThemeChange: (theme: Theme) => void;
};

export function Header({
  name,
  locale,
  theme,
  ui,
  onLocaleChange,
  onThemeChange,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-navy-bar/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <a
          href="#inicio"
          className="font-heading text-lg font-extrabold tracking-tight text-heading"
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
        <div className="flex items-center gap-2">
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
          <button
            type="button"
            aria-pressed={theme === "dark"}
            aria-label={theme === "light" ? ui.themeToDark : ui.themeToLight}
            onClick={() => onThemeChange(theme === "light" ? "dark" : "light")}
            className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink"
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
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
          ? "grid h-10 w-10 place-items-center rounded-full border border-ink bg-surface-alt text-xs font-bold text-heading"
          : "grid h-10 w-10 place-items-center rounded-full border border-line text-xs font-bold text-muted"
      }
    >
      {label}
    </button>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M10.5 1.2a6.5 6.5 0 1 0 4.3 10.9A6 6 0 0 1 10.5 1.2Z"
      />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="8" cy="8" r="2.6" fill="currentColor" />
      <path
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        d="M8 1.4v1.6M8 13v1.6M1.4 8h1.6M13 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M12.8 3.2l-1.1 1.1M4.3 11.7l-1.1 1.1"
      />
    </svg>
  );
}
