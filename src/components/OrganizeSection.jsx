"use client";

import { motion, useInView } from "framer-motion";
import { FolderOpen, Search, SlidersHorizontal, Zap } from "lucide-react";
import { useRef } from "react";

const FEATURES = [
  { Icon: FolderOpen,        title: "Smart Albums",    desc: "Auto-grouped into folders by upload structure. Navigate entire collections in one tap." },
  { Icon: Search,            title: "Instant Search",  desc: "Find any photo by filename in milliseconds. No lag, no waiting." },
  { Icon: SlidersHorizontal, title: "Filter by Type",  desc: "Switch between images and videos instantly. Your gallery, your workflow." },
  { Icon: Zap,               title: "Lightning Fast",  desc: "Cloudinary CDN delivers your media at full speed, globally, every time." },
];

const MOCK_GRADS = [
  "linear-gradient(145deg,#193f6e,#3b6ba5)",
  "linear-gradient(145deg,#3b6ba5,#0ea5e9)",
  "linear-gradient(145deg,#0ea5e9,#b1d3e3)",
  "linear-gradient(145deg,#193f6e,#72a5d3)",
  "linear-gradient(145deg,#0a1628,#193f6e)",
  "linear-gradient(145deg,#72a5d3,#b1d3e3)",
];

const FLOAT_TAGS = [
  { label: "# Travel",   top: "12%",  right: "-18px" },
  { label: "# Family",   top: "42%",  right: "-22px" },
  { label: "# 2024",     top: "70%",  right: "-14px" },
];

export default function OrganizeSection({ previewItems = [] }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const imgs = previewItems.filter((i) => i.kind === "image").slice(0, 6);
  const mockItems =
    imgs.length >= 6
      ? imgs
      : [
          ...imgs,
          ...MOCK_GRADS.slice(0, 6 - imgs.length).map((g, i) => ({
            public_id: `__mock_${i}`,
            secure_url: null,
            _bg: g,
          })),
        ];

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#021226", padding: "70px 0", overflow: "hidden", position: "relative" }}
    >
      {/* Ambient orbs */}
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "15%", left: "-8%", width: 620, height: 620, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,107,165,.11) 0%,transparent 60%)" }} />
        <div style={{ position: "absolute", bottom: "8%", right: "-4%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(14,165,233,.07) 0%,transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(14,165,233,.035) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 30px", position: "relative", zIndex: 1 }}>

        {/* ── Centered heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ textAlign: "center", marginBottom: 72 }}
        >
          <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(14,165,233,.1)", color: "#7dd3fc", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 20 }}>
            Smart Organization
          </span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 800, color: "#ffffff", lineHeight: 1.08, marginBottom: 20 }}>
            Every Memory,<br />
            <span style={{ background: "linear-gradient(135deg,#7dd3fc,#a5f3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Perfectly Organized
            </span>
          </h2>
          <p style={{ fontSize: "clamp(16px, 1.8vw, 20px)", color: "white", lineHeight: 1.82, maxWidth: 560, margin: "0 auto" }}>
            PhotoVault structures your uploads automatically. Smart folders,
            instant filters, and blazing-fast search — so you spend less time
            hunting and more time reliving.
          </p>
        </motion.div>

        {/* ── Two-column grid ── */}
        <div
          style={{ display: "grid", gap: 64, alignItems: "center" }}
          className="grid-cols-1 lg:grid-cols-2"
        >
        {/* ════ LEFT — features list ════ */}
        <div>
          <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {FEATURES.map(({ Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.22 + i * 0.1 }}
                style={{ display: "flex", gap: 18, alignItems: "flex-start" }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(14,165,233,.1)", border: "1px solid rgba(14,165,233,.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon style={{ width: 20, height: 20, color: "#7dd3fc" }} />
                </div>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 900, color: "#a5f3fc", marginBottom: 5 }}>{title}</div>
                  <div style={{ fontSize: 17, color: "white", lineHeight: 1.65 }}>{desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ════ RIGHT — floating mockup ════ */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.18 }}
          style={{ position: "relative" }}
        >
          {/* Glow halo behind the card */}
          <div aria-hidden style={{ position: "absolute", inset: -24, borderRadius: 40, background: "radial-gradient(ellipse,rgba(14,165,233,.12) 0%,transparent 70%)", filter: "blur(16px)" }} />

          {/* Card */}
          <div style={{ position: "relative", borderRadius: 26, background: "linear-gradient(135deg,rgba(59,107,165,.28),rgba(14,165,233,.12))", padding: 2, boxShadow: "0 0 64px rgba(14,165,233,.12), 0 0 0 1px rgba(14,165,233,.1)" }}>
            <div style={{ borderRadius: 24, background: "#051830", padding: 20 }}>

              {/* Fake browser bar */}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 18 }}>
                <div style={{ display: "flex", gap: 6 }}>
                  {["#ef4444", "#f59e0b", "#22c55e"].map((c) => (
                    <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: c }} />
                  ))}
                </div>
                <div style={{ flex: 1, height: 24, borderRadius: 8, background: "rgba(255,255,255,.05)", display: "flex", alignItems: "center", paddingLeft: 12 }}>
                  <span style={{ fontSize: 10, color: "rgba(255,255,255,.28)", fontFamily: "monospace" }}>photovault.app / gallery</span>
                </div>
              </div>

              {/* Photo grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8 }}>
                {mockItems.slice(0, 6).map((item, i) => (
                  <motion.div
                    key={item.public_id}
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.42, delay: 0.44 + i * 0.07 }}
                    whileHover={{ scale: 1.04, zIndex: 2 }}
                    style={{ borderRadius: 10, overflow: "hidden", aspectRatio: "4/3", position: "relative", cursor: "pointer" }}
                  >
                    {item.secure_url ? (
                      <img src={item.secure_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} draggable={false} />
                    ) : (
                      <div style={{ width: "100%", height: "100%", background: item._bg }} />
                    )}
                    {/* Hover overlay */}
                    <div style={{ position: "absolute", inset: 0, background: "rgba(14,165,233,.0)", transition: "background .2s" }} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating tag badges */}
          {FLOAT_TAGS.map(({ label, top, right }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, x: 14 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.42, delay: 0.85 + i * 0.12 }}
              style={{
                position: "absolute",
                top,
                right,
                padding: "6px 14px",
                borderRadius: 9999,
                background: "linear-gradient(135deg,#0ea5e9,#3b82f6)",
                color: "#ffffff",
                fontSize: 12,
                fontWeight: 700,
                boxShadow: "0 6px 20px rgba(14,165,233,.45)",
                whiteSpace: "nowrap",
                zIndex: 10,
              }}
            >
              {label}
            </motion.div>
          ))}
        </motion.div>
        </div> {/* ── end grid ── */}
      </div>
    </section>
  );
}
