"use client";

import { motion, useInView } from "framer-motion";
import { Cloud, Lock, ShieldCheck } from "lucide-react";
import { useRef } from "react";

const FEATURES = [
  {
    Icon: ShieldCheck,
    color: "#193f6e",
    glow: "rgba(25,63,110,.12)",
    badge: "No Tracking",
    title: "Zero Data Mining",
    desc: "We never scan, analyse, or sell your photos. What's yours stays yours — always, without exception.",
  },
  {
    Icon: Lock,
    color: "#0ea5e9",
    glow: "rgba(14,165,233,.12)",
    badge: "256-bit SSL",
    title: "Secured Storage",
    desc: "All media lives in your own Cloudinary vault with industry-standard encryption at rest and in transit.",
  },
  {
    Icon: Cloud,
    color: "#3b6ba5",
    glow: "rgba(59,107,165,.12)",
    badge: "Full Control",
    title: "Your Cloud, Your Rules",
    desc: "Bring your own Cloudinary account. Pull the plug any time — no lock-in, no hidden tiers, no surprises.",
  },
];

const TRUST = ["SSL Secured", "No Ads", "No Analytics", "GDPR Friendly", "Open API"];

export default function PrivacySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#F8FAFC", padding: "50px 0", overflow: "hidden", position: "relative" }}
    >
      {/* Faint top divider wave */}
      <div aria-hidden style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(to right,transparent,rgba(25,63,110,.08),transparent)" }} />

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 30px" }}>

        {/* ── Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
          style={{ textAlign: "center", marginBottom: 40 }}
        >
          <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(25,63,110,.06)", color: "#3b6ba5", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 20 }}>
            Privacy First
          </span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,3rem)", fontWeight: 800, color: "#0f172a", lineHeight: 1.08, marginBottom: 18 }}>
            Built for Privacy.<br />Designed for You.
          </h2>
          <p style={{ fontSize: "clamp(17px, 1.8vw, 20px)", color: "#64748b", maxWidth: 520, margin: "0 auto", lineHeight: 1.78 }}>
            Your memories are deeply personal. PhotoVault treats them that way —
            no tracking, no scanning, no compromises.
          </p>
        </motion.div>

        {/* ── Cards ── */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24, marginBottom: 40 }}>
          {FEATURES.map(({ Icon, color, glow, badge, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 44 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.13 }}
              whileHover={{ y: -8, boxShadow: `0 8px 0 rgba(25,63,110,.2), 0 16px 0 rgba(25,63,110,.1), 0 28px 56px ${glow}` }}
              style={{
                background: "#ffffff",
                borderRadius: 24,
                padding: "20px 32px",
                border: "2px solid #64748b",
                boxShadow: "0 4px 0 rgba(25,63,110,.18), 0 8px 0 rgba(25,63,110,.1), 0 16px 40px rgba(25,63,110,.12)",
                cursor: "default",
                transition: "box-shadow .3s, transform .3s",
              }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, background: glow, border: `1.5px solid ${color}22`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24 }}>
                <Icon style={{ width: 26, height: 26, color }} />
              </div>
              <span style={{ display: "inline-block", padding: "3px 10px", borderRadius: 9999, backgroundColor: glow, color, fontSize: 11, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 14 }}>
                {badge}
              </span>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: "clamp(16px, 1.5vw, 18px)", color: "#64748b", lineHeight: 1.72 , fontWeight: 700}}>{desc}</p>
            </motion.div>
          ))}
        </div>

        {/* ── Trust strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.52 }}
          style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}
        >
          {TRUST.map((t) => (
            <span
              key={t}
              style={{ padding: "8px 20px", borderRadius: 9999, border: "2px solid #64748b", fontSize: 16, fontWeight: 600, color: "#3b6ba5", backgroundColor: "rgba(25,63,110,.04)" }}
            >
              ✓ {t}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
