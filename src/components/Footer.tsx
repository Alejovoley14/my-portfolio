import { socialLinks } from "../content/social.ts";
import type { UiCopy } from "../content/ui.ts";
import type { SocialId } from "../content/social.ts";

type FooterProps = {
  ui: UiCopy;
};

export function Footer({ ui }: FooterProps) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 md:flex-row md:justify-between md:px-6">
        <ul className="order-1 flex gap-3 md:order-2">
          {socialLinks.map((item) => (
            <li key={item.id}>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className={iconClass}
                >
                  <SocialIcon id={item.id} />
                </a>
              ) : (
                <span aria-label={item.label} className={iconClass}>
                  <SocialIcon id={item.id} />
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="order-2 text-center text-sm text-muted md:order-1 md:text-left">
          © 2026 Alejo Martínez. {ui.rights}
        </p>
      </div>
    </footer>
  );
}

const iconClass =
  "grid h-10 w-10 place-items-center rounded-full border border-line text-ink transition-colors duration-200 hover:border-blue hover:bg-blue hover:text-white";

function SocialIcon({ id }: { id: SocialId }) {
  if (id === "x") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M9.3 7.1 13.6 2h-1.1L8.8 6.4 5.7 2H2.2l4.5 6.6L2.2 14h1.1l3.9-4.6 3.2 4.6h3.5L9.3 7.1Zm-1.4 1.6-.4-.7L3.7 2.8h1.5l2.9 4.2.4.7 3.8 5.5H10.8L7.9 8.7Z"
        />
      </svg>
    );
  }

  if (id === "instagram") {
    return (
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 4.4A3.6 3.6 0 1 0 8 11.6 3.6 3.6 0 0 0 8 4.4Zm0 5.9a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6ZM11.7 4.5a.84.84 0 1 1-1.68 0 .84.84 0 0 1 1.68 0Z"
        />
        <path
          fill="currentColor"
          d="M11.6 1.5H4.4A2.9 2.9 0 0 0 1.5 4.4v7.2a2.9 2.9 0 0 0 2.9 2.9h7.2a2.9 2.9 0 0 0 2.9-2.9V4.4a2.9 2.9 0 0 0-2.9-2.9Zm1.6 10.1a1.6 1.6 0 0 1-1.6 1.6H4.4a1.6 1.6 0 0 1-1.6-1.6V4.4a1.6 1.6 0 0 1 1.6-1.6h7.2a1.6 1.6 0 0 1 1.6 1.6v7.2Z"
        />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3.6 6.2H1.4V14h2.2V6.2ZM2.5 2a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM14.6 9.3c0-2.1-1.1-3.2-2.7-3.2a2.3 2.3 0 0 0-2.1 1.1h-.1V6.2H7.6c0 1.2 0 7.8 0 7.8h2.2V9.6c0-.2 0-.5.1-.7.2-.5.7-1 1.4-1 1 0 1.4.8 1.4 1.9V14h2.2V9.3Z"
      />
    </svg>
  );
}
