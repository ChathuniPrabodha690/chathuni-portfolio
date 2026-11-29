export interface SiteSettings {
  full_name: string;
  tagline: string;
  role_badge: string;
  location_label: string;
  address_locality?: string | null;
  address_region?: string | null;
  address_country: string;
  email: string;
  linkedin_url?: string | null;
  github_url?: string | null;
  scholar_url?: string | null;
  portrait_url?: string | null;
}

export function getSiteUrl() {
  return (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
    /\/$/,
    ""
  );
}

export function buildPersonJsonLd(settings?: Partial<SiteSettings> | null) {
  const siteUrl = getSiteUrl();
  const sameAs = [
    settings?.linkedin_url || "https://www.linkedin.com/in/chathuni-prabodha",
    settings?.github_url,
    settings?.scholar_url,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings?.full_name || "Chathuni Prabodha",
    url: siteUrl,
    image: settings?.portrait_url || undefined,
    jobTitle: "Digital Marketing Executive & IT Support",
    description:
      settings?.tagline || "Tech Mind. Creative Eye. Leader's Heart.",
    worksFor: {
      "@type": "Organization",
      name: "Deep Tec Engineering Pvt Ltd",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Rajarata University of Sri Lanka",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: settings?.address_locality || undefined,
      addressRegion: settings?.address_region || undefined,
      addressCountry: settings?.address_country || "LK",
    },
    sameAs,
  };
}

export function buildArticleJsonLd(post: {
  title: string;
  slug: string;
  meta_description: string;
  cover_image_url?: string | null;
  published_at?: string | null;
  updated_at?: string | null;
}) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.meta_description,
    image: post.cover_image_url || undefined,
    datePublished: post.published_at || post.updated_at || undefined,
    dateModified: post.updated_at || post.published_at || undefined,
    mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Chathuni Prabodha",
      url: siteUrl,
    },
  };
}