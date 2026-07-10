import Link from "next/link";
import { Mail, HelpCircle, BookOpen } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Contact Support — PhotoVault",
  description: "Get in touch about PhotoVault — no accounts, no ticket queue, just a direct line to a real person.",
};

const TOPICS = [
  {
    title: "Uploads failing or stuck?",
    body: `Double-check the Cloudinary credentials wired into the server (cloud name, API key &
    secret) and that your Cloudinary free-plan storage hasn't run out — that's the single source
    of truth for every file here.`,
  },
  {
    title: "A photo or video won't load?",
    body: `Media streams straight from Cloudinary's CDN. If something won't load, it usually means
    the asset was deleted or moved directly in Cloudinary, outside of PhotoVault.`,
  },
  {
    title: "Folder missing or in the wrong place?",
    body: `Folders are just paths inside Cloudinary (my-gallery/<folder>/filename) — check the
    exact folder name you typed while uploading, capitalisation included.`,
  },
  {
    title: "Running close to your storage limit?",
    body: `That's exactly the problem PhotoVault was built to dodge — Cloudinary's free tier gives
    far more headroom than a single Google account's 15GB pool. Upgrading Cloudinary's own plan
    (not PhotoVault) is the fix if you ever outgrow it.`,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f0f7fa]">
      <PageHero
        eyebrow="Get In Touch"
        title="Contact Support"
        subtitle="No accounts to recover and no ticket queue to sit in — just a direct line to a real person when something isn't working."
      />

      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Email card */}
        <a
          href="mailto:support@photovault.app"
          className="flex items-center gap-4 rounded-2xl p-6 mb-14 transition-transform hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg,#193f6e,#0ea5e9)", boxShadow: "0 12px 32px rgba(25,63,110,.22)" }}
        >
          <div className="flex items-center justify-center rounded-xl bg-white/15 shrink-0" style={{ width: 48, height: 48 }}>
            <Mail className="text-white" style={{ width: 22, height: 22 }} />
          </div>
          <div>
            <p className="text-white font-bold text-lg leading-tight">support@photovault.app</p>
            <p className="text-white/75 text-[16px]">Email us directly — replies come from a real person, not a bot.</p>
          </div>
        </a>

        {/* Self-serve links */}
        <div className="grid sm:grid-cols-2 gap-5 mb-14">
          <Link
            href="/how-it-works#faq"
            className="flex items-start gap-4 rounded-2xl p-5 border border-[rgba(25,63,110,.12)] bg-white hover:shadow-[0_12px_28px_rgba(25,63,110,.10)] transition-shadow"
          >
            <HelpCircle style={{ width: 22, height: 22, color: "#193f6e", flexShrink: 0 }} />
            <div>
              <p className="font-bold text-[#0f172a] mb-1">Check the FAQ first</p>
              <p className="text-[#64748b] text-[16px] leading-snug">Most upload, folder, and storage questions are already answered there.</p>
            </div>
          </Link>
          <Link
            href="/how-it-works"
            className="flex items-start gap-4 rounded-2xl p-5 border border-[rgba(25,63,110,.12)] bg-white hover:shadow-[0_12px_28px_rgba(25,63,110,.10)] transition-shadow"
          >
            <BookOpen style={{ width: 22, height: 22, color: "#193f6e", flexShrink: 0 }} />
            <div>
              <p className="font-bold text-[#0f172a] mb-1">See how it works</p>
              <p className="text-[#64748b] text-[16px] leading-snug">A full walkthrough of the upload-to-Cloudinary pipeline, step by step.</p>
            </div>
          </Link>
        </div>

        {/* Common topics */}
        <div className="space-y-10">
          <h2 className="text-xl font-bold text-[#193f6e]">Common things to check first</h2>
          {TOPICS.map(({ title, body }) => (
            <section key={title}>
              <h3 className="text-[17px] font-bold text-[#0f172a] mb-2">{title}</h3>
              <p className="text-[clamp(16px,1.6vw,18px)] leading-[1.8] text-[#475569]">{body}</p>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
