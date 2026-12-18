export type Locale = "es" | "en";

export type ExperienceStage = {
  title: string;
  period: string;
  points: string[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  points: string[];
  stages?: ExperienceStage[];
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type EducationItem = {
  title: string;
  institution: string;
  period: string;
  average: string;
};

export type Profile = {
  name: string;
  headline: string;
  location: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationItem[];
};
