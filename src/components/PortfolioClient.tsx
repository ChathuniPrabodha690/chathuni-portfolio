"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import type { SiteSettings } from "@/lib/seo";
import {
  Sparkles,
  Code2,
  Palette,
  Award,
  MapPin,
  ArrowDownRight,
  BookOpen,
  TrendingUp,
  Trophy,
  GraduationCap,
  Medal,
  Layers,
  ChevronLeft,
  ChevronRight,
  Copy,
  Send,
  ExternalLink,
  X,
  Menu,
  CheckCircle2,
  ArrowUpRight,
  FileText,
  PlayCircle,
  Globe,
} from "lucide-react";

interface MomentItem {
  id: string;
  image_url: string;
  alt_text: string;
}

interface ExperienceItem {
  id: string;
  role_title: string;
  company: string;
  period: string;
  is_current: boolean;
  summary: string;
  image_url?: string | null;
}

interface LeadershipItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  tag: string;
  details: string[];
  image_url?: string | null;
}

interface ProjectItem {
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
  image_url?: string | null;
  live_url?: string | null;
  github_url?: string | null;
  publication_url?: string | null;
}

interface CertItem {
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

interface EventItem {
  id: string;
  role_type: "facilitator" | "organizer" | "delegate";
  role_label: string;
  title: string;
  organization: string;
  year: string;
  note?: string | null;
  proof_url?: string | null;
}

interface BlogItem {
  id: string;
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  read_time: string;
  cover_image_url?: string | null;
  alt_text: string;
  video_url?: string | null;
  external_link?: string | null;
}

export interface CmsContent {
  nav_subtitle?: string;
  hero_gpa_badge?: string;
  hero_bio?: string;
  role_bio_tech?: string;
  role_bio_creative?: string;
  role_bio_leadership?: string;
  projects_heading?: string;
  certs_heading?: string;
  events_heading?: string;
  blog_heading?: string;
  marquee_items?: string[];
  bento_heading?: string;
  current_role_images?: string[];
  finance_margin?: string;
  finance_equity?: string;
  finance_cash?: string;
  finance_debt?: string;
  finance_awards?: string[];
  edu_gpa?: string;
  edu_title?: string;
  edu_desc?: string;
  recognitions?: string[];
  sports_title?: string;
  sports_desc?: string;
  skills_tech?: string;
  skills_creative?: string;
  skills_leadership?: string;
  leadership_heading?: string;
  leadership_subtitle?: string;
  contact_heading?: string;
  contact_subtitle?: string;
}

interface Props {
  settings: SiteSettings & { cms_content?: CmsContent };
  moments: MomentItem[];
  experiences: ExperienceItem[];
  leadershipRoles: LeadershipItem[];
  projects: ProjectItem[];
  certificates: CertItem[];
  events: EventItem[];
  blogs: BlogItem[];
}

const DEFAULT_CMS: Required<CmsContent> = {
  nav_subtitle: "Tech · Creative · Leadership",
  hero_gpa_badge: "GPA 3.44",
  role_bio_tech:
    "From building a full-stack HRIS in React, PHP & MySQL to coordinating deeptecpumps.com and WhatsApp inquiry automation, I design practical systems that solve real business bottlenecks.",
  role_bio_creative:
    "I turn technical engineering products — solar energy, smart agriculture, and water pumps — into clear visual catalogues, 11.11 Meta Ad campaigns, and brand stories backed by analytics.",
  role_bio_leadership:
    "As VP Finance & Legal at AIESEC in Rajarata, conference facilitator, and university sports champion, I lead cross-functional teams with transparent governance and measurable impact.",
  projects_heading: "Featured Case Studies",
  certs_heading: "Certificates & Online Courses",
  events_heading: "Events, Workshops & Conferences",
  blog_heading: "Connecting the Dots",
  hero_bio:
    "Information Systems honors graduate, Digital Marketing Executive & IT Support at Deep Tec Engineering, and former AIESEC VP Finance & Legal — bridging business, technology, and people.",
  marquee_items: [
    "Business · Technology · People",
    "Information Systems (Hons)",
    "Digital Marketing Executive",
    "AIESEC VP Finance & Legal",
    "React · PHP · MySQL · Power BI",
    "APLS 2024 & NLDS 2024 Finance Awardee",
  ],
  bento_heading: "Where Systems, Stories & Strategy Meet.",
  current_role_images: [],
  finance_margin: "65.45%",
  finance_equity: "932.05%",
  finance_cash: "15.65 mo",
  finance_debt: "0%",
  finance_awards: [
    "APLS 2024 (Hong Kong): Shape the Future Finance Award",
    "NLDS 2024: Acting Sustainably Finance Award",
    "NATCON 2025: Finance Award Nominee",
  ],
  edu_gpa: "GPA 3.44 · Dean's List",
  edu_title: "BSc (Hons) in Information Systems",
  edu_desc:
    "Rajarata University of Sri Lanka (2021–2025) · Second-Class Upper Division, specializing in Information Technology.",
  recognitions: [
    "NLDS 2024: Best Performing Official Expansion (Executive Board)",
    "Deep Tec Night 2025: Content Creation Excellence",
    "Rajarata University: Dean's List Academic Honor",
  ],
  sports_title: "Sports & Community",
  sports_desc:
    "Inter-Faculty Champion in Carrom (2024) & Elle (2023), Inter-University Games Elle Team (2022), and digital literacy volunteer with STEMUP Education Foundation.",
  skills_tech: "React · Next.js · HTML/CSS/JS · PHP · MySQL · Power BI · SPSS · Excel",
  skills_creative: "Meta Ads Manager · Google Analytics · Canva · Product Catalogues · SEO",
  skills_leadership: "Finance & Legal · Project Management · Trello · Event Ops · Facilitation",
  leadership_heading: "Leading Teams, Delivering Results.",
  leadership_subtitle:
    "Swipe through my leadership milestones across AIESEC, university governance, and national events.",
  contact_heading: "Let's build something remarkable.",
  contact_subtitle:
    "Open to digital marketing, business analysis, Information Systems, and creative strategy collaborations. Reach out directly or drop a note below.",
};

const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-1",
    role_title: "Digital Marketing Executive & IT Support",
    company: "Deep Tec Engineering Pvt Ltd",
    period: "Mar 2025 – Present",
    is_current: true,
    summary:
      "Driving digital campaigns, product catalogues, and 11.11 Meta Ads for solar energy, smart agriculture, and water pumps while coordinating deeptecpumps.com, deeptec.lk, and the WhatsApp inquiry chatbot flow.",
  },
  {
    id: "exp-2",
    role_title: "Sales & Digital Marketing Trainee / Intern",
    company: "Deep Tec Engineering Pvt Ltd",
    period: "Sep 2024 – Mar 2025",
    is_current: false,
    summary:
      "Supported market research, social media content creation, campaign planning, and cross-functional marketing proposals for solar and smart agriculture solutions.",
  },
];

