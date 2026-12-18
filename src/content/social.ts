export type SocialId = "x" | "instagram" | "linkedin";

export type SocialLink = {
  id: SocialId;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { id: "x", label: "X", href: "https://x.com/AlejoVoley_" },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/alejovoley_/",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/alejo-martinez-451379184/",
  },
];
