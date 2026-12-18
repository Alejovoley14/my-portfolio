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
  consultancy: string;
  consultancyIndex: string;
  consultancyIntro: string;
  consultancyCta: string;
  consultancyLogoAlt: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinName: string;
  language: string;
  themeToDark: string;
  themeToLight: string;
  rights: string;
};

export const ui: Record<Locale, UiCopy> = {
  es: {
    nav: [
      { href: "#inicio", label: "Inicio" },
      { href: "#experiencia", label: "Experiencia" },
      { href: "#habilidades", label: "Habilidades" },
      { href: "#educacion", label: "Educación" },
      { href: "#trabajar", label: "Trabajar conmigo" },
    ],
    heroEyebrow: "Senior Software Developer",
    portraitAlt: "Retrato de Alejo Martinez",
    experience: "Experiencia",
    experienceIndex: "01",
    skills: "Habilidades",
    skillsIndex: "02",
    education: "Educación",
    educationIndex: "03",
    consultancy: "¿Querés trabajar conmigo?",
    consultancyIndex: "04",
    consultancyIntro:
      "Avolem Solutions es mi consultora. Ahí combinamos diseño y desarrollo para resolver problemas concretos: sistemas, sitios y piezas de comunicación, con trato directo. En la página podés ver el trabajo y escribirnos.",
    consultancyCta: "Ir al sitio",
    consultancyLogoAlt: "Avolem Solutions",
    email: "Email",
    phone: "Teléfono",
    linkedin: "LinkedIn",
    linkedinName: "Alejo Martínez",
    language: "Idioma",
    themeToDark: "Activar tema oscuro",
    themeToLight: "Activar tema claro",
    rights: "Todos los derechos reservados.",
  },
  en: {
    nav: [
      { href: "#inicio", label: "Home" },
      { href: "#experiencia", label: "Experience" },
      { href: "#habilidades", label: "Skills" },
      { href: "#educacion", label: "Education" },
      { href: "#trabajar", label: "Work with me" },
    ],
    heroEyebrow: "Senior Software Developer",
    portraitAlt: "Portrait of Alejo Martinez",
    experience: "Experience",
    experienceIndex: "01",
    skills: "Skills",
    skillsIndex: "02",
    education: "Education",
    educationIndex: "03",
    consultancy: "Want to work with me?",
    consultancyIndex: "04",
    consultancyIntro:
      "Avolem Solutions is my consultancy. We combine design and development to solve concrete problems: systems, websites and communication pieces, with a direct working relationship. On the site you can see the work and get in touch.",
    consultancyCta: "Go to the site",
    consultancyLogoAlt: "Avolem Solutions",
    email: "Email",
    phone: "Phone",
    linkedin: "LinkedIn",
    linkedinName: "Alejo Martínez",
    language: "Language",
    themeToDark: "Switch to dark theme",
    themeToLight: "Switch to light theme",
    rights: "All rights reserved.",
  },
};
