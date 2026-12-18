import { useEffect, useState } from "react";
import { Contact } from "./components/Contact.tsx";
import { Education } from "./components/Education.tsx";
import { Experience } from "./components/Experience.tsx";
import { Footer } from "./components/Footer.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { Skills } from "./components/Skills.tsx";
import { profiles } from "./content/profile.ts";
import { ui } from "./content/ui.ts";
import type { Locale } from "./types/profile.ts";

function App() {
  const [locale, setLocale] = useState<Locale>("es");
  const profile = profiles[locale];
  const copy = ui[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <div className="min-h-svh bg-navy font-sans text-ink">
      <Header
        name={profile.name}
        locale={locale}
        ui={copy}
        onLocaleChange={setLocale}
      />
      <main>
        <Hero profile={profile} ui={copy} />
        <Experience
          profile={profile}
          title={copy.experience}
          index={copy.experienceIndex}
        />
        <Skills
          profile={profile}
          title={copy.skills}
          index={copy.skillsIndex}
        />
        <Education
          profile={profile}
          title={copy.education}
          index={copy.educationIndex}
        />
        <Contact profile={profile} ui={copy} />
      </main>
      <Footer name={profile.name} />
    </div>
  );
}

export default App;
