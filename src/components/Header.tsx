import { Fragment } from "react";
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
    <header className="sticky top-0 z-20 border-b border-line bg-navy-bar">
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 py-3 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-8 lg:px-6 lg:py-4">
        <a
          href="#inicio"
          className="truncate font-heading text-lg font-extrabold tracking-tight text-heading"
        >
          {name}
        </a>
        <div className="flex items-center gap-2 lg:col-start-3">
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
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink md:h-10 md:w-10"
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
        <nav
          aria-label={ui.language}
          className="col-span-2 min-w-0 lg:col-span-1 lg:col-start-2 lg:row-start-1"
        >
          <ul className="flex flex-wrap justify-start gap-x-4 gap-y-1 text-sm text-ink lg:justify-center lg:gap-x-5">
            {ui.nav.map((item, index) => (
              <Fragment key={item.href}>
                {index === 3 && (
                  <li aria-hidden="true" className="h-0 basis-full lg:hidden" />
                )}
                <li>
                  <a href={item.href} className="inline-flex py-1 hover:text-blue-soft">
                    {item.label}
                  </a>
                </li>
              </Fragment>
            ))}
          </ul>
        </nav>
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
          ? "grid h-9 w-9 place-items-center rounded-full border border-ink bg-surface-alt text-xs font-bold text-heading md:h-10 md:w-10"
          : "grid h-9 w-9 place-items-center rounded-full border border-line text-xs font-bold text-muted md:h-10 md:w-10"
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
