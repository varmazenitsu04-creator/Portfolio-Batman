import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { person, projects, site, skillGroups } from "@/lib/content";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["400", "500", "700"],
});

const description = person.heroDescription;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${person.name} — ${person.role}`,
    template: `%s · ${person.name}`,
  },
  description,
  applicationName: `${person.name} Portfolio`,
  authors: [{ name: person.name, url: site.url }],
  creator: person.name,
  publisher: person.name,
  keywords: [
    "Harshith Varma",
    "game developer",
    "level designer",
    "Unity developer",
    "Unreal Engine developer",
    "Roblox Studio developer",
    "gameplay programmer",
    "game design portfolio",
    "C# game developer",
    "AI systems",
    "game developer Hyderabad",
    "game developer India",
    ...projects.map((p) => p.title),
    ...skillGroups.flatMap((g) => g.items),
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: `${person.name} — ${person.role}`,
    title: `${person.name} — ${person.role}`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.name} — ${person.role}`,
    description,
    creator: "@harshithvarma",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: person.name,
      jobTitle: person.role,
      description: person.intro,
      email: `mailto:${person.email}`,
      telephone: person.phone,
      url: site.url,
      image: `${site.url}/harshith-varma.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: [person.github, person.linkedin],
      knowsAbout: skillGroups.flatMap((g) => g.items),
      seeks: {
        "@type": "Demand",
        name: person.careerGoal,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: `${person.name} — ${person.role}`,
      description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "ItemList",
      "@id": `${site.url}/#projects`,
      name: "Featured game projects",
      itemListElement: projects.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          genre: project.kind,
          keywords: project.tech.join(", "),
          author: { "@id": `${site.url}/#person` },
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
