import type { Locale } from "../types/profile.ts";

export type UiCopy = {
  nav: { href: string; label: string }[];
  heroEyebrow: string;
  portraitAlt: string;
  experience: string;
  experienceIndex: string;
  skills: string;
  skillsIndex: string;
  education: string;
  educationIndex: string;
  contact: string;
  contactIndex: string;
  email: string;
  phone: string;
  language: string;
  themeToDark: string;
  themeToLight: string;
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
    heroEyebrow: "Senior Software Developer",
    portraitAlt: "Retrato de Alejo Martinez",
    experience: "Experiencia",
    experienceIndex: "01",
    skills: "Habilidades",
    skillsIndex: "02",
    education: "Educación",
    educationIndex: "03",
    contact: "Contacto",
    contactIndex: "04",
    email: "Email",
    phone: "Teléfono",
    language: "Idioma",
    themeToDark: "Activar tema oscuro",
    themeToLight: "Activar tema claro",
  },
  en: {
    nav: [
      { href: "#inicio", label: "Home" },
      { href: "#experiencia", label: "Experience" },
      { href: "#habilidades", label: "Skills" },
      { href: "#educacion", label: "Education" },
      { href: "#contacto", label: "Contact" },
    ],
    heroEyebrow: "Senior Software Developer",
    portraitAlt: "Portrait of Alejo Martinez",
    experience: "Experience",
    experienceIndex: "01",
    skills: "Skills",
    skillsIndex: "02",
    education: "Education",
    educationIndex: "03",
    contact: "Contact",
    contactIndex: "04",
    email: "Email",
    phone: "Phone",
    language: "Language",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
  },
};
