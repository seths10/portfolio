export const siteConfig = {
  name: "Seth Addo",
  url: "https://www.sethaddo.com",
  description:
    "Field notes from Seth Addo, software engineer and co-founder in Ghana. AI for schools, research tools, connected devices and developer communities.",
  links: {
    linkedin: "https://www.linkedin.com/in/seth-addo-034327190/",
    daily: "https://app.daily.dev/set_addo",
    blog: "https://dev.to/seths10",
    twitter: "https://x.com/set_addo",
    github: "https://github.com/seths10",
  },
};

export const pages = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/academics", label: "Academics" },
  { href: "/open-source", label: "Open source" },
  { href: "/memo", label: "Community" },
];

export function pageMetadata(path: string, title: string, description: string) {
  const fullTitle = path === "/" ? title : `${title} | Seth Addo`;
  const image = `${siteConfig.url}/share`;
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      url: path,
      title: fullTitle,
      description,
      siteName: "Seth Addo · Field notes",
      images: [{ url: image, width: 1200, height: 630, alt: "Seth Addo, software engineer and co-founder" }],
    },
    twitter: { card: "summary_large_image" as const, title: fullTitle, description, images: [image] },
  };
}
