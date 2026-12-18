import { useEffect, useState } from "react";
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
  const active = useActiveSection();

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
          <ul className="flex flex-nowrap items-center justify-between gap-x-0.5 text-[length:clamp(10px,2.85vw,0.75rem)] text-ink sm:text-xs lg:justify-center lg:gap-x-2 lg:text-sm">
            {ui.nav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={
                      isActive
                        ? "inline-flex rounded-full bg-blue px-1 py-1 font-semibold whitespace-nowrap text-white sm:px-2 lg:px-2.5"
                        : "inline-flex rounded-full px-1 py-1 font-semibold whitespace-nowrap hover:text-blue-soft sm:px-2 lg:px-2.5"
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

const sectionIds = [
  "inicio",
  "experiencia",
  "habilidades",
  "educacion",
  "trabajar",
];

function useActiveSection() {
  const [active, setActive] = useState(sectionIds[0]);

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const update = () => {
      const header = document.querySelector("header");
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      const scrollPadding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      const line =
        window.scrollY + Math.max(headerHeight, scrollPadding || 0) + 16;
      let current = sections[0]?.id ?? sectionIds[0];

      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= line) current = section.id;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom && sections.length > 0) {
        current = sections[sections.length - 1].id;
      }

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return active;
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
