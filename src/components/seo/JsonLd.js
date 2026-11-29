import { siteConfig } from "@/data/site";

export function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        description: siteConfig.description,
        email: `mailto:${siteConfig.email}`,
        url: siteConfig.url,
        address: {
          "@type": "PostalAddress",
          addressRegion: siteConfig.location.region,
          addressCountry: siteConfig.location.country,
        },
        hasCredential: {
          "@type": "EducationalOccupationalCredential",
          name: siteConfig.education.degree,
          credentialCategory: "degree",
          datePublished: siteConfig.education.graduationYear,
        },
        knowsAbout: [
          "HTML",
          "CSS",
          "JavaScript",
          "React.js",
          "Next.js",
          "Tailwind CSS",
          "Node.js",
          "MongoDB",
          "Supabase",
          "PostgreSQL",
          "SQL",
          "GSAP",
          "ScrollTrigger",
          "Framer Motion",
        ],
        sameAs: [
          siteConfig.links.github,
          siteConfig.links.linkedin,
          siteConfig.links.legacyPortfolio,
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: `${siteConfig.name} — ${siteConfig.role}`,
        description: siteConfig.description,
        inLanguage: "en-IN",
        author: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