const DEFAULT_LEADERSHIP: LeadershipItem[] = [
  {
    id: "lead-1",
    period: "Jan 2024 – Feb 2025",
    role: "Vice President – Finance & Legal & Executive Board",
    organization: "AIESEC in Rajarata University of Sri Lanka",
    tag: "Governance & Finance",
    details: [
      "Oversaw budgeting, audits, contracts, MoUs, and risk governance across the entity.",
      "Entity achieved 65.45% net profit margin, 932.05% equity growth, 15.65 mo cash reserves, and 0% debt ratio.",
      "Earned Shape the Future Finance Award (APLS 2024) & Acting Sustainably Finance Award (NLDS 2024).",
    ],
  },
  {
    id: "lead-2",
    period: "Mar 2024 – Aug 2024",
    role: "Event Manager — Intellect 1.0 & Conference Facilitator",
    organization: "AIESEC in Rajarata University of Sri Lanka",
    tag: "Events & Facilitation",
    details: [
      "Directed end-to-end execution of the Intellect 1.0 Professional Skills Development Program.",
      "Facilitated workshops at Intellect 1.0, Shining Minds, EXQUISITE 1.0, and Finance Summit 2025.",
    ],
  },
  {
    id: "lead-3",
    period: "Aug 2022 – Jan 2024",
    role: "Marketing Specialist, Campaign Manager & Team Leader",
    organization: "AIESEC in Rajarata University of Sri Lanka",
    tag: "Digital Experience",
    details: [
      "Led Outgoing Global Volunteer marketing teams and digital experience campaigns across three terms.",
      "Crafted campaign messaging, creative workflows, and youth engagement strategies.",
    ],
  },
  {
    id: "lead-4",
    period: "2023 – 2025",
    role: "Batch Representative (Dept. of IS) & Batch Coordinator (BITSA)",
    organization: "Rajarata University of Sri Lanka",
    tag: "Student Leadership",
    details: [
      "Represented Information Systems undergraduates and coordinated academic & student initiatives.",
      "Volunteered in digital literacy projects with STEMUP Education Foundation.",
    ],
  },
];

const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "default-hris",
    slug: "hris-aiesec-rajarata",
    category: "tech",
    badge: "IT & Systems · Final Year Project",
    title: "HRIS for AIESEC in Rajarata",
    summary:
      "Full-stack Human Resource Information System automating attendance, leave tracking, reporting, and event coordination.",
    problem:
      "Manual spreadsheets slowed down member attendance tracking, leave approvals, and Executive Board reporting.",
    approach:
      "Designed and developed an integrated web-based HRIS in React, PHP, and MySQL with role-based workflows.",
    outcome:
      "Streamlined HR operations and improved data accuracy, security, and decision-making speed.",
    tools: ["React", "PHP", "MySQL", "JavaScript", "Excel"],
  },
  {
    id: "default-creative",
    slug: "deeptec-catalogues-meta-ads",
    category: "creative",
    badge: "Creative & Brand Campaigns",
    title: "Technical Product Catalogues & 11.11 Meta Ads",
    summary:
      "Editorial water pump catalogues, seasonal 11.11 ad creatives, and corporate video storytelling for Deep Tec Engineering.",
    tools: ["Meta Ads Manager", "Canva", "Google Analytics", "Copywriting"],
  },
];

const DEFAULT_CERTS: CertItem[] = [
  {
    id: "def-bsc",
    category: "IT & Data",
    title: "BSc (Hons) in Information Systems",
    issuer: "Rajarata University of Sri Lanka · GPA 3.44",
    year: "2025",
  },
  {
    id: "def-aiesec",
    category: "Leadership & Finance",
    title: "AIESEC Leadership & Service Certification (3 Years)",
    issuer: "AIESEC in Rajarata University of Sri Lanka",
    year: "2025",
  },
];

const DEFAULT_EVENTS: EventItem[] = [
  {
    id: "def-fs",
    role_type: "facilitator",
    role_label: "Facilitator",
    title: "Finance Summit 2025",
    organization: "AIESEC Sri Lanka",
    year: "2025",
    note: "Facilitated financial sustainability and governance learning sessions.",
  },
  {
    id: "def-int",
    role_type: "organizer",
    role_label: "Event Manager & Facilitator",
    title: "Intellect 1.0 — Professional Skills Program",
    organization: "AIESEC in Rajarata",
    year: "2024",
    note: "Led end-to-end event operations and facilitated skill-building workshops.",
  },
];

