import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { buildArticleJsonLd, getSiteUrl } from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function getYouTubeEmbedUrl(url: string) {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: post } = await supabase
    .from("blog_posts")
    .select("title, meta_title, meta_description, cover_image_url")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!post) {
    return { title: "Article Not Found" };
  }

  const siteUrl = getSiteUrl();
  return {
    title: post.meta_title || post.title,
    description: post.meta_description,
    alternates: { canonical: `${siteUrl}/blog/${slug}` },
    openGraph: {
      type: "article",
      title: post.meta_title || post.title,
      description: post.meta_description,
      url: `${siteUrl}/blog/${slug}`,
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: post } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (!post) notFound();

  const jsonLd = buildArticleJsonLd(post);
  const paragraphs = String(post.content || "")
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const ytEmbed = post.video_url ? getYouTubeEmbedUrl(post.video_url) : null;

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <Link
          href="/#blog"
          className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-teal-700 hover:underline"
        >
          ← Back to Portfolio
        </Link>

        <header className="space-y-4">
          <div className="flex items-center gap-3 font-mono text-xs text-slate-500">
            <span className="px-3 py-1 rounded-full bg-amber-400/25 text-amber-900 font-bold">
              {post.category}
            </span>
            <span>{post.read_time}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {post.cover_image_url && (
          <img
            src={post.cover_image_url}
            alt={post.alt_text || post.title}
            className="w-full max-h-[440px] object-cover rounded-3xl border border-slate-200 shadow-md"
          />
        )}

        {post.video_url && (
          <div className="rounded-3xl overflow-hidden border border-slate-200 bg-slate-950 shadow-md">
            {ytEmbed ? (
              <div className="aspect-video w-full">
                <iframe
                  src={ytEmbed}
                  title={post.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            ) : (
              <div className="p-5 flex items-center justify-between text-white">
                <span className="text-sm font-semibold">Attached Article Video</span>
                <a
                  href={post.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300"
                >
                  Watch Video ↗
                </a>
              </div>
            )}
          </div>
        )}

        <div className="rounded-3xl bg-white p-6 sm:p-10 border border-slate-200 shadow-sm space-y-5 text-base leading-8 text-slate-800">
          {paragraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        {post.external_link && (
          <div className="rounded-2xl bg-[#0a0d14] text-white p-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold">Related Resource / LinkedIn Discussion</span>
            <a
              href={post.external_link}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950 hover:bg-amber-300"
            >
              Open External Link ↗
            </a>
          </div>
        )}
      </article>
    </main>
  );
}