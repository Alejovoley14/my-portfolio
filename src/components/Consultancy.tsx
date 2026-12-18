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
    <section id="trabajar" className="bg-surface py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index={ui.consultancyIndex} title={ui.consultancy} />
        <div className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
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
          <a
            href={site}
            target="_blank"
            rel="noreferrer"
            aria-label={ui.consultancyLogoAlt}
            className="shrink-0"
          >
            <img
              src={logo}
              alt={ui.consultancyLogoAlt}
              width={704}
              height={301}
              className="h-auto w-64 md:w-80"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
