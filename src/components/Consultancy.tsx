import logoOnDark from "../assets/avolem-logo-on-dark.png";
import logoOnLight from "../assets/avolem-logo-on-light.png";
import type { UiCopy } from "../content/ui.ts";
import { SectionHeading } from "./SectionHeading.tsx";

type Theme = "light" | "dark";

type ConsultancyProps = {
  ui: UiCopy;
  theme: Theme;
};

const site = "https://avolem.com.ar/";

export function Consultancy({ ui, theme }: ConsultancyProps) {
  const logo = theme === "dark" ? logoOnDark : logoOnLight;

  return (
    <section id="trabajar" className="bg-surface py-12 md:py-20">
      <div className="mx-auto flex max-w-6xl flex-col items-stretch gap-8 px-4 md:flex-row md:items-center md:justify-between md:px-6">
        <div className="max-w-2xl">
          <SectionHeading index={ui.consultancyIndex} title={ui.consultancy} />
          <div className="mt-6">
            <p className="text-base leading-relaxed text-muted">
              {ui.consultancyIntro}
            </p>
            <a
              className="mt-8 inline-block rounded-full bg-blue px-5 py-3 text-sm font-bold text-white"
              href={site}
              target="_blank"
              rel="noreferrer"
            >
              {ui.consultancyCta}
            </a>
          </div>
        </div>
        <a
            href={site}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.consultancyLogoAlt}
            className="mx-auto w-full max-w-56 shrink-0 sm:max-w-64 md:mx-0 md:w-80 md:max-w-80"
          >
            <img
              src={logo}
              alt={ui.consultancyLogoAlt}
              width={704}
              height={301}
              className="h-auto w-full"
            />
          </a>
      </div>
    </section>
  );
}
