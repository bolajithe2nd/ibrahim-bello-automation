export interface SocialLink {
  label: string;
  href: string;
}

export const siteConfig = {
  name: "Ibrahim Bello",
  brand: "IBRAHIM",
  title: "AI Automation Engineer",
  email: "bellobolajithe2nd@gmail.com",
  phone: "+2348151323574",
  location: "Lagos, Nigeria",
  availability: "Available for work",
  socialLinks: [
    { label: "GitHub", href: "https://github.com/bolajithe2nd" },
    { label: "Email", href: "mailto:bellobolajithe2nd@gmail.com" },
    { label: "Call", href: "tel:+2348151323574" },
  ] satisfies SocialLink[],
  footerYear: "2026",
};
