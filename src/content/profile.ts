import type { Locale, Profile } from "../types/profile.ts";

const contact = {
  name: "Alejo Martinez",
  email: "a.martinezz.alejo@gmail.com",
  phone: "+54 11 31274624",
  whatsapp: "https://wa.me/5491131274624",
  location: "Morón, Buenos Aires",
  headline:
    "Senior Software Developer | Full Stack, Backend & Mobile Development",
};

export const profiles: Record<Locale, Profile> = {
  es: {
    ...contact,
    summary:
      "Profesional de desarrollo de software con más de 7 años de experiencia en el diseño, desarrollo e implementación de soluciones tecnológicas. Trayectoria en proyectos de desarrollo web, backend y aplicaciones móviles, participando en distintas etapas del ciclo de vida del software. Experiencia en arquitectura de software, integración de sistemas, gestión de bases de datos y desarrollo de soluciones empresariales. Capacidad para asumir responsabilidades técnicas, analizar requerimientos y liderar iniciativas orientadas a optimizar procesos y mejorar la eficiencia operativa. Enfoque en la resolución de problemas, la calidad del código y la mejora continua.",
    experience: [
      {
        role: "Founder & Full Stack Software Developer",
        company: "Avolem Solutions",
        period: "Julio 2025 – Actualidad",
        points: [
          "Software Architecture & Technical Leadership: Liderazgo técnico integral en el diseño de arquitectura, desarrollo e implementación de soluciones de software orientadas a la gestión operativa, administrativa y logística empresarial.",
          "Full Stack Development: Desarrollo de aplicaciones web y módulos empresariales utilizando React, TypeScript, .NET (C#) y MongoDB, implementando funcionalidades de facturación, cobranzas, pagos, logística y generación de reportes.",
          "Infrastructure & Security: Configuración de entornos de desarrollo y despliegue, automatización de infraestructura e implementación de mecanismos de autenticación, autorización y control de acceso basado en roles (Auth/RBAC).",
          "AI-Assisted Software Development: Integración de herramientas de inteligencia artificial como Cursor, Claude y Gemini en el flujo de desarrollo para optimizar la productividad, generación y refactorización de código, debugging y resolución de incidencias.",
        ],
      },
      {
        role: "Full Stack Software Developer",
        company: "Cargo Lead",
        period: "Noviembre 2024 – Julio 2025",
        points: [
          "Software Architecture & Development: Diseño y desarrollo de un sistema de gestión logística para una compañía de comercio internacional especializada en operaciones de importación y exportación.",
          "Frontend Development: Desarrollo de interfaces web utilizando React.js y Redux, implementando componentes y funcionalidades para la administración y seguimiento de operaciones logísticas.",
          "Backend & Database Development: Integración de aplicaciones frontend con servicios backend desarrollados en .NET (C#) y bases de datos MongoDB, consolidando componentes para la gestión y trazabilidad de envíos aéreos, marítimos y terrestres.",
        ],
      },
      {
        role: "Full Stack, Mobile & Back-End Developer",
        company: "Multiplica",
        period: "Mayo 2019 – Noviembre 2024",
        points: [],
        stages: [
          {
            title: "Full Stack / Web Development",
            period: "Ago 2023 – Nov 2024",
            points: [
              "Participación en múltiples proyectos de desarrollo de software, trabajando en plataformas web empresariales, sistemas internos y soluciones de gestión para distintos clientes. Desarrollo de la plataforma de compras de PSA y de Zentraly, una aplicación web orientada a la gestión y seguimiento de envíos, utilizando React.js y arquitectura MVC.",
            ],
          },
          {
            title: "Mobile Development",
            period: "Ene 2020 – Ago 2023",
            points: [
              "Desarrollo de aplicaciones móviles nativas para Android destinadas a soluciones de domótica y control inteligente de climatización para PEISA (FV). Implementación de funcionalidades utilizando Kotlin y Android Studio, con integración de Firebase y gestión de versiones mediante Gitflow.",
            ],
          },
          {
            title: "Backend Development",
            period: "May 2019 – Dic 2019",
            points: [
              "Desarrollo de servicios web backend para el portal de compras de PSA, implementando soluciones utilizando Java, SQL Server y SOAP UI.",
            ],
          },
        ],
      },
    ],
    skills: [
      {
        name: "Frontend Development",
        items: [
          "React.js",
          "Redux",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "Material UI",
          "Bootstrap",
          "Progressive Web Apps (PWA)",
        ],
      },
      {
        name: "Backend Development",
        items: [
          "C#",
          ".NET",
          "ASP.NET Core",
          "Java",
          "Node.js",
          "RESTful APIs",
          "SOAP",
          "MVC Architecture",
        ],
      },
      {
        name: "Mobile Development",
        items: [
          "Kotlin",
          "Android Development",
          "Android Studio",
          "Firebase",
        ],
      },
      {
        name: "Database Management",
        items: ["MongoDB", "Microsoft SQL Server", "T-SQL", "Oracle"],
      },
      {
        name: "Arquitectura de Software",
        items: [
          "Clean Architecture",
          "Diseño de Software",
          "Integración de Sistemas",
          "Ciclo de Vida del Desarrollo de Software",
          "Autenticación",
          "Autorización",
          "Control de Acceso Basado en Roles (RBAC)",
        ],
      },
      {
        name: "Infraestructura y Herramientas",
        items: [
          "Git",
          "Gitflow",
          "SVN",
          "Configuración de Entornos",
          "Despliegues",
          "Automatización de Infraestructura",
        ],
      },
      {
        name: "Desarrollo Asistido por IA",
        items: [
          "Cursor",
          "Claude",
          "Gemini",
          "GitHub Copilot",
          "ChatGPT",
          "Kimi",
          "Generación de Código",
          "Depuración",
          "Refactorización",
        ],
      },
      {
        name: "Metodologías y Gestión Técnica",
        items: [
          "Scrum",
          "Metodologías Ágiles",
          "Relevamiento de Requerimientos",
          "Liderazgo Técnico",
          "Coordinación de Proyectos",
        ],
      },
    ],
    education: [
      {
        title: "Tecnicatura en Desarrollo de Aplicaciones Web",
        institution: "Universidad Nacional de La Matanza",
        period: "15/04/2017 – 29/08/2020",
        average: "Promedio general: 8,45",
      },
      {
        title: "Bachillerato en Psicología",
        institution: "E.E.S.S. N°5",
        period: "09/03/2013 – 07/12/2016",
        average: "Promedio general: 8,69",
      },
    ],
  },
  en: {
    ...contact,
    summary:
      "Software development professional with over 7 years of experience in the design, development, and implementation of technological solutions. Proven track record in web development, backend, and mobile application projects, participating in various stages of the software development lifecycle. Experience in software architecture, systems integration, database management, and enterprise solution development. Ability to assume technical responsibilities, analyse requirements, and lead initiatives aimed at optimising processes and improving operational efficiency. Focused on problem-solving, code quality, and continuous improvement.",
    experience: [
      {
        role: "Founder & Full Stack Software Developer",
        company: "Avolem Solutions",
        period: "July 2025 – Present",
        points: [
          "Software Architecture & Technical Leadership: Comprehensive technical leadership in architectural design, development, and implementation of software solutions oriented towards operational, administrative, and enterprise logistics management.",
          "Full Stack Development: Development of web applications and enterprise modules using React, TypeScript, .NET (C#), and MongoDB, implementing invoicing, collection, payment, logistics, and report generation features.",
          "Infrastructure & Security: Configuration of development and deployment environments, infrastructure automation, and implementation of authentication, authorisation, and role-based access control (Auth/RBAC) mechanisms.",
          "AI-Assisted Software Development: Integration of artificial intelligence tools such as Cursor, Claude, and Gemini into the development workflow to optimise productivity, code generation and refactoring, debugging, and issue resolution.",
        ],
      },
      {
        role: "Full Stack Software Developer",
        company: "Cargo Lead",
        period: "November 2024 – July 2025",
        points: [
          "Software Architecture & Development: Design and development of a logistics management system for an international trade company specialised in import and export operations.",
          "Frontend Development: Development of web interfaces using React.js and Redux, implementing components and features for the administration and tracking of logistics operations.",
          "Backend & Database Development: Integration of frontend applications with backend services developed in .NET (C#) and MongoDB databases, consolidating components for the management and traceability of air, sea, and land shipments.",
        ],
      },
      {
        role: "Full Stack, Mobile & Back-End Developer",
        company: "Multiplica",
        period: "May 2019 – November 2024",
        points: [],
        stages: [
          {
            title: "Full Stack / Web Development",
            period: "Aug 2023 – Nov 2024",
            points: [
              "Participation in multiple software development projects, working on enterprise web platforms, internal systems, and management solutions for various clients. Development of the PSA purchasing platform and Zentraly, a web application oriented towards shipment management and tracking, using React.js and MVC architecture.",
            ],
          },
          {
            title: "Mobile Development",
            period: "Jan 2020 – Aug 2023",
            points: [
              "Development of native Android mobile applications for home automation and smart climate control solutions for PEISA (FV). Implementation of features using Kotlin and Android Studio, with Firebase integration and version management via Gitflow.",
            ],
          },
          {
            title: "Backend Development",
            period: "May 2019 – Dec 2019",
            points: [
              "Development of backend web services for the PSA purchasing portal, implementing solutions using Java, SQL Server, and SOAP UI.",
            ],
          },
        ],
      },
    ],
    skills: [
      {
        name: "Frontend Development",
        items: [
          "React.js",
          "Redux",
          "TypeScript",
          "JavaScript (ES6+)",
          "HTML5",
          "CSS3",
          "Material UI",
          "Bootstrap",
          "Progressive Web Apps (PWA)",
        ],
      },
      {
        name: "Backend Development",
        items: [
          "C#",
          ".NET",
          "ASP.NET Core",
          "Java",
          "Node.js",
          "RESTful APIs",
          "SOAP",
          "MVC Architecture",
        ],
      },
      {
        name: "Mobile Development",
        items: [
          "Kotlin",
          "Android Development",
          "Android Studio",
          "Firebase",
        ],
      },
      {
        name: "Database Management",
        items: ["MongoDB", "Microsoft SQL Server", "T-SQL", "Oracle"],
      },
      {
        name: "Software Architecture",
        items: [
          "Clean Architecture",
          "Software Design",
          "Systems Integration",
          "Software Development Lifecycle",
          "Authentication",
          "Authorisation",
          "Role-Based Access Control (RBAC)",
        ],
      },
      {
        name: "Infrastructure & Tools",
        items: [
          "Git",
          "Gitflow",
          "SVN",
          "Environment Setup",
          "Deployments",
          "Infrastructure Automation",
        ],
      },
      {
        name: "AI-Assisted Development",
        items: [
          "Cursor",
          "Claude",
          "Gemini",
          "GitHub Copilot",
          "ChatGPT",
          "Kimi",
          "Code Generation",
          "Debugging",
          "Refactoring",
        ],
      },
      {
        name: "Methodologies & Technical Management",
        items: [
          "Scrum",
          "Agile Methodologies",
          "Requirements Gathering",
          "Technical Leadership",
          "Project Coordination",
        ],
      },
    ],
    education: [
      {
        title: "Technician in Web Application Development",
        institution: "Universidad Nacional de La Matanza",
        period: "15/04/2017 – 29/08/2020",
        average: "General Average: 8.45",
      },
      {
        title: "High School Diploma in Psychology",
        institution: "E.E.S.S. N°5",
        period: "09/03/2013 – 07/12/2016",
        average: "General Average: 8.69",
      },
    ],
  },
};
