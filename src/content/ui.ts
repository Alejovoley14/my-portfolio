import type { Locale } from "../types/profile.ts";

export type UiCopy = {
  nav: { href: string; label: string }[];
  experience: string;
  skills: string;
  education: string;
  contact: string;
  email: string;
  phone: string;
  language: string;
};

export const ui: Record<Locale, UiCopy> = {
  es: {
    nav: [
      { href: "#inicio", label: "Inicio" },
      { href: "#experiencia", label: "Experiencia" },
      { href: "#habilidades", label: "Habilidades" },
      { href: "#educacion", label: "Educación" },
      { href: "#contacto", label: "Contacto" },
    ],
    experience: "Experiencia",
    skills: "Habilidades",
    education: "Educación",
    contact: "Contacto",
    email: "Email",
    phone: "Teléfono",
    language: "Idioma",
  },
  en: {
    nav: [
      { href: "#inicio", label: "Home" },
      { href: "#experiencia", label: "Experience" },
      { href: "#habilidades", label: "Skills" },
      { href: "#educacion", label: "Education" },
      { href: "#contacto", label: "Contact" },
    ],
    experience: "Experience",
    skills: "Skills",
    education: "Education",
    contact: "Contact",
    email: "Email",
    phone: "Phone",
    language: "Language",
  },
};
