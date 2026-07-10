"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Cloud, UploadCloud, FolderTree, LayoutGrid, ShieldCheck,
  ArrowRight, Upload, Server, Lock, Zap, Database,
} from "lucide-react";
import { useRef } from "react";
import { useApp } from "@/context/AppContext";
import FAQSection from "@/components/FAQSection";

const STEPS = [
  {
    tag: "Step 01",
    icon: Cloud,
    color: "#193f6e",
    title: "Your Own Cloudinary Vault",
    desc: "PhotoVault never owns your media. The server holds one set of Cloudinary credentials — cloud name, API key & secret — and every upload, fetch, and delete runs straight against your account. There's no separate database; your Cloudinary account is the single source of truth.",
  },
  {
    tag: "Step 02",
    icon: UploadCloud,
    color: "#0ea5e9",
    title: "Upload Photos & Videos Together",
    desc: 'A file you drop in streams through a protected server route straight to Cloudinary using resource_type: "auto" — so images and videos travel through the exact same signed pipeline. Your API secret never touches the browser.',
  },
  {
    tag: "Step 03",
    icon: FolderTree,
    color: "#3b6ba5",
    title: "Organize With Real Folders",
    desc: "Pick an existing folder or type a new one while uploading. That name becomes part of the asset's own path — my-gallery/<folder>/filename — so the folder exists natively inside Cloudinary. Nothing to sync, nothing extra to store.",
  },
  {
    tag: "Step 04",
    icon: LayoutGrid,
    color: "#72a5d3",
    title: "Browse, Search & Relive Instantly",
    desc: "The gallery grid and fullscreen viewer load every asset straight from Cloudinary's secure_url over its global CDN. Search and folder filters run client-side, so results feel instant — no extra round trip to a server.",
  },
  {
    tag: "Step 05",
    icon: ShieldCheck,
    color: "#0ea5a4",
    title: "Full Control, Always",
    desc: "Delete something and PhotoVault calls Cloudinary's destroy API immediately — it's gone for good. Walk away from PhotoVault entirely and your memories stay exactly where they always lived: in your own Cloudinary account.",
  },
];

const TECH = [
  { Icon: Lock,     title: "Signed Server Uploads",  desc: "Your API secret stays on the server. Every upload is proxied through a protected route — never exposed to the browser." },
  { Icon: Server,   title: "Zero Database",          desc: "Folders and metadata live as Cloudinary paths and tags. Nothing to migrate, back up, or lose." },
  { Icon: Zap,      title: "Global CDN Delivery",     desc: "Every photo and video streams from Cloudinary's edge network, not from this app's server." },
  { Icon: Database, title: "Your Account, Your Rules", desc: "No PhotoVault sign-up, no vendor lock-in. Revoke the API keys any time — your media stays untouched." },
];

function Header() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const app = useApp();

  const handleUpload = () => app?.setShowUpload(true);
  const handleExplore = () => app?.setActiveTab("media");

  return (
    <section
      ref={ref}
      className="min-h-[50vh] flex items-center justify-center pt-20 sm:pt-24 pb-12 px-6"
      style={{ backgroundColor: "#f0f7fa", overflow: "hidden", position: "relative" }}
    >
      <motion.div
        aria-hidden
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: -120, right: -120, width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,107,165,.10) 0%,transparent 65%)", pointerEvents: "none" }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: "absolute", bottom: -140, left: -120, width: 360, height: 360, borderRadius: "50%", background: "radial-gradient(circle,rgba(14,165,233,.08) 0%,transparent 65%)", pointerEvents: "none" }}
      />

      <div className="max-w-3xl mx-auto text-center relative" style={{ zIndex: 1 }}>
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(25,63,110,.06)", color: "#3b6ba5", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 22 }}
        >
          How It Works
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.08 }}
          style={{ fontSize: "clamp(2.2rem,4.5vw,3.5rem)", fontWeight: 900, color: "#0f172a", lineHeight: 1.06, letterSpacing: "-0.03em", marginBottom: 20 }}
        >
          From upload to memory,<br />
          <span style={{ background: "linear-gradient(135deg,#193f6e,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            in five simple steps.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.16 }}
          style={{ fontSize: "clamp(17px, 1.8vw, 20px)", color: "#64748b", lineHeight: 1.78, maxWidth: 560, margin: "0 auto 36px" }}
        >
          No accounts to manage and no hidden database — PhotoVault is a thin,
          beautiful layer over your own Cloudinary storage. Here's exactly what
          happens behind the scenes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.24 }}
          style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 14px 36px rgba(25,63,110,.32)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleUpload}
            style={{ display: "flex", alignItems: "center", gap: 9, padding: "13px 26px", borderRadius: 14, fontWeight: 700, fontSize: 15, background: "linear-gradient(135deg,#193f6e,#3b82f6)", color: "#fff", border: "none", cursor: "pointer", boxShadow: "0 8px 24px rgba(25,63,110,.24)" }}
          >
            <Upload style={{ width: 16, height: 16 }} />
            Start Uploading
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(25,63,110,.06)" }}
            whileTap={{ scale: 0.97 }}
            onClick={handleExplore}
            style={{ display: "flex", alignItems: "center", gap: 9, padding: "13px 22px", borderRadius: 14, fontWeight: 600, fontSize: 15, backgroundColor: "transparent", color: "#193f6e", border: "1.5px solid rgba(25,63,110,.18)", cursor: "pointer" }}
          >
            Explore Gallery
            <ArrowRight style={{ width: 16, height: 16 }} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}

