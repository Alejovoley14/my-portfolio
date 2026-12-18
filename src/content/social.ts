export type SocialId = "x" | "instagram" | "linkedin";

export type SocialLink = {
  id: SocialId;
  label: string;
  href: string;
};

export const socialLinks: SocialLink[] = [
  { id: "x", label: "X", href: "" },
  { id: "instagram", label: "Instagram", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "" },
];