export default function PortfolioClient({
  settings,
  moments,
  experiences,
  leadershipRoles,
  projects,
  certificates,
  events,
  blogs,
}: Props) {
  const supabase = useMemo(() => createClient(), []);
  const cms: Required<CmsContent> = {
    ...DEFAULT_CMS,
    ...(settings.cms_content || {}),
    marquee_items:
      settings.cms_content?.marquee_items?.length
        ? settings.cms_content.marquee_items
        : DEFAULT_CMS.marquee_items,
    finance_awards:
      settings.cms_content?.finance_awards?.length
        ? settings.cms_content.finance_awards
        : DEFAULT_CMS.finance_awards,
    recognitions:
      settings.cms_content?.recognitions?.length
        ? settings.cms_content.recognitions
        : DEFAULT_CMS.recognitions,
    current_role_images: settings.cms_content?.current_role_images || [],
  };

  const displayExperiences = experiences.length > 0 ? experiences : DEFAULT_EXPERIENCES;
  const currentExp = displayExperiences.find((e) => e.is_current) || displayExperiences[0];
  const orderedExperiences = [
    ...(currentExp ? [currentExp] : []),
    ...displayExperiences.filter((e) => e.id !== currentExp?.id),
  ];

  const displayLeadership = leadershipRoles.length > 0 ? leadershipRoles : DEFAULT_LEADERSHIP;
  const displayProjects = projects.length > 0 ? projects : DEFAULT_PROJECTS;
  const displayCerts = certificates.length > 0 ? certificates : DEFAULT_CERTS;
  const displayEvents = events.length > 0 ? events : DEFAULT_EVENTS;

  const [role, setRole] = useState<"all" | "tech" | "creative" | "leadership">("all");
  const [workFilter, setWorkFilter] = useState<"all" | "tech" | "creative">("all");
  const [eventFilter, setEventFilter] = useState<"all" | "facilitator" | "organizer" | "delegate">("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [toast, setToast] = useState("");
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [cycleOffset, setCycleOffset] = useState(0);
  const [roleSlideIdx, setRoleSlideIdx] = useState(0);

  // Auto-swiping Top Bento Experience Carousel state
  const expTrackRef = useRef<HTMLDivElement | null>(null);
  const [expPaused, setExpPaused] = useState(false);
  const [activeExpIdx, setActiveExpIdx] = useState(0);

  // Auto-swiping Leadership Carousel state
  const leadTrackRef = useRef<HTMLDivElement | null>(null);
  const [leadPaused, setLeadPaused] = useState(false);
  const [activeLeadIdx, setActiveLeadIdx] = useState(0);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };

  // Cycle through up to 50 Hero Moments
  useEffect(() => {
    if (moments.length <= 1) return;
    const id = setInterval(() => {
      setCycleOffset((prev) => (prev + 1) % moments.length);
    }, 3500);
    return () => clearInterval(id);
  }, [moments.length]);

  // Current Role card background slideshow
  const roleSlides = useMemo(() => {
    const imgs = [...cms.current_role_images];
    if (currentExp?.image_url && !imgs.includes(currentExp.image_url)) {
      imgs.unshift(currentExp.image_url);
    }
    return imgs;
  }, [cms.current_role_images, currentExp?.image_url]);

  useEffect(() => {
    if (roleSlides.length <= 1) return;
    const id = setInterval(() => {
      setRoleSlideIdx((prev) => (prev + 1) % roleSlides.length);
    }, 3600);
    return () => clearInterval(id);
  }, [roleSlides.length]);

  // Auto-swipe Leadership Cards horizontally (pauses on hover)
  useEffect(() => {
    if (leadPaused || displayLeadership.length <= 1) return;
    const id = setInterval(() => {
      setActiveLeadIdx((prev) => {
        const next = (prev + 1) % displayLeadership.length;
        const container = leadTrackRef.current;
        if (container) {
          const cardWidth = container.firstElementChild?.clientWidth || 340;
          container.scrollTo({ left: next * (cardWidth + 20), behavior: "smooth" });
        }
        return next;
      });
    }, 4200);
    return () => clearInterval(id);
  }, [leadPaused, displayLeadership.length]);

  // Auto-swipe top Experience + VP Finance Bento cards horizontally (pauses on hover)
  const totalTopCards = orderedExperiences.length + 1;
  useEffect(() => {
    if (expPaused || totalTopCards <= 2) return;
    const id = setInterval(() => {
      setActiveExpIdx((prev) => {
        const next = (prev + 1) % totalTopCards;
        const container = expTrackRef.current;
        if (container) {
          const step = (container.firstElementChild?.clientWidth || 500) + 20;
          container.scrollTo({ left: next === totalTopCards - 1 ? 0 : next * step, behavior: "smooth" });
        }
        return next === totalTopCards - 1 ? 0 : next;
      });
    }, 4500);
    return () => clearInterval(id);
  }, [expPaused, totalTopCards]);

  const scrollExpBy = (dir: -1 | 1) => {
    const container = expTrackRef.current;
    if (!container) return;
    const step = (container.firstElementChild?.clientWidth || 500) + 20;
    const next = (activeExpIdx + dir + totalTopCards) % totalTopCards;
    setActiveExpIdx(next);
    container.scrollTo({ left: next * step, behavior: "smooth" });
  };

  const scrollLeadBy = (dir: -1 | 1) => {
    const next = (activeLeadIdx + dir + displayLeadership.length) % displayLeadership.length;
    setActiveLeadIdx(next);
    const container = leadTrackRef.current;
    if (container) {
      const cardWidth = container.firstElementChild?.clientWidth || 340;
      container.scrollTo({ left: next * (cardWidth + 20), behavior: "smooth" });
    }
  };

  const trackEvent = async (event_name: string, event_meta: Record<string, string> = {}) => {
    try {
      await supabase.from("page_events").insert({ route: "/", event_name, event_meta });
    } catch {
      // Non-blocking
    }
  };

  const handleRoleChange = (nextRole: "all" | "tech" | "creative" | "leadership") => {
    setRole(nextRole);
    if (nextRole === "tech") setWorkFilter("tech");
    else if (nextRole === "creative") setWorkFilter("creative");
    else setWorkFilter("all");
    trackEvent("role_switcher_click", { role: nextRole });
  };

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    const { error } = await supabase.from("messages").insert({
      sender_name: contact.name.trim(),
      sender_email: contact.email.trim(),
      message: contact.message.trim(),
    });
    setSending(false);
    if (error) {
      notify("Could not send message. Please email directly.");
      return;
    }
    trackEvent("contact_submit");
    setContact({ name: "", email: "", message: "" });
    notify("Message sent! Chathuni will get back to you soon.");
  }

  const roleSubtitles = {
    all: cms.hero_bio,
    tech: cms.role_bio_tech,
    creative: cms.role_bio_creative,
    leadership: cms.role_bio_leadership,
  };

  const filteredProjects =
    workFilter === "all"
      ? displayProjects
      : displayProjects.filter((p) => p.category === workFilter);

  const filteredEvents =
    eventFilter === "all"
      ? displayEvents
      : displayEvents.filter((ev) => ev.role_type === eventFilter);

  const cardClass = (tags: string[]) => {
    if (role === "all") return "";
    return tags.includes(role) ? "ring-2 ring-teal-500 shadow-2xl" : "opacity-35 grayscale";
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-900">
      <style>{`
        @keyframes cpWallUp {
          0% { transform: translateY(0%); }
          100% { transform: translateY(-50%); }
        }
        @keyframes cpWallDown {
          0% { transform: translateY(-50%); }
          100% { transform: translateY(0%); }
        }
        @keyframes cpMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .cp-wall-up {
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: cpWallUp 32s linear infinite;
          will-change: transform;
        }
        .cp-wall-down {
          display: flex;
          flex-direction: column;
          gap: 12px;
          animation: cpWallDown 36s linear infinite;
          will-change: transform;
        }
        .cp-marquee-track {
          display: flex;
          flex-wrap: nowrap;
          white-space: nowrap;
          width: max-content;
          animation: cpMarquee 26s linear infinite;
          will-change: transform;
        }
        .cp-marquee-wrap:hover .cp-marquee-track {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 bg-[#0a0d14]/92 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            {settings.portrait_url ? (
              <img
                src={settings.portrait_url}
                alt={settings.full_name}
                className="w-9 h-9 rounded-full object-cover border-2 border-amber-400"
              />
            ) : (
              <span className="w-9 h-9 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-extrabold text-sm">
                CP
              </span>
            )}
            <div className="leading-tight">
              <p className="font-bold text-sm">{settings.full_name}</p>
              <p className="font-mono text-[10px] uppercase tracking-widest text-teal-300">
                {cms.nav_subtitle}
              </p>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 text-xs xl:text-sm font-medium text-slate-300">
            <a href="#bento" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Overview</a>
            <a href="#work" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Projects</a>
            <a href="#leadership" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Leadership</a>
            <a href="#certificates" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Certificates</a>
            <a href="#events" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Events</a>
            <a href="#blog" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Field Notes</a>
            <a href="#contact" className="px-3 py-1.5 rounded-full hover:text-white hover:bg-white/10 transition">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-amber-300 transition"
            >
              Let&apos;s Talk
            </a>
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              aria-label="Toggle menu"
              className="lg:hidden w-9 h-9 rounded-full border border-white/20 flex items-center justify-center"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="lg:hidden border-t border-white/10 px-4 py-3 grid grid-cols-2 gap-1.5 bg-[#0a0d14]">
            {["bento", "work", "leadership", "certificates", "events", "blog", "contact"].map((sec) => (
              <a
                key={sec}
                href={`#${sec}`}
                onClick={() => setMobileMenu(false)}
                className="px-3 py-2 rounded-xl text-sm capitalize text-slate-200 hover:bg-white/10"
              >
                {sec === "bento" ? "Overview" : sec === "work" ? "Projects" : sec === "blog" ? "Field Notes" : sec}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO WITH VIVID ANIMATED 50-PHOTO WALL (SHADED ONLY BEHIND TEXT, BRIGHT EVERYWHERE ELSE) */}
      <section id="top" className="relative bg-[#070a11] text-white overflow-hidden">
        {moments.length > 0 && (
          <div
            aria-hidden="true"
            className="absolute inset-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 p-3 opacity-85 pointer-events-none select-none overflow-hidden"
          >
            {[0, 1, 2, 3, 4].map((col) => {
              const hide = col >= 3 ? "hidden lg:block" : col === 2 ? "hidden sm:block" : "";
              const trackClass = col % 2 === 0 ? "cp-wall-up" : "cp-wall-down";
              const slots = [0, 1, 2, 3];
              const renderGroup = (dup: number) =>
                slots.map((slot) => {
                  const item = moments[(cycleOffset + col * 2 + slot) % moments.length];
                  return (
                    <div
                      key={`${col}-${dup}-${slot}`}
                      className="rounded-2xl overflow-hidden border border-white/15 bg-slate-900 aspect-[4/3] shrink-0 shadow-lg"
                    >
                      <img
                        src={item.image_url}
                        alt={item.alt_text}
                        className="w-full h-full object-cover transition-opacity duration-700"
                      />
                    </div>
                  );
                });

              return (
                <div key={col} className={`overflow-hidden h-full ${hide}`}>
                  <div className={trackClass}>
                    {renderGroup(0)}
                    {renderGroup(1)}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Localized Readability Scrim: Dark behind left text, super clear & bright on right/outer photos */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(7,10,17,0.97) 0%, rgba(7,10,17,0.90) 46%, rgba(7,10,17,0.28) 76%, rgba(7,10,17,0.18) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070a11] to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-16 sm:pt-16 sm:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono bg-[#070a11]/75 border border-teal-300/40 text-teal-200 backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-teal-300 animate-pulse" />
                  {settings.role_badge}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono bg-[#070a11]/70 border border-white/20 text-slate-100 backdrop-blur-md">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  {settings.location_label}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.08] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.7)]">
                  {settings.full_name.split(" ")[0]}{" "}
                  <span className="text-amber-400">
                    {settings.full_name.split(" ").slice(1).join(" ")}
                  </span>
                  <span className="block text-xl sm:text-3xl lg:text-[32px] font-bold text-slate-100 mt-2.5 leading-snug">
                    {settings.tagline}
                  </span>
                </h1>
                <p className="text-sm sm:text-base lg:text-lg text-slate-100 max-w-2xl leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  {roleSubtitles[role]}
                </p>
              </div>

              {/* Role Switcher */}
              <div className="bg-[#0b101c]/88 backdrop-blur-xl border border-white/20 rounded-2xl p-3 sm:p-4 max-w-2xl space-y-2.5 shadow-xl">
                <div className="flex items-center justify-between flex-wrap gap-2 px-1">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-slate-300">
                    Switch Portfolio Lens
                  </span>
                  <span className="font-mono text-[11px] text-amber-300 font-semibold">
                    {role === "all" ? "Showing all 3 dimensions" : `Focused on ${role}`}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "all" as const, label: "All Sides", icon: <Sparkles className="w-3.5 h-3.5" /> },
                    { id: "tech" as const, label: "Tech & IT", icon: <Code2 className="w-3.5 h-3.5 text-teal-300" /> },
                    { id: "creative" as const, label: "Creative & Marketing", icon: <Palette className="w-3.5 h-3.5 text-amber-300" /> },
                    { id: "leadership" as const, label: "Leadership", icon: <Award className="w-3.5 h-3.5 text-indigo-300" /> },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => handleRoleChange(btn.id)}
                      className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition ${
                        role === btn.id ? "bg-white text-slate-950 shadow-lg" : "text-white/90 hover:bg-white/15"
                      }`}
                    >
                      {btn.icon}
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition shadow-lg"
                >
                  <span>Explore Selected Work</span>
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#blog"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#0b101c]/80 border border-white/25 text-white hover:bg-white/20 backdrop-blur-md transition"
                >
                  <BookOpen className="w-4 h-4 text-teal-300" />
                  <span>Read Field Notes</span>
                </a>
              </div>
            </div>

            {/* Hero Portrait Card */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="w-full max-w-[300px] rounded-[28px] bg-[#111622]/92 backdrop-blur-xl border border-white/25 p-4 shadow-2xl space-y-4">
                <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-gradient-to-br from-teal-900/75 via-slate-900 to-amber-900/65 border border-white/15 flex items-center justify-center">
                  {settings.portrait_url ? (
                    <img src={settings.portrait_url} alt={settings.full_name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-center space-y-2 p-4">
                      <div className="w-20 h-20 mx-auto rounded-full bg-amber-400 text-slate-950 flex items-center justify-center text-3xl font-extrabold">
                        CP
                      </div>
                      <p className="text-xs text-slate-300">Upload portrait in /admin</p>
                    </div>
                  )}
                </div>
                <div className="px-1 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-sm text-white">{settings.full_name}</p>
                    <p className="font-mono text-[11px] text-teal-300">Business · Tech · People</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 font-mono text-[11px] font-semibold text-amber-200">
                    {cms.hero_gpa_badge}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SINGLE-LINE ANIMATED YELLOW MARQUEE (PAUSES ON HOVER) */}
      <div className="cp-marquee-wrap bg-amber-400 text-slate-950 py-3.5 border-y border-slate-950/15 overflow-hidden select-none">
        <div className="cp-marquee-track font-extrabold text-xs sm:text-sm uppercase tracking-[0.14em]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
              {cms.marquee_items.map((item, idx) => (
                <span key={`${dup}-${idx}`} className="inline-flex items-center gap-8">
                  <span>{item}</span>
                  <span>✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 01: BENTO GRID + FUTURE-PROOF CAREER EXPERIENCE */}
      <section id="bento" className="bg-[#f4f1ea] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 font-semibold">
              01 / At a Glance &amp; Experience
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">
              {cms.bento_heading}
            </h2>
          </div>

          {/* Auto-Swiping Top Experience & VP Finance Bento Row (Exact UI/UX Style) */}
          <div className="space-y-3">
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => scrollExpBy(-1)}
                aria-label="Previous experience card"
                className="w-9 h-9 rounded-full bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-950 hover:text-white transition"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollExpBy(1)}
                aria-label="Next experience card"
                className="w-9 h-9 rounded-full bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-950 hover:text-white transition"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div
              ref={expTrackRef}
              onMouseEnter={() => setExpPaused(true)}
              onMouseLeave={() => setExpPaused(false)}
              className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2"
            >
              {/* Dynamic Work Experience Cards (Deep Tec + Any Future Jobs added in /admin) */}
              {orderedExperiences.map((exp, idx) => {
                const bgImg =
                  exp.is_current && roleSlides.length > 0
                    ? roleSlides[roleSlideIdx % roleSlides.length]
                    : exp.image_url || "";
                return (
                  <article
                    key={exp.id}
                    className={`snap-start shrink-0 w-[90vw] md:w-[56%] relative rounded-3xl overflow-hidden bg-[#0a0d14] text-white min-h-[340px] p-6 sm:p-8 flex flex-col justify-end gap-4 shadow-xl transition ${cardClass(["tech", "creative"])}`}
                  >
                    {bgImg && (
                      <>
                        <img
                          src={bgImg}
                          alt={exp.company}
                          className="absolute inset-0 w-full h-full object-cover opacity-55 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#070a10] via-[#070a10]/72 to-transparent" />
                      </>
                    )}
                    <div className="relative z-10 space-y-3">
                      <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-amber-400 text-slate-950">
                          {exp.is_current ? `Current · ${exp.period}` : exp.period}
                        </span>
                        <span className="px-3 py-1 rounded-full text-[11px] font-mono bg-white/15 backdrop-blur-md">
                          {exp.company}
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-extrabold">{exp.role_title}</h3>
                      <p className="text-sm text-slate-200 leading-relaxed">{exp.summary}</p>
                      {idx === 0 && exp.is_current && roleSlides.length > 1 && (
                        <div className="flex gap-1.5 pt-1">
                          {roleSlides.map((_, i) => (
                            <button
                              key={i}
                              onClick={() => setRoleSlideIdx(i)}
                              aria-label={`Slide ${i + 1}`}
                              className={`h-1.5 rounded-full transition-all ${i === roleSlideIdx % roleSlides.length ? "w-6 bg-amber-400" : "w-2 bg-white/40"}`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}

              {/* AIESEC VP Finance & Legal Card (Exact Same UI/UX Style inside the Swipeable Row) */}
              <article className={`snap-start shrink-0 w-[90vw] md:w-[42%] rounded-3xl bg-[#0f172a] text-white p-6 flex flex-col justify-between gap-4 shadow-xl border border-slate-800 transition ${cardClass(["leadership"])}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-widest text-amber-400 font-semibold">
                      AIESEC in Rajarata · Term 24/25
                    </p>
                    <h3 className="text-xl font-extrabold mt-1">VP Finance &amp; Legal</h3>
                  </div>
                  <TrendingUp className="w-5 h-5 text-amber-300" />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl p-3 bg-white/5 border border-white/10">
                    <p className="text-xl font-extrabold text-teal-300">{cms.finance_margin}</p>
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Net Margin</p>
                  </div>
                  <div className="rounded-2xl p-3 bg-white/5 border border-white/10">
                    <p className="text-xl font-extrabold text-amber-300">{cms.finance_equity}</p>
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Equity Growth</p>
                  </div>
                  <div className="rounded-2xl p-3 bg-white/5 border border-white/10">
                    <p className="text-xl font-extrabold text-indigo-300">{cms.finance_cash}</p>
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Cash Reserves</p>
                  </div>
                  <div className="rounded-2xl p-3 bg-white/5 border border-white/10">
                    <p className="text-xl font-extrabold text-emerald-300">{cms.finance_debt}</p>
                    <p className="font-mono text-[10px] text-slate-400 uppercase">Debt Ratio</p>
                  </div>
                </div>

                <div className="rounded-2xl p-3.5 bg-amber-400/10 border border-amber-400/30 space-y-1">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-amber-300 font-bold flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" />
                    Finance Awards Earned From These Results
                  </p>
                  <ul className="text-xs text-slate-200 space-y-0.5">
                    {cms.finance_awards.map((aw, idx) => (
                      <li key={idx}>• {aw}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Education */}
            <article className={`md:col-span-4 rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3 transition ${cardClass(["tech"])}`}>
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <span className="font-mono text-xs font-semibold text-teal-700 bg-teal-500/15 px-3 py-1 rounded-full">
                  {cms.edu_gpa}
                </span>
              </div>
              <h3 className="text-xl font-extrabold">{cms.edu_title}</h3>
              <p className="text-sm text-slate-600">{cms.edu_desc}</p>
            </article>

            {/* Recognitions */}
            <article className={`md:col-span-4 rounded-3xl p-6 bg-gradient-to-br from-amber-400 to-orange-400 text-slate-950 shadow-md space-y-3 transition ${cardClass(["leadership", "creative"])}`}>
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-2xl bg-slate-950 text-amber-300 flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase bg-slate-950/10 px-3 py-1 rounded-full">
                  Recognitions
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm font-medium">
                {cms.recognitions.map((r, i) => (
                  <li key={i}>
                    <strong>0{i + 1}.</strong> {r}
                  </li>
                ))}
              </ul>
            </article>

            {/* Sports & Community */}
            <article className={`md:col-span-4 rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-3 transition ${cardClass(["creative", "leadership"])}`}>
              <div className="flex items-center justify-between">
                <span className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center">
                  <Medal className="w-5 h-5" />
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase text-rose-600 bg-rose-500/10 px-3 py-1 rounded-full">
                  Beyond Work
                </span>
              </div>
              <h3 className="text-xl font-extrabold">{cms.sports_title}</h3>
              <p className="text-sm text-slate-600">{cms.sports_desc}</p>
            </article>

            {/* Skills Stack */}
            <article className="md:col-span-12 rounded-3xl bg-white p-6 border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-extrabold flex items-center gap-2">
                <Layers className="w-5 h-5 text-teal-600" />
                Cross-Disciplinary Stack
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="rounded-2xl p-4 bg-teal-600/10 border border-teal-600/20 space-y-2">
                  <p className="font-mono uppercase text-teal-700 font-bold">IT, Web &amp; Analytics</p>
                  <p className="text-slate-700 font-medium">{cms.skills_tech}</p>
                </div>
                <div className="rounded-2xl p-4 bg-amber-500/15 border border-amber-600/20 space-y-2">
                  <p className="font-mono uppercase text-amber-800 font-bold">Creative &amp; Marketing</p>
                  <p className="text-slate-700 font-medium">{cms.skills_creative}</p>
                </div>
                <div className="rounded-2xl p-4 bg-indigo-500/10 border border-indigo-500/20 space-y-2">
                  <p className="font-mono uppercase text-indigo-700 font-bold">Leadership &amp; Ops</p>
                  <p className="text-slate-700 font-medium">{cms.skills_leadership}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION 02: SELECTED WORK */}
      <section id="work" className="bg-[#0a0d14] text-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-semibold">02 / Selected Work</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">{cms.projects_heading}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "tech", "creative"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setWorkFilter(f)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                    workFilter === f ? "bg-white text-slate-950" : "border border-white/20 text-slate-300 hover:bg-white/10"
                  }`}
                >
                  {f === "all" ? `All (${displayProjects.length})` : f === "tech" ? "Tech & IT" : "Creative & Marketing"}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((p) => (
              <article key={p.id} className="rounded-3xl bg-[#131926] border border-white/10 p-6 flex flex-col justify-between gap-4 hover:border-amber-400/50 transition">
                <div className="space-y-3">
                  {p.image_url && (
                    <img src={p.image_url} alt={p.title} className="w-full h-48 object-cover rounded-2xl" />
                  )}
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-mono bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    {p.badge}
                  </span>
                  <h3 className="text-xl font-bold">{p.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{p.summary}</p>
                </div>
                <div className="space-y-4 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {(p.tools || []).map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-white/10 text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedProject(p);
                        trackEvent("case_study_open", { slug: p.slug });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                    {p.live_url && (
                      <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-teal-400/40 text-teal-300 hover:bg-teal-400/10">
                        <Globe className="w-3.5 h-3.5" />Live Site
                      </a>
                    )}
                    {p.github_url && (
                      <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-white/25 text-white hover:bg-white/10">
                        <Code2 className="w-3.5 h-3.5" />GitHub
                      </a>
                    )}
                    {p.publication_url && (
                      <a href={p.publication_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border border-indigo-400/40 text-indigo-300 hover:bg-indigo-400/10">
                        <FileText className="w-3.5 h-3.5" />Publication
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03: LEADERSHIP AUTO-SWIPING HORIZONTAL STORY CARDS (EACH WITH ITS OWN IMAGE!) */}
      <section id="leadership" className="bg-[#e9e4d9] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-indigo-700 font-semibold">
                03 / Leadership &amp; Governance
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">
                {cms.leadership_heading}
              </h2>
              <p className="text-sm text-slate-600 mt-1 max-w-xl">{cms.leadership_subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollLeadBy(-1)}
                aria-label="Previous leadership card"
                className="w-10 h-10 rounded-full bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-950 hover:text-white transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollLeadBy(1)}
                aria-label="Next leadership card"
                className="w-10 h-10 rounded-full bg-white border border-slate-300 flex items-center justify-center hover:bg-slate-950 hover:text-white transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            ref={leadTrackRef}
            onMouseEnter={() => setLeadPaused(true)}
            onMouseLeave={() => setLeadPaused(false)}
            className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          >
            {displayLeadership.map((item, idx) => {
              const cardImg = item.image_url || moments[idx % Math.max(1, moments.length)]?.image_url;
              return (
                <article
                  key={item.id}
                  className="snap-start shrink-0 w-[86vw] sm:w-[420px] rounded-3xl bg-white border border-slate-200 shadow-lg overflow-hidden flex flex-col"
                >
                  <div className="relative h-52 bg-[#0a0d14] overflow-hidden">
                    {cardImg ? (
                      <img src={cardImg} alt={item.role} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-indigo-900 via-slate-900 to-teal-900" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d14]/90 via-transparent to-black/20" />
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="px-3 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-400 text-slate-950">
                        {item.tag}
                      </span>
                    </div>
                    <p className="absolute bottom-3 left-4 font-mono text-[11px] text-teal-300 font-semibold">
                      {item.period}
                    </p>
                  </div>

                  <div className="p-5 flex-1 flex flex-col gap-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900 leading-snug">{item.role}</h3>
                      <p className="text-xs font-semibold text-indigo-700 mt-0.5">{item.organization}</p>
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {(item.details || []).map((d, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 04: CERTIFICATES */}
      <section id="certificates" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 font-semibold">04 / Credentials</p>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">{cms.certs_heading}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayCerts.map((c) => (
              <article key={c.id} className="rounded-3xl bg-[#f8fafc] p-5 border border-slate-200 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  {c.image_url && (
                    <img src={c.image_url} alt={c.title} className="w-full h-36 object-cover rounded-2xl border border-slate-200" />
                  )}
                  <p className="font-mono text-[11px] text-teal-700 font-bold">{c.category} · {c.year}</p>
                  <h3 className="text-lg font-extrabold">{c.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600">{c.issuer}</p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {c.credential_url && (
                    <a href={c.credential_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-teal-600 text-white">
                      <ExternalLink className="w-3 h-3" />Verify Link
                    </a>
                  )}
                  {c.proof_url && (
                    <a href={c.proof_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-900 text-white">
                      <FileText className="w-3 h-3" />PDF / Proof
                    </a>
                  )}
                  {c.video_url && (
                    <a href={c.video_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-400 text-slate-950">
                      <PlayCircle className="w-3 h-3" />Award Video
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 05: EVENTS & WORKSHOPS */}
      <section id="events" className="bg-[#0a0d14] text-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-semibold">05 / Community &amp; Stage</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">{cms.events_heading}</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {(["all", "facilitator", "organizer", "delegate"] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setEventFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition ${
                    eventFilter === f ? "bg-white text-slate-950" : "border border-white/20 text-slate-300"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map((ev) => (
              <article key={ev.id} className="rounded-2xl p-5 bg-[#131926] border border-white/10 flex flex-col justify-between gap-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-amber-300 font-semibold">{ev.role_label}</span>
                    <span className="text-slate-400">{ev.year}</span>
                  </div>
                  <h3 className="text-base font-bold">{ev.title}</h3>
                  <p className="text-xs font-mono text-teal-300">{ev.organization}</p>
                  {ev.note && <p className="text-xs text-slate-300">{ev.note}</p>}
                </div>
                {ev.proof_url && (
                  <a href={ev.proof_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:underline pt-1">
                    <FileText className="w-3.5 h-3.5" />View Proof →
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 06: FIELD NOTES BLOG (WITH COVER IMAGE, VIDEO & EXTERNAL LINK BADGES) */}
      <section id="blog" className="bg-[#f4f1ea] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal-700 font-semibold">
              06 / Field Notes · Blog Series
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold mt-1">{cms.blog_heading}</h2>
          </div>

          {blogs.length === 0 ? (
            <p className="rounded-2xl bg-white p-6 border border-slate-200 text-sm text-slate-600">
              Publish your first article inside <strong>/admin → Field Notes (Blog)</strong> and it will appear here with cover images, videos, and links!
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {blogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group rounded-3xl bg-white overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition flex flex-col"
                >
                  {post.cover_image_url && (
                    <img src={post.cover_image_url} alt={post.alt_text || post.title} className="w-full h-48 object-cover" />
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-teal-700">{post.category}</span>
                        <span className="text-slate-400">{post.read_time}</span>
                      </div>
                      <h3 className="text-lg font-extrabold group-hover:text-teal-700 transition">{post.title}</h3>
                      <p className="text-sm text-slate-600">{post.excerpt}</p>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-600">Read Article →</span>
                      <div className="flex gap-2 font-mono text-[10px] text-slate-400">
                        {post.video_url && <span>▶ Video</span>}
                        {post.external_link && <span>↗ Link</span>}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 07: CONTACT STUDIO */}
      <section id="contact" className="bg-[#0a0d14] text-white py-16 sm:py-20 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-400 font-semibold">
              07 / Let&apos;s Collaborate
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight">
              {cms.contact_heading}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              {cms.contact_subtitle}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(settings.email);
                  notify("Email copied!");
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-amber-300 transition"
              >
                <Copy className="w-4 h-4" />
                <span>{settings.email}</span>
              </button>
              {settings.linkedin_url && (
                <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold border border-white/20 text-white hover:bg-white/10 transition">
                  <ExternalLink className="w-4 h-4 text-sky-400" />
                  <span>LinkedIn</span>
                </a>
              )}
              {settings.github_url && (
                <a href={settings.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold border border-white/20 text-white hover:bg-white/10 transition">
                  <Code2 className="w-4 h-4 text-teal-300" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="lg:col-span-6 rounded-3xl bg-white/5 border border-white/15 p-6 sm:p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-3">
              <input required placeholder="Your name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm bg-white/10 border border-white/15 text-white placeholder-slate-400" />
              <input type="email" required placeholder="Your email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm bg-white/10 border border-white/15 text-white placeholder-slate-400" />
            </div>
            <textarea rows={4} required placeholder="Tell me about your project, role, or idea..." value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} className="w-full px-4 py-3 rounded-xl text-sm bg-white/10 border border-white/15 text-white placeholder-slate-400 resize-none" />
            <button disabled={sending} className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold bg-amber-400 text-slate-950 hover:bg-amber-300 transition">
              <Send className="w-4 h-4" />
              <span>{sending ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-12 pt-6 border-t border-white/10 flex flex-wrap justify-between gap-2 text-xs font-mono text-slate-400">
          <p>© {new Date().getFullYear()} {settings.full_name} · {settings.tagline}</p>
          <p>{settings.location_label}</p>
        </div>
      </section>

      {/* Case Study Modal */}
      {selectedProject && (
        <div onClick={() => setSelectedProject(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-3xl bg-[#111622] text-white border border-white/15 p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-amber-300 uppercase">{selectedProject.badge}</p>
                <h3 className="text-xl font-bold mt-1">{selectedProject.title}</h3>
              </div>
              <button onClick={() => setSelectedProject(null)} className="p-2 rounded-full border border-white/20">
                <X className="w-4 h-4" />
              </button>
            </div>
            {selectedProject.problem && (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-mono text-[11px] text-amber-300 uppercase mb-1">01. Problem</p>
                <p className="text-sm text-slate-200">{selectedProject.problem}</p>
              </div>
            )}
            {selectedProject.approach && (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-mono text-[11px] text-teal-300 uppercase mb-1">02. Approach</p>
                <p className="text-sm text-slate-200">{selectedProject.approach}</p>
              </div>
            )}
            {selectedProject.outcome && (
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <p className="font-mono text-[11px] text-indigo-300 uppercase mb-1">03. Outcome</p>
                <p className="text-sm text-slate-200">{selectedProject.outcome}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-2xl bg-[#0a0d14] text-white border border-amber-400/50 shadow-xl text-xs sm:text-sm flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-amber-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}