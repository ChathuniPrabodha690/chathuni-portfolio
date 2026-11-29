"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import {
  Images,
  Briefcase,
  BadgeCheck,
  CalendarDays,
  PenTool,
  Inbox,
  Settings,
  FileEdit,
  Award,
  Building2,
  LogOut,
  Trash2,
  UploadCloud,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

type TabId =
  | "moments"
  | "experience"
  | "leadership"
  | "projects"
  | "certificates"
  | "events"
  | "blog"
  | "content"
  | "inbox"
  | "settings";

interface MomentRow {
  id: string;
  image_url: string;
  alt_text: string;
  is_active: boolean;
}

interface ExperienceRow {
  id: string;
  role_title: string;
  company: string;
  period: string;
  is_current: boolean;
  summary: string;
  image_url: string | null;
}

interface LeadershipRow {
  id: string;
  period: string;
  role: string;
  organization: string;
  tag: string;
  details: string[];
  image_url: string | null;
}

interface ProjectRow {
  id: string;
  slug: string;
  category: "tech" | "creative";
  badge: string;
  title: string;
  summary: string;
  problem?: string | null;
  approach?: string | null;
  outcome?: string | null;
  tools: string[];
  image_url: string | null;
  live_url?: string | null;
  github_url?: string | null;
  publication_url?: string | null;
}

interface CertRow {
  id: string;
  category: string;
  title: string;
  issuer: string;
  year: string;
  credential_url?: string | null;
  image_url?: string | null;
  proof_url?: string | null;
  video_url?: string | null;
}

interface EventRow {
  id: string;
  role_type: "facilitator" | "organizer" | "delegate";
  role_label: string;
  title: string;
  organization: string;
  year: string;
  note: string | null;
  proof_url?: string | null;
}

interface BlogRow {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  meta_description: string;
  alt_text: string;
  read_time: string;
  cover_image_url?: string | null;
  video_url?: string | null;
  external_link?: string | null;
  status: "draft" | "published";
}

interface MessageRow {
  id: string;
  sender_name: string;
  sender_email: string;
  message: string;
  is_read: boolean;
}