function Timeline() {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section style={{ backgroundColor: "#060f1e", padding: "90px 0", overflow: "hidden", position: "relative" }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "10%", left: "-6%", width: 560, height: 560, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,107,165,.10) 0%,transparent 60%)" }} />
        <div style={{ position: "absolute", bottom: "5%", right: "-6%", width: 480, height: 480, borderRadius: "50%", background: "radial-gradient(circle,rgba(14,165,233,.07) 0%,transparent 60%)" }} />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative" style={{ zIndex: 1, marginBottom: 72 }}>
        <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(14,165,233,.1)", color: "#7dd3fc", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 20 }}>
          The Workflow
        </span>
        <h2 style={{ fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.12 }}>
          What happens when you hit upload
        </h2>
      </div>

      <div ref={trackRef} className="max-w-4xl mx-auto px-6 relative">
        {/* base track */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10 md:-translate-x-1/2" />
        {/* animated progress track */}
        <motion.div
          className="absolute left-6 md:left-1/2 top-0 w-px md:-translate-x-1/2"
          style={{ height: "100%", scaleY: lineScale, transformOrigin: "top", background: "linear-gradient(to bottom,#0ea5e9,#3b6ba5,#72a5d3)" }}
        />

        <div className="flex flex-col gap-20 md:gap-28">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            const isRight = i % 2 === 0;
            return (
              <motion.div
                key={step.tag}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16 md:pl-0"
              >
                {/* icon badge, pinned on the track */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.45, delay: 0.1, type: "spring", stiffness: 260, damping: 18 }}
                  className="absolute left-6 md:left-1/2 top-0 -translate-x-1/2 z-10"
                  style={{ width: 52, height: 52, borderRadius: 16, background: step.color, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 24px ${step.color}55, 0 0 0 4px #060f1e` }}
                >
                  <Icon style={{ width: 22, height: 22, color: "#fff" }} />
                </motion.div>

                {/* content card */}
                <div
                  className={`md:w-[calc(50%-56px)] ${isRight ? "md:ml-auto" : "md:mr-auto md:text-right"}`}
                >
                  <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: step.color }}>
                    {step.tag}
                  </span>
                  <h3 style={{ fontSize: 21, fontWeight: 800, color: "#fff", margin: "8px 0 10px" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontSize: "clamp(15px, 1.5vw, 17px)", color: "rgba(210,228,238,0.75)", lineHeight: 1.75 }}>
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TechGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} style={{ backgroundColor: "#F8FAFC", padding: "80px 0", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(to right,transparent,rgba(25,63,110,.08),transparent)" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 30px" }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(25,63,110,.06)", color: "#3b6ba5", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 18 }}>
            Under The Hood
          </span>
          <h2 style={{ fontSize: "clamp(1.9rem,3vw,2.6rem)", fontWeight: 800, color: "#0f172a", lineHeight: 1.12 }}>
            Built to be simple, not fragile
          </h2>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 22 }}>
          {TECH.map(({ Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(25,63,110,.12)" }}
              style={{ background: "#fff", borderRadius: 20, padding: "26px 24px", border: "1.5px solid rgba(100,116,139,.18)", boxShadow: "0 4px 16px rgba(25,63,110,.06)", transition: "box-shadow .3s, transform .3s" }}
            >
              <div style={{ width: 46, height: 46, borderRadius: 13, background: "rgba(25,63,110,.07)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18 }}>
                <Icon style={{ width: 21, height: 21, color: "#193f6e" }} />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 700, color: "#0f172a", marginBottom: 8 }}>{title}</h3>
              <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.65 }}>{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const app = useApp();

  const handleUpload = () => app?.setShowUpload(true);

  return (
    <section ref={ref} style={{ backgroundColor: "#ffffff", padding: "80px 0 100px", textAlign: "center" }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ maxWidth: 560, margin: "0 auto", padding: "0 30px" }}
      >
        <h2 style={{ fontSize: "clamp(1.8rem,3vw,2.4rem)", fontWeight: 800, color: "#0f172a", marginBottom: 16 }}>
          That's the whole pipeline.
        </h2>
        <p style={{ fontSize: "clamp(16px, 1.6vw, 18px)", color: "#64748b", lineHeight: 1.75, marginBottom: 30 }}>
          No accounts, no middle database, no surprise migrations. Just your
          files, your Cloudinary account, and a fast, private gallery on top.
        </p>
        <motion.button
          whileHover={{ scale: 1.05, boxShadow: "0 14px 40px rgba(25,63,110,.32)" }}
          whileTap={{ scale: 0.97 }}
          onClick={handleUpload}
          style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "15px 30px", borderRadius: 16, fontWeight: 700, fontSize: 15, background: "linear-gradient(135deg,#193f6e,#3b82f6)", color: "#fff", border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(25,63,110,.24)" }}
        >
          <Upload style={{ width: 17, height: 17 }} />
          Try It Yourself
        </motion.button>
      </motion.div>
    </section>
  );
}

export default function HowItWorks() {
  return (
    <main>
      <Header />
      <Timeline />
      <TechGrid />
      <FAQSection />
      <FinalCta />
    </main>
  );
}
