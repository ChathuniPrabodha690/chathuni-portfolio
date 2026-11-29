import { createClient } from "@/lib/supabase/server";
import { buildPersonJsonLd, type SiteSettings } from "@/lib/seo";
import PortfolioClient from "@/components/PortfolioClient";

export const revalidate = 30;

export default async function HomePage() {
  const supabase = await createClient();

  const [sRes, mRes, expRes, leadRes, pRes, cRes, eRes, bRes] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", 1).single(),
    supabase
      .from("moments")
      .select("id, image_url, alt_text, is_active")
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(50),
    supabase.from("experiences").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
    supabase.from("leadership_roles").select("*").order("sort_order", { ascending: true }).order("created_at", { ascending: false }),
    supabase.from("projects").select("*").order("created_at", { ascending: false }),
    supabase.from("certificates").select("*").order("created_at", { ascending: false }),
    supabase.from("events").select("*").order("created_at", { ascending: false }),
    supabase
      .from("blog_posts")
      .select("id, slug, category, title, excerpt, read_time, cover_image_url, alt_text, video_url, external_link, published_at")
      .eq("status", "published")
      .order("created_at", { ascending: false }),
  ]);

  const rawSettings = sRes.data || {};
  const settings: SiteSettings & { cms_content?: Record<string, unknown> } = {
    full_name: rawSettings.full_name || "Chathuni Prabodha",
    tagline: rawSettings.tagline || "Tech Mind. Creative Eye. Leader's Heart.",
    role_badge: rawSettings.role_badge || "Deep Tec Engineering · Digital Marketing & IT Support",
    location_label: rawSettings.location_label || "Sri Lanka",
    address_country: rawSettings.address_country || "LK",
    email: rawSettings.email || "Chathuprabodha690@gmail.com",
    linkedin_url: rawSettings.linkedin_url || "https://www.linkedin.com/in/chathuni-prabodha",
    github_url: rawSettings.github_url || "",
    scholar_url: rawSettings.scholar_url || "",
    portrait_url: rawSettings.portrait_url || "",
    cms_content: rawSettings.cms_content || {},
  };

  const personJsonLd = buildPersonJsonLd(settings);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <PortfolioClient
        settings={settings}
        moments={mRes.data || []}
        experiences={expRes.data || []}
        leadershipRoles={leadRes.data || []}
        projects={pRes.data || []}
        certificates={cRes.data || []}
        events={eRes.data || []}
        blogs={bRes.data || []}
      />
    </>
  );
}