export default function AdminStudioPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [tab, setTab] = useState<TabId>("moments");
  const [toast, setToast] = useState("");
  const [busy, setBusy] = useState(false);

  const [moments, setMoments] = useState<MomentRow[]>([]);
  const [experiences, setExperiences] = useState<ExperienceRow[]>([]);
  const [leadership, setLeadership] = useState<LeadershipRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [certs, setCerts] = useState<CertRow[]>([]);
  const [events, setEvents] = useState<EventRow[]>([]);
  const [blogs, setBlogs] = useState<BlogRow[]>([]);
  const [messages, setMessages] = useState<MessageRow[]>([]);

  const [settings, setSettings] = useState({
    full_name: "Chathuni Prabodha",
    tagline: "Tech Mind. Creative Eye. Leader's Heart.",
    role_badge: "Deep Tec Engineering · Digital Marketing & IT Support",
    location_label: "Sri Lanka",
    address_country: "LK",
    email: "Chathuprabodha690@gmail.com",
    linkedin_url: "https://www.linkedin.com/in/chathuni-prabodha",
    github_url: "",
    portrait_url: "",
  });

  const [cmsForm, setCmsForm] = useState({
    nav_subtitle: "Tech · Creative · Leadership",
    hero_gpa_badge: "GPA 3.44",
    role_bio_tech:
      "From building a full-stack HRIS in React, PHP & MySQL to coordinating deeptecpumps.com and WhatsApp inquiry automation, I design practical systems that solve real business bottlenecks.",
    role_bio_creative:
      "I turn technical engineering products — solar energy, smart agriculture, and water pumps — into clear visual catalogues, 11.11 Meta Ad campaigns, and brand stories backed by analytics.",
    role_bio_leadership:
      "As VP Finance & Legal at AIESEC in Rajarata, conference facilitator, and university sports champion, I lead cross-functional teams with transparent governance and measurable impact.",
    projects_heading: "Featured Case Studies",
    leadership_heading: "Leading Teams, Delivering Results.",
    leadership_subtitle: "Swipe through my leadership milestones across AIESEC, university governance, and national events.",
    certs_heading: "Certificates & Online Courses",
    events_heading: "Events, Workshops & Conferences",
    blog_heading: "Connecting the Dots",
    contact_subtitle: "Open to digital marketing, business analysis, Information Systems, and creative strategy collaborations.",
    hero_bio:
      "Information Systems honors graduate, Digital Marketing Executive & IT Support at Deep Tec Engineering, and former AIESEC VP Finance & Legal — bridging business, technology, and people.",
    marquee_text:
      "Business · Technology · People\nInformation Systems (Hons)\nDigital Marketing Executive\nAIESEC VP Finance & Legal\nReact · PHP · MySQL · Power BI\nAPLS 2024 & NLDS 2024 Finance Awardee",
    bento_heading: "Where Systems, Stories & Strategy Meet.",
    current_role_images: [] as string[],
    finance_margin: "65.45%",
    finance_equity: "932.05%",
    finance_cash: "15.65 mo",
    finance_debt: "0%",
    finance_awards_text:
      "APLS 2024 (Hong Kong): Shape the Future Finance Award\nNLDS 2024: Acting Sustainably Finance Award\nNATCON 2025: Finance Award Nominee",
    edu_gpa: "GPA 3.44 · Dean's List",
    edu_title: "BSc (Hons) in Information Systems",
    edu_desc: "Rajarata University of Sri Lanka (2021–2025) · Second-Class Upper Division.",
    recognitions_text:
      "NLDS 2024: Best Performing Official Expansion\nDeep Tec Night 2025: Content Creation Excellence\nRajarata University: Dean's List Honor",
    sports_title: "Sports & Community",
    sports_desc:
      "Inter-Faculty Champion in Carrom (2024) & Elle (2023), Inter-University Games Elle Team (2022), and STEMUP Education Foundation volunteer.",
    skills_tech: "React · Next.js · HTML/CSS/JS · PHP · MySQL · Power BI · SPSS · Excel",
    skills_creative: "Meta Ads Manager · Google Analytics · Canva · Product Catalogues · SEO",
    skills_leadership: "Finance & Legal · Project Management · Trello · Event Ops · Facilitation",
    contact_heading: "Let's build something remarkable.",
  });

  // Experience form
  const [editingExpId, setEditingExpId] = useState<string | null>(null);
  const [expForm, setExpForm] = useState({
    role_title: "",
    company: "",
    period: "",
    is_current: false,
    summary: "",
    image_url: "",
  });

  // Leadership form
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [leadForm, setLeadForm] = useState({
    role: "",
    organization: "",
    period: "",
    tag: "Leadership",
    details_text: "",
    image_url: "",
  });

  // Project form
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [pForm, setPForm] = useState({
    title: "",
    category: "tech" as "tech" | "creative",
    badge: "",
    tools: "",
    summary: "",
    problem: "",
    approach: "",
    outcome: "",
    live_url: "",
    github_url: "",
    publication_url: "",
    image_url: "",
  });

  // Cert form
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [cForm, setCForm] = useState({
    title: "",
    issuer: "",
    year: "2025",
    category: "IT & Data",
    credential_url: "",
    video_url: "",
    image_url: "",
    proof_url: "",
  });

  // Event form
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eForm, setEForm] = useState({
    title: "",
    organization: "",
    year: "2025",
    role_type: "facilitator" as "facilitator" | "organizer" | "delegate",
    note: "",
    proof_url: "",
  });

  // Blog form (with Cover Image, Video URL, External Link)
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);
  const [bForm, setBForm] = useState({
    title: "",
    slug: "",
    category: "Tech & IS",
    read_time: "4 min read",
    excerpt: "",
    content: "",
    meta_description: "",
    alt_text: "",
    cover_image_url: "",
    video_url: "",
    external_link: "",
    status: "published" as "draft" | "published",
  });

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  };

  const loadAll = useCallback(async () => {
    const [mRes, expRes, leadRes, pRes, cRes, eRes, bRes, msgRes, sRes] = await Promise.all([
      supabase.from("moments").select("*").order("created_at", { ascending: false }),
      supabase.from("experiences").select("*").order("created_at", { ascending: false }),
      supabase.from("leadership_roles").select("*").order("created_at", { ascending: false }),
      supabase.from("projects").select("*").order("created_at", { ascending: false }),
      supabase.from("certificates").select("*").order("created_at", { ascending: false }),
      supabase.from("events").select("*").order("created_at", { ascending: false }),
      supabase.from("blog_posts").select("*").order("created_at", { ascending: false }),
      supabase.from("messages").select("*").order("created_at", { ascending: false }),
      supabase.from("site_settings").select("*").eq("id", 1).single(),
    ]);

    if (mRes.data) setMoments(mRes.data);
    if (expRes.data) setExperiences(expRes.data);
    if (leadRes.data) setLeadership(leadRes.data);
    if (pRes.data) setProjects(pRes.data);
    if (cRes.data) setCerts(cRes.data);
    if (eRes.data) setEvents(eRes.data);
    if (bRes.data) setBlogs(bRes.data);
    if (msgRes.data) setMessages(msgRes.data);
    if (sRes.data) {
      setSettings({
        full_name: sRes.data.full_name || "",
        tagline: sRes.data.tagline || "",
        role_badge: sRes.data.role_badge || "",
        location_label: sRes.data.location_label || "Sri Lanka",
        address_country: sRes.data.address_country || "LK",
        email: sRes.data.email || "",
        linkedin_url: sRes.data.linkedin_url || "",
        github_url: sRes.data.github_url || "",
        portrait_url: sRes.data.portrait_url || "",
      });
      const c = sRes.data.cms_content || {};
      setCmsForm((prev) => ({
        ...prev,
        ...c,
        marquee_text: Array.isArray(c.marquee_items) ? c.marquee_items.join("\n") : prev.marquee_text,
        finance_awards_text: Array.isArray(c.finance_awards) ? c.finance_awards.join("\n") : prev.finance_awards_text,
        recognitions_text: Array.isArray(c.recognitions) ? c.recognitions.join("\n") : prev.recognitions_text,
        current_role_images: Array.isArray(c.current_role_images) ? c.current_role_images : [],
      }));
    }
  }, [supabase]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  async function uploadToBucket(bucket: "hero-moments" | "portfolio-media", file: File) {
    const ext = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from(bucket).upload(fileName, file);
    if (error) throw error;
    const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function handleMomentsUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    const batch = files.slice(0, Math.max(0, 50 - moments.length));
    if (!batch.length) return notify("Maximum 50 photos reached.");
    setBusy(true);
    try {
      for (const f of batch) {
        const image_url = await uploadToBucket("hero-moments", f);
        const alt_text = f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") || "Moment";
        const { error } = await supabase.from("moments").insert({ image_url, alt_text, is_active: true });
        if (error) throw error;
      }
      notify(`Saved ${batch.length} moment photo(s)!`);
      await loadAll();
    } catch (err) {
      notify(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  async function handleAddExperience(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    if (expForm.is_current) {
      await supabase.from("experiences").update({ is_current: false }).eq("is_current", true);
    }
    const rec = { ...expForm, image_url: expForm.image_url || null };
    const { error } = editingExpId
      ? await supabase.from("experiences").update(rec).eq("id", editingExpId)
      : await supabase.from("experiences").insert(rec);
    setBusy(false);
    if (error) return notify(error.message);
    setEditingExpId(null);
    setExpForm({ role_title: "", company: "", period: "", is_current: false, summary: "", image_url: "" });
    notify(editingExpId ? "Experience updated!" : "Work experience added!");
    loadAll();
  }

  async function handleAddLeadership(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const details = leadForm.details_text.split("\n").map((s) => s.trim()).filter(Boolean);
    const rec = { role: leadForm.role, organization: leadForm.organization, period: leadForm.period, tag: leadForm.tag, details, image_url: leadForm.image_url || null };
    const { error } = editingLeadId
      ? await supabase.from("leadership_roles").update(rec).eq("id", editingLeadId)
      : await supabase.from("leadership_roles").insert(rec);
    setBusy(false);
    if (error) return notify(error.message);
    setEditingLeadId(null);
    setLeadForm({ role: "", organization: "", period: "", tag: "Leadership", details_text: "", image_url: "" });
    notify(editingLeadId ? "Leadership card updated!" : "Leadership card added!");
    loadAll();
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const slug = pForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const record = {
      category: pForm.category,
      badge: pForm.badge,
      title: pForm.title,
      summary: pForm.summary,
      problem: pForm.problem || null,
      approach: pForm.approach || null,
      outcome: pForm.outcome || null,
      tools: pForm.tools.split(",").map((t) => t.trim()).filter(Boolean),
      image_url: pForm.image_url || null,
      live_url: pForm.live_url || null,
      github_url: pForm.github_url || null,
      publication_url: pForm.publication_url || null,
      alt_text: pForm.title,
      meta_description: pForm.summary.slice(0, 155),
    };
    const res = editingProjectId
      ? await supabase.from("projects").update(record).eq("id", editingProjectId)
      : await supabase.from("projects").insert({ ...record, slug: `${slug}-${Date.now().toString().slice(-4)}` });
    setBusy(false);
    if (res.error) return notify(res.error.message);
    setEditingProjectId(null);
    setPForm({ title: "", category: "tech", badge: "", tools: "", summary: "", problem: "", approach: "", outcome: "", live_url: "", github_url: "", publication_url: "", image_url: "" });
    notify(editingProjectId ? "Project updated!" : "Project added!");
    loadAll();
  }

  async function handleAddCert(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const rec = { ...cForm, credential_url: cForm.credential_url || null, video_url: cForm.video_url || null, image_url: cForm.image_url || null, proof_url: cForm.proof_url || null };
    const { error } = editingCertId
      ? await supabase.from("certificates").update(rec).eq("id", editingCertId)
      : await supabase.from("certificates").insert(rec);
    setBusy(false);
    if (error) return notify(error.message);
    setEditingCertId(null);
    setCForm({ title: "", issuer: "", year: "2025", category: "IT & Data", credential_url: "", video_url: "", image_url: "", proof_url: "" });
    notify(editingCertId ? "Certificate updated!" : "Certificate saved!");
    loadAll();
  }

  async function handleAddEvent(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const map = { facilitator: "Facilitator", organizer: "Organizer / Coordinator", delegate: "Delegate & Participant" };
    const rec = { ...eForm, role_label: map[eForm.role_type], note: eForm.note || null, proof_url: eForm.proof_url || null };
    const { error } = editingEventId
      ? await supabase.from("events").update(rec).eq("id", editingEventId)
      : await supabase.from("events").insert(rec);
    setBusy(false);
    if (error) return notify(error.message);
    setEditingEventId(null);
    setEForm({ title: "", organization: "", year: "2025", role_type: "facilitator", note: "", proof_url: "" });
    notify(editingEventId ? "Event updated!" : "Event saved!");
    loadAll();
  }

  async function handleSaveBlog(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const cleanSlug = bForm.slug.trim() || bForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const record = {
      ...bForm,
      slug: cleanSlug,
      meta_title: bForm.title,
      cover_image_url: bForm.cover_image_url || null,
      video_url: bForm.video_url || null,
      external_link: bForm.external_link || null,
      published_at: bForm.status === "published" ? new Date().toISOString() : null,
    };
    const res = editingBlogId
      ? await supabase.from("blog_posts").update(record).eq("id", editingBlogId)
      : await supabase.from("blog_posts").insert(record);
    setBusy(false);
    if (res.error) return notify(res.error.message);
    setEditingBlogId(null);
    setBForm({ title: "", slug: "", category: "Tech & IS", read_time: "4 min read", excerpt: "", content: "", meta_description: "", alt_text: "", cover_image_url: "", video_url: "", external_link: "", status: "published" });
    notify(editingBlogId ? "Article updated!" : "Article published!");
    loadAll();
  }

  async function handleSaveCmsContent(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const payload = {
      ...cmsForm,
      marquee_items: cmsForm.marquee_text.split("\n").map((s) => s.trim()).filter(Boolean),
      finance_awards: cmsForm.finance_awards_text.split("\n").map((s) => s.trim()).filter(Boolean),
      recognitions: cmsForm.recognitions_text.split("\n").map((s) => s.trim()).filter(Boolean),
    };
    const { error } = await supabase.from("site_settings").update({ cms_content: payload, updated_at: new Date().toISOString() }).eq("id", 1);
    setBusy(false);
    notify(error ? error.message : "Page text, figures & slideshows saved!");
  }

  async function handleSaveSettings(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from("site_settings").update({ ...settings, updated_at: new Date().toISOString() }).eq("id", 1);
    setBusy(false);
    notify(error ? error.message : "Brand, GitHub & SEO settings saved!");
  }

  const navItems: { id: TabId; label: string; count?: string; icon: React.ReactNode }[] = [
    { id: "moments", label: "Hero Moments", count: `${moments.length}/50`, icon: <Images className="w-4 h-4" /> },
    { id: "experience", label: "Work Experience", count: String(experiences.length), icon: <Building2 className="w-4 h-4" /> },
    { id: "leadership", label: "Leadership Cards", count: String(leadership.length), icon: <Award className="w-4 h-4" /> },
    { id: "projects", label: "Projects", count: String(projects.length), icon: <Briefcase className="w-4 h-4" /> },
    { id: "certificates", label: "Certificates", count: String(certs.length), icon: <BadgeCheck className="w-4 h-4" /> },
    { id: "events", label: "Events", count: String(events.length), icon: <CalendarDays className="w-4 h-4" /> },
    { id: "blog", label: "Field Notes (Blog)", count: String(blogs.length), icon: <PenTool className="w-4 h-4" /> },
    { id: "content", label: "Page Text & Slides", icon: <FileEdit className="w-4 h-4" /> },
    { id: "inbox", label: "Inbox", count: String(messages.filter((m) => !m.is_read).length), icon: <Inbox className="w-4 h-4" /> },
    { id: "settings", label: "SEO & Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f4f1ea] text-slate-900">
      <aside className="lg:w-64 bg-[#0a0d14] text-white p-5 flex flex-col justify-between gap-5 shrink-0">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            {settings.portrait_url ? (
              <img src={settings.portrait_url} alt="CP" className="w-9 h-9 rounded-full object-cover border-2 border-amber-400" />
            ) : (
              <span className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold text-sm">CP</span>
            )}
            <div>
              <p className="font-bold text-sm">Admin Studio</p>
              <p className="font-mono text-[10px] text-teal-300 uppercase">Full CMS · Live</p>
            </div>
          </div>

          <Link href="/" target="_blank" className="w-full py-2 px-3 rounded-xl bg-teal-500/20 border border-teal-400/40 text-teal-200 hover:bg-teal-500/30 text-xs font-bold inline-flex items-center justify-center gap-2">
            <ExternalLink className="w-3.5 h-3.5" />
            View Public Portfolio ↗
          </Link>

          <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-medium shrink-0 transition ${
                  tab === item.id ? "bg-amber-400/20 text-amber-300 border border-amber-400/40" : "text-slate-300 hover:bg-white/10"
                }`}
              >
                <span className="flex items-center gap-2">{item.icon}{item.label}</span>
                {item.count && <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-white/10">{item.count}</span>}
              </button>
            ))}
          </nav>
        </div>

        <button
          onClick={async () => {
            await supabase.auth.signOut();
            router.push("/login");
            router.refresh();
          }}
          className="w-full py-2 px-3 rounded-xl border border-white/15 text-xs font-semibold text-slate-300 hover:bg-rose-500/20 inline-flex items-center justify-center gap-2"
        >
          <LogOut className="w-3.5 h-3.5" />Sign Out
        </button>
      </aside>

      <main className="flex-1 p-5 sm:p-8 max-w-5xl w-full mx-auto space-y-6">
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-[#0a0d14] text-white border border-amber-400/50 shadow-xl text-xs sm:text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-amber-400" />
            <span>{toast}</span>
          </div>
        )}

        {/* MOMENTS */}
        {tab === "moments" && (
          <section className="space-y-5">
            <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="text-xl font-extrabold">Hero Moments Wall ({moments.length} / 50)</h1>
                <p className="text-xs text-slate-500">Upload up to 50 photos — they animate brightly behind your hero.</p>
              </div>
              <label className="cursor-pointer inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950">
                <UploadCloud className="w-4 h-4" />
                <span>{busy ? "Uploading..." : "Upload Moment Photos"}</span>
                <input type="file" accept="image/*" multiple onChange={handleMomentsUpload} disabled={busy} className="hidden" />
              </label>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {moments.map((m) => (
                <div key={m.id} className="rounded-2xl bg-white overflow-hidden border border-slate-200 shadow-sm">
                  <img src={m.image_url} alt={m.alt_text} className="w-full h-36 object-cover" />
                  <div className="p-3 space-y-2">
                    <p className="text-xs font-semibold truncate">{m.alt_text}</p>
                    <div className="flex justify-between gap-2">
                      <button onClick={async () => { await supabase.from("moments").update({ is_active: !m.is_active }).eq("id", m.id); loadAll(); }} className="flex-1 py-1 rounded-lg text-[11px] font-semibold border border-slate-300">
                        {m.is_active ? "Live (Hide)" : "Hidden"}
                      </button>
                      <button onClick={async () => { await supabase.from("moments").delete().eq("id", m.id); loadAll(); }} className="p-1.5 text-rose-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* FUTURE-PROOF WORK EXPERIENCE */}
        {tab === "experience" && (
          <section className="space-y-6">
            <form onSubmit={handleAddExperience} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">Add Job / Work Experience (Current or Future)</h1>
              <div className="grid sm:grid-cols-3 gap-3">
                <input required placeholder="Job Title" value={expForm.role_title} onChange={(e) => setExpForm({ ...expForm, role_title: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Company Name" value={expForm.company} onChange={(e) => setExpForm({ ...expForm, company: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Period (e.g. Jan 2027 – Present)" value={expForm.period} onChange={(e) => setExpForm({ ...expForm, period: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <textarea required rows={2} placeholder="Key responsibilities & impact..." value={expForm.summary} onChange={(e) => setExpForm({ ...expForm, summary: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                  <input type="checkbox" checked={expForm.is_current} onChange={(e) => setExpForm({ ...expForm, is_current: e.target.checked })} />
                  Set as Main Current Role (Featured Big Card)
                </label>
                <label className="cursor-pointer px-3.5 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {expForm.image_url ? "Photo Ready ✓" : "+ Upload Role Photo"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    setBusy(true);
                    const url = await uploadToBucket("portfolio-media", f);
                    setExpForm((prev) => ({ ...prev, image_url: url }));
                    setBusy(false);
                    notify("Role photo uploaded!");
                  }} />
                </label>
                <button disabled={busy} className="px-6 py-2.5 rounded-full text-sm font-bold bg-slate-950 text-white">Save Experience</button>
              </div>
            </form>

            <div className="space-y-3">
              {experiences.map((exp) => (
                <div key={exp.id} className="rounded-2xl bg-white p-5 border border-slate-200 flex justify-between items-center gap-3">
                  <div>
                    {exp.is_current && <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 font-bold mr-2">CURRENT ROLE</span>}
                    <span className="font-mono text-xs text-teal-700">{exp.period}</span>
                    <h3 className="font-bold text-base mt-0.5">{exp.role_title} — {exp.company}</h3>
                    <p className="text-xs text-slate-600">{exp.summary}</p>
                  </div>
                  <div className="flex gap-1.5"><button onClick={() => { setEditingExpId(exp.id); setExpForm({ role_title: exp.role_title, company: exp.company, period: exp.period, is_current: exp.is_current, summary: exp.summary, image_url: exp.image_url || "" }); }} className="px-2.5 py-1 rounded-lg text-xs border border-slate-300">Edit</button><button onClick={async () => { await supabase.from("experiences").delete().eq("id", exp.id); loadAll(); }} className="text-rose-600 p-1.5"><Trash2 className="w-4 h-4" /></button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* LEADERSHIP AUTO-SWIPE CARDS */}
        {tab === "leadership" && (
          <section className="space-y-6">
            <form onSubmit={handleAddLeadership} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">Add Leadership Story Card (Auto-Swipe Carousel)</h1>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="Leadership Role" value={leadForm.role} onChange={(e) => setLeadForm({ ...leadForm, role: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Organization" value={leadForm.organization} onChange={(e) => setLeadForm({ ...leadForm, organization: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Period (e.g. Jan 2024 – Feb 2025)" value={leadForm.period} onChange={(e) => setLeadForm({ ...leadForm, period: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Tag (e.g. Governance & Finance)" value={leadForm.tag} onChange={(e) => setLeadForm({ ...leadForm, tag: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <textarea required rows={3} placeholder="Key highlights (1 bullet point per line)..." value={leadForm.details_text} onChange={(e) => setLeadForm({ ...leadForm, details_text: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <div className="flex flex-wrap items-center gap-3">
                <label className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {leadForm.image_url ? "Card Image Uploaded ✓" : "+ Upload Matching Card Image"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    setBusy(true);
                    const url = await uploadToBucket("portfolio-media", f);
                    setLeadForm((prev) => ({ ...prev, image_url: url }));
                    setBusy(false);
                    notify("Leadership card image uploaded!");
                  }} />
                </label>
                <button disabled={busy} className="px-6 py-2.5 rounded-full text-sm font-bold bg-indigo-600 text-white">Save Leadership Card</button>
              </div>
            </form>

            <div className="grid sm:grid-cols-2 gap-4">
              {leadership.map((l) => (
                <div key={l.id} className="rounded-2xl bg-white overflow-hidden border border-slate-200 flex flex-col">
                  {l.image_url && <img src={l.image_url} alt={l.role} className="w-full h-32 object-cover" />}
                  <div className="p-4 flex justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] text-indigo-700 font-bold">{l.tag} · {l.period}</p>
                      <h3 className="font-bold text-sm mt-0.5">{l.role}</h3>
                      <p className="text-xs text-slate-500">{l.organization}</p>
                    </div>
                    <div className="flex gap-1.5 h-fit"><button onClick={() => { setEditingLeadId(l.id); setLeadForm({ role: l.role, organization: l.organization, period: l.period, tag: l.tag, details_text: (l.details || []).join("\n"), image_url: l.image_url || "" }); }} className="px-2.5 py-1 rounded-lg text-xs border border-slate-300">Edit</button><button onClick={async () => { await supabase.from("leadership_roles").delete().eq("id", l.id); loadAll(); }} className="text-rose-600 p-1"><Trash2 className="w-4 h-4" /></button></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PROJECTS */}
        {tab === "projects" && (
          <section className="space-y-6">
            <form onSubmit={handleSaveProject} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">{editingProjectId ? "Edit Project" : "Add Project / Case Study"}</h1>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="Project Title" value={pForm.title} onChange={(e) => setPForm({ ...pForm, title: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <select value={pForm.category} onChange={(e) => setPForm({ ...pForm, category: e.target.value as "tech" | "creative" })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
                  <option value="tech">Tech &amp; IT</option>
                  <option value="creative">Creative &amp; Marketing</option>
                </select>
                <input required placeholder="Badge" value={pForm.badge} onChange={(e) => setPForm({ ...pForm, badge: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Tools (comma-separated)" value={pForm.tools} onChange={(e) => setPForm({ ...pForm, tools: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              </div>
              <textarea required rows={2} placeholder="Short summary..." value={pForm.summary} onChange={(e) => setPForm({ ...pForm, summary: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <div className="grid sm:grid-cols-3 gap-3">
                <input placeholder="Live System URL" value={pForm.live_url} onChange={(e) => setPForm({ ...pForm, live_url: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                <input placeholder="GitHub Repo URL" value={pForm.github_url} onChange={(e) => setPForm({ ...pForm, github_url: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                <input placeholder="Publication URL" value={pForm.publication_url} onChange={(e) => setPForm({ ...pForm, publication_url: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {pForm.image_url ? "Image Ready ✓" : "+ Upload Cover Image"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    setBusy(true);
                    const url = await uploadToBucket("portfolio-media", f);
                    setPForm((prev) => ({ ...prev, image_url: url }));
                    setBusy(false);
                  }} />
                </label>
                <button disabled={busy} className="px-6 py-2.5 rounded-full text-sm font-bold bg-slate-950 text-white">{editingProjectId ? "Update" : "Save Project"}</button>
              </div>
            </form>
            <div className="grid sm:grid-cols-2 gap-4">
              {projects.map((p) => (
                <div key={p.id} className="rounded-2xl bg-white p-5 border border-slate-200 flex justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] text-teal-700 font-bold">{p.badge}</p>
                    <h3 className="font-bold text-sm">{p.title}</h3>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => { setEditingProjectId(p.id); setPForm({ title: p.title, category: p.category, badge: p.badge, tools: (p.tools || []).join(", "), summary: p.summary, problem: p.problem || "", approach: p.approach || "", outcome: p.outcome || "", live_url: p.live_url || "", github_url: p.github_url || "", publication_url: p.publication_url || "", image_url: p.image_url || "" }); }} className="px-2.5 py-1 rounded-lg text-xs border border-slate-300">Edit</button>
                    <button onClick={async () => { await supabase.from("projects").delete().eq("id", p.id); loadAll(); }} className="text-rose-600 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CERTIFICATES */}
        {tab === "certificates" && (
          <section className="space-y-6">
            <form onSubmit={handleAddCert} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">Add Certificate / Online Course / Award Proof</h1>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="Title" value={cForm.title} onChange={(e) => setCForm({ ...cForm, title: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Issuer" value={cForm.issuer} onChange={(e) => setCForm({ ...cForm, issuer: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Year" value={cForm.year} onChange={(e) => setCForm({ ...cForm, year: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <select value={cForm.category} onChange={(e) => setCForm({ ...cForm, category: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
                  <option>IT &amp; Data</option>
                  <option>Digital Marketing</option>
                  <option>Leadership &amp; Finance</option>
                </select>
                <input placeholder="Credential Verify URL" value={cForm.credential_url} onChange={(e) => setCForm({ ...cForm, credential_url: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
                <input placeholder="Award Video URL" value={cForm.video_url} onChange={(e) => setCForm({ ...cForm, video_url: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
              </div>
              <div className="flex flex-wrap gap-2">
                <label className="cursor-pointer px-3.5 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {cForm.image_url ? "Image Attached ✓" : "+ Upload Image"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setBusy(true); const url = await uploadToBucket("portfolio-media", f); setCForm((p) => ({ ...p, image_url: url })); setBusy(false); }} />
                </label>
                <label className="cursor-pointer px-3.5 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {cForm.proof_url ? "PDF/Video Attached ✓" : "+ Upload PDF / Video"}
                  <input type="file" accept=".pdf,video/*,image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setBusy(true); const url = await uploadToBucket("portfolio-media", f); setCForm((p) => ({ ...p, proof_url: url })); setBusy(false); }} />
                </label>
                <button disabled={busy} className="px-6 py-2 rounded-full text-sm font-bold bg-teal-600 text-white">Save Certificate</button>
              </div>
            </form>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certs.map((c) => (
                <div key={c.id} className="rounded-2xl bg-white p-4 border border-slate-200 flex justify-between gap-2">
                  <div><p className="font-mono text-[10px] text-teal-700 font-bold">{c.category} · {c.year}</p><h3 className="font-bold text-sm">{c.title}</h3></div>
                  <div className="flex gap-1.5 h-fit"><button onClick={() => { setEditingCertId(c.id); setCForm({ title: c.title, issuer: c.issuer, year: c.year, category: c.category, credential_url: c.credential_url || "", video_url: c.video_url || "", image_url: c.image_url || "", proof_url: c.proof_url || "" }); }} className="px-2.5 py-1 rounded-lg text-xs border border-slate-300">Edit</button><button onClick={async () => { await supabase.from("certificates").delete().eq("id", c.id); loadAll(); }} className="text-rose-600 p-1"><Trash2 className="w-4 h-4" /></button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* EVENTS */}
        {tab === "events" && (
          <section className="space-y-6">
            <form onSubmit={handleAddEvent} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">Add Event, Workshop or Conference</h1>
              <div className="grid sm:grid-cols-2 gap-3">
                <input required placeholder="Event Name" value={eForm.title} onChange={(e) => setEForm({ ...eForm, title: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Organization" value={eForm.organization} onChange={(e) => setEForm({ ...eForm, organization: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <input required placeholder="Year" value={eForm.year} onChange={(e) => setEForm({ ...eForm, year: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
                <select value={eForm.role_type} onChange={(e) => setEForm({ ...eForm, role_type: e.target.value as "facilitator" | "organizer" | "delegate" })} className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm">
                  <option value="facilitator">Facilitator</option>
                  <option value="organizer">Organizer / Coordinator</option>
                  <option value="delegate">Delegate &amp; Participant</option>
                </select>
              </div>
              <input placeholder="Highlight note" value={eForm.note} onChange={(e) => setEForm({ ...eForm, note: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <div className="flex flex-wrap items-center gap-3">
                <label className="cursor-pointer px-3.5 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {eForm.proof_url ? "Proof Attached ✓" : "+ Attach Proof (PDF / Photo)"}
                  <input type="file" accept=".pdf,image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setBusy(true); const url = await uploadToBucket("portfolio-media", f); setEForm((p) => ({ ...p, proof_url: url })); setBusy(false); }} />
                </label>
                <button disabled={busy} className="px-6 py-2 rounded-full text-sm font-bold bg-amber-400 text-slate-950">Save Event</button>
              </div>
            </form>
            <div className="space-y-2.5">
              {events.map((ev) => (
                <div key={ev.id} className="rounded-2xl bg-white p-4 border border-slate-200 flex justify-between items-center gap-2">
                  <div><p className="font-mono text-[10px] text-amber-700 font-bold">{ev.role_label} · {ev.year}</p><h3 className="font-bold text-sm">{ev.title}</h3></div>
                  <div className="flex gap-1.5"><button onClick={() => { setEditingEventId(ev.id); setEForm({ title: ev.title, organization: ev.organization, year: ev.year, role_type: ev.role_type, note: ev.note || "", proof_url: ev.proof_url || "" }); }} className="px-2.5 py-1 rounded-lg text-xs border border-slate-300">Edit</button><button onClick={async () => { await supabase.from("events").delete().eq("id", ev.id); loadAll(); }} className="text-rose-600 p-1"><Trash2 className="w-4 h-4" /></button></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BLOG STUDIO (WITH COVER IMAGE, VIDEO URL & EXTERNAL LINK) */}
        {tab === "blog" && (
          <section className="space-y-6">
            <form onSubmit={handleSaveBlog} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">{editingBlogId ? "Edit Article" : "Write Field Notes Article (Image, Video & Link Ready)"}</h1>
              <input required placeholder="Article Headline (H1)" value={bForm.title} onChange={(e) => setBForm({ ...bForm, title: e.target.value, slug: e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <div className="grid sm:grid-cols-3 gap-3">
                <input required placeholder="url-slug" value={bForm.slug} onChange={(e) => setBForm({ ...bForm, slug: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono" />
                <select value={bForm.category} onChange={(e) => setBForm({ ...bForm, category: e.target.value })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm">
                  <option>Tech &amp; IS</option>
                  <option>Marketing</option>
                  <option>Leadership</option>
                </select>
                <select value={bForm.status} onChange={(e) => setBForm({ ...bForm, status: e.target.value as "draft" | "published" })} className="px-3 py-2 rounded-xl border border-slate-300 text-sm">
                  <option value="published">Publish Now</option>
                  <option value="draft">Save Draft</option>
                </select>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <input placeholder="Video URL (YouTube / Drive / MP4 — optional)" value={bForm.video_url} onChange={(e) => setBForm({ ...bForm, video_url: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
                <input placeholder="External / LinkedIn Post Link (optional)" value={bForm.external_link} onChange={(e) => setBForm({ ...bForm, external_link: e.target.value })} className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold border border-slate-300">
                  {bForm.cover_image_url ? "Cover Image Attached ✓" : "+ Upload Article Cover Image"}
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    setBusy(true);
                    const url = await uploadToBucket("portfolio-media", f);
                    setBForm((prev) => ({ ...prev, cover_image_url: url }));
                    setBusy(false);
                    notify("Article cover image uploaded!");
                  }} />
                </label>
              </div>
              <input required maxLength={160} placeholder={`Meta Description (${bForm.meta_description.length}/160)`} value={bForm.meta_description} onChange={(e) => setBForm({ ...bForm, meta_description: e.target.value })} className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs" />
              <input required placeholder="Cover Image Alt Text" value={bForm.alt_text} onChange={(e) => setBForm({ ...bForm, alt_text: e.target.value })} className="w-full px-4 py-2 rounded-xl border border-slate-300 text-xs" />
              <input required placeholder="Short Excerpt" value={bForm.excerpt} onChange={(e) => setBForm({ ...bForm, excerpt: e.target.value })} className="w-full px-4 py-2 rounded-xl border border-slate-300 text-sm" />
              <textarea required rows={4} placeholder="Full article content..." value={bForm.content} onChange={(e) => setBForm({ ...bForm, content: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <button disabled={busy} className="px-6 py-2.5 rounded-full text-sm font-bold bg-slate-950 text-white">{editingBlogId ? "Update Article" : "Save Article"}</button>
            </form>
            <div className="space-y-2.5">
              {blogs.map((b) => (
                <div key={b.id} className="rounded-2xl bg-white p-4 border border-slate-200 flex justify-between items-center gap-3">
                  <div>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold">{b.status.toUpperCase()}</span>
                    <h3 className="font-bold text-sm mt-1">{b.title}</h3>
                  </div>
                  <div className="flex gap-1.5">
                    <button onClick={() => { setEditingBlogId(b.id); setBForm({ title: b.title, slug: b.slug, category: b.category, read_time: b.read_time, excerpt: b.excerpt, content: b.content, meta_description: b.meta_description, alt_text: b.alt_text, cover_image_url: b.cover_image_url || "", video_url: b.video_url || "", external_link: b.external_link || "", status: b.status }); }} className="px-3 py-1 rounded-lg text-xs border border-slate-300">Edit</button>
                    <button onClick={async () => { await supabase.from("blog_posts").delete().eq("id", b.id); loadAll(); }} className="text-rose-600 p-1"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* PAGE TEXT & SLIDES — EDIT EVERY SINGLE WORD, PARAGRAPH & FIGURE */}
        {tab === "content" && (
          <form onSubmit={handleSaveCmsContent} className="space-y-5">
            <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h1 className="text-xl font-extrabold">Hero, Role Switcher Paragraphs &amp; Yellow Bar</h1>
              <div className="grid sm:grid-cols-2 gap-3">
                <input value={cmsForm.nav_subtitle} onChange={(e) => setCmsForm({ ...cmsForm, nav_subtitle: e.target.value })} placeholder="Navbar Subtitle" className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono" />
                <input value={cmsForm.hero_gpa_badge} onChange={(e) => setCmsForm({ ...cmsForm, hero_gpa_badge: e.target.value })} placeholder="Hero GPA Badge" className="px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono" />
              </div>
              <label className="block text-xs font-bold text-slate-600">Role Switcher: All Sides Paragraph</label>
              <textarea rows={2} value={cmsForm.hero_bio} onChange={(e) => setCmsForm({ ...cmsForm, hero_bio: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <label className="block text-xs font-bold text-slate-600">Role Switcher: Tech &amp; IT Paragraph</label>
              <textarea rows={2} value={cmsForm.role_bio_tech} onChange={(e) => setCmsForm({ ...cmsForm, role_bio_tech: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <label className="block text-xs font-bold text-slate-600">Role Switcher: Creative &amp; Marketing Paragraph</label>
              <textarea rows={2} value={cmsForm.role_bio_creative} onChange={(e) => setCmsForm({ ...cmsForm, role_bio_creative: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <label className="block text-xs font-bold text-slate-600">Role Switcher: Leadership Paragraph</label>
              <textarea rows={2} value={cmsForm.role_bio_leadership} onChange={(e) => setCmsForm({ ...cmsForm, role_bio_leadership: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <label className="block text-xs font-bold text-slate-600">Yellow Marquee Bar Items (1 item per line)</label>
              <textarea rows={4} value={cmsForm.marquee_text} onChange={(e) => setCmsForm({ ...cmsForm, marquee_text: e.target.value })} className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-mono" />
            </div>

            <div className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3">
              <h2 className="font-extrabold text-base">Section Headings, AIESEC Figures, Education, Sports &amp; Skills</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <input value={cmsForm.bento_heading} onChange={(e) => setCmsForm({ ...cmsForm, bento_heading: e.target.value })} placeholder="01 Overview Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.projects_heading} onChange={(e) => setCmsForm({ ...cmsForm, projects_heading: e.target.value })} placeholder="02 Projects Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.leadership_heading} onChange={(e) => setCmsForm({ ...cmsForm, leadership_heading: e.target.value })} placeholder="03 Leadership Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.certs_heading} onChange={(e) => setCmsForm({ ...cmsForm, certs_heading: e.target.value })} placeholder="04 Certificates Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.events_heading} onChange={(e) => setCmsForm({ ...cmsForm, events_heading: e.target.value })} placeholder="05 Events Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.blog_heading} onChange={(e) => setCmsForm({ ...cmsForm, blog_heading: e.target.value })} placeholder="06 Blog Heading" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <label className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold bg-slate-950 text-white">
                  + Upload Current Role Slideshow Images ({cmsForm.current_role_images.length})
                  <input type="file" accept="image/*" multiple className="hidden" onChange={async (e) => {
                    const files = Array.from(e.target.files || []);
                    if (!files.length) return;
                    setBusy(true);
                    const urls: string[] = [];
                    for (const f of files) urls.push(await uploadToBucket("portfolio-media", f));
                    setCmsForm((p) => ({ ...p, current_role_images: [...p.current_role_images, ...urls] }));
                    setBusy(false);
                    notify("Slideshow photos ready — click Save!");
                  }} />
                </label>
                {cmsForm.current_role_images.length > 0 && (
                  <button type="button" onClick={() => setCmsForm({ ...cmsForm, current_role_images: [] })} className="text-xs text-rose-600 font-semibold">Clear Slides</button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <input value={cmsForm.finance_margin} onChange={(e) => setCmsForm({ ...cmsForm, finance_margin: e.target.value })} placeholder="Net Margin" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.finance_equity} onChange={(e) => setCmsForm({ ...cmsForm, finance_equity: e.target.value })} placeholder="Equity Growth" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.finance_cash} onChange={(e) => setCmsForm({ ...cmsForm, finance_cash: e.target.value })} placeholder="Cash Reserves" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.finance_debt} onChange={(e) => setCmsForm({ ...cmsForm, finance_debt: e.target.value })} placeholder="Debt Ratio" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              </div>
              <textarea rows={3} value={cmsForm.finance_awards_text} onChange={(e) => setCmsForm({ ...cmsForm, finance_awards_text: e.target.value })} placeholder="Finance Awards (1 per line)" className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
              <div className="grid sm:grid-cols-2 gap-3">
                <input value={cmsForm.edu_title} onChange={(e) => setCmsForm({ ...cmsForm, edu_title: e.target.value })} placeholder="Degree Title" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
                <input value={cmsForm.edu_gpa} onChange={(e) => setCmsForm({ ...cmsForm, edu_gpa: e.target.value })} placeholder="GPA Badge" className="px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              </div>
              <textarea rows={2} value={cmsForm.edu_desc} onChange={(e) => setCmsForm({ ...cmsForm, edu_desc: e.target.value })} placeholder="Education Description" className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <textarea rows={3} value={cmsForm.recognitions_text} onChange={(e) => setCmsForm({ ...cmsForm, recognitions_text: e.target.value })} placeholder="Recognitions (1 per line)" className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs" />
              <textarea rows={2} value={cmsForm.sports_desc} onChange={(e) => setCmsForm({ ...cmsForm, sports_desc: e.target.value })} placeholder="Sports & Community" className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <div className="grid sm:grid-cols-3 gap-3">
                <input value={cmsForm.skills_tech} onChange={(e) => setCmsForm({ ...cmsForm, skills_tech: e.target.value })} placeholder="Tech Skills" className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                <input value={cmsForm.skills_creative} onChange={(e) => setCmsForm({ ...cmsForm, skills_creative: e.target.value })} placeholder="Creative Skills" className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
                <input value={cmsForm.skills_leadership} onChange={(e) => setCmsForm({ ...cmsForm, skills_leadership: e.target.value })} placeholder="Leadership Skills" className="px-3 py-2 rounded-xl border border-slate-300 text-xs" />
              </div>
              <input value={cmsForm.contact_heading} onChange={(e) => setCmsForm({ ...cmsForm, contact_heading: e.target.value })} placeholder="Contact Heading" className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm" />
              <textarea rows={2} value={cmsForm.contact_subtitle} onChange={(e) => setCmsForm({ ...cmsForm, contact_subtitle: e.target.value })} placeholder="Contact Subtitle" className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm" />
              <button disabled={busy} className="px-6 py-3 rounded-full text-sm font-bold bg-teal-600 text-white hover:bg-teal-500">Save Every Page Text, Figure &amp; Slide</button>
            </div>
          </form>
        )}

        {/* INBOX */}
        {tab === "inbox" && (
          <section className="space-y-3">
            <h1 className="text-xl font-extrabold">Contact Inbox ({messages.length})</h1>
            {messages.map((m) => (
              <div key={m.id} className={`rounded-2xl bg-white p-5 border ${m.is_read ? "border-slate-200" : "border-amber-400"} space-y-2`}>
                <div className="flex justify-between">
                  <p className="font-bold text-sm">{m.sender_name} ({m.sender_email})</p>
                  <button onClick={async () => { await supabase.from("messages").delete().eq("id", m.id); loadAll(); }} className="text-rose-600"><Trash2 className="w-4 h-4" /></button>
                </div>
                <p className="text-sm text-slate-700">{m.message}</p>
              </div>
            ))}
          </section>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <form onSubmit={handleSaveSettings} className="rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-4">
            <h1 className="text-xl font-extrabold">Brand, Portrait, GitHub &amp; SEO Settings</h1>
            <div className="flex items-center gap-4">
              {settings.portrait_url ? (
                <img src={settings.portrait_url} alt="Portrait" className="w-16 h-16 rounded-2xl object-cover" />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-amber-400 flex items-center justify-center font-extrabold">CP</div>
              )}
              <label className="cursor-pointer px-4 py-2 rounded-full text-xs font-bold bg-slate-950 text-white">
                Upload Hero &amp; Navbar Portrait
                <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  setBusy(true);
                  const url = await uploadToBucket("portfolio-media", f);
                  setSettings((p) => ({ ...p, portrait_url: url }));
                  await supabase.from("site_settings").update({ portrait_url: url }).eq("id", 1);
                  setBusy(false);
                  notify("Portrait saved!");
                }} />
              </label>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <input value={settings.full_name} onChange={(e) => setSettings({ ...settings, full_name: e.target.value })} placeholder="Full Name" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <input value={settings.tagline} onChange={(e) => setSettings({ ...settings, tagline: e.target.value })} placeholder="Tagline" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <input value={settings.location_label} onChange={(e) => setSettings({ ...settings, location_label: e.target.value })} placeholder="Location" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <input value={settings.address_country} onChange={(e) => setSettings({ ...settings, address_country: e.target.value })} placeholder="ISO Country (LK, GB, AU)" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm font-mono" />
              <input value={settings.linkedin_url} onChange={(e) => setSettings({ ...settings, linkedin_url: e.target.value })} placeholder="LinkedIn URL" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
              <input value={settings.github_url} onChange={(e) => setSettings({ ...settings, github_url: e.target.value })} placeholder="GitHub URL" className="px-4 py-2.5 rounded-xl border border-slate-300 text-sm" />
            </div>
            <button disabled={busy} className="px-6 py-2.5 rounded-full text-sm font-bold bg-teal-600 text-white">Save Settings</button>
          </form>
        )}
      </main>
    </div>
  );
}