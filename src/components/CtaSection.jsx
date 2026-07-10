"use client";

import { motion, useInView } from "framer-motion";
import { ArrowRight, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 25,  suffix: " GB",  label: "Free Storage"      },
  { target: 100, suffix: "%",    label: "Private & Secure"  },
  { target: 0,   suffix: " Ads", label: "Zero Distractions" },
];

function Counter({ target, suffix, inView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView || target === 0) { setCount(target); return; }
    let current = 0;
    const totalMs  = 1400;
    const interval = 16;
    const step     = target / (totalMs / interval);
    const id = setInterval(() => {
      current += step;
      if (current >= target) { setCount(target); clearInterval(id); }
      else setCount(Math.floor(current));
    }, interval);
    return () => clearInterval(id);
  }, [inView, target]);

  return <>{count}{suffix}</>;
}

export default function CtaSection({ onUploadClick, onExploreClick }) {
  const ref   = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      style={{ backgroundColor: "#ffffff", padding: "70px 0", overflow: "hidden", position: "relative" }}
    >
      {/* Dot pattern */}
      <div
        aria-hidden
        style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(25,63,110,.055) 1px,transparent 1px)", backgroundSize: "28px 28px", pointerEvents: "none" }}
      />

      {/* Soft colour wash at the bottom */}
      <div
        aria-hidden
        style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "40%", background: "linear-gradient(to top,rgba(25,63,110,.04),transparent)", pointerEvents: "none" }}
      />

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 30px", textAlign: "center", position: "relative", zIndex: 1 }}>

        {/* ── Stats ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ display: "flex", justifyContent: "center", gap: 56, flexWrap: "wrap", marginBottom: 40 }}
        >
          {STATS.map(({ target, suffix, label }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div style={{ fontSize: "clamp(2.2rem,4vw,3.2rem)", fontWeight: 900, color: "#193f6e", lineHeight: 1, letterSpacing: "-0.02em" }}>
                <Counter target={target} suffix={suffix} inView={inView} />
              </div>
              <div style={{ fontSize: 16, color: "#94a3b8", marginTop: 7, fontWeight: 500 }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Thin divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.28 }}
          style={{ height: 3, background: "linear-gradient(to right,transparent,rgba(25,63,110,.12),)", marginBottom: 30 }}
        />

        {/* ── Heading ── */}
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.3 }}
          style={{ fontSize: "clamp(2.4rem,4.5vw,3.8rem)", fontWeight: 900, color: "#0f172a", lineHeight: 1.04, letterSpacing: "-0.03em", marginBottom: 22 }}
        >
          Ready to build<br />
          <span style={{ background: "linear-gradient(135deg,#193f6e,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            your vault?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.38 }}
          style={{ fontSize: "clamp(17px, 1.8vw, 20px)", color: "#64748b", lineHeight: 1.78, marginBottom: 44, maxWidth: 460, margin: "0 auto 44px" }}
        >
          Start uploading your memories in seconds. No sign-up friction,
          no storage limits you'll hit on day one.
        </motion.p>

        {/* ── Buttons ── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.46 }}
          style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", marginBottom: 36 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 14px 40px rgba(25,63,110,.38)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onUploadClick}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 34px", borderRadius: 16, fontWeight: 700, fontSize: 15, background: "linear-gradient(135deg,#193f6e,#3b82f6)", color: "#ffffff", border: "none", cursor: "pointer", boxShadow: "0 10px 30px rgba(25,63,110,.28)" }}
          >
            <Upload style={{ width: 17, height: 17 }} />
            Start Uploading
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "rgba(25,63,110,.06)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onExploreClick}
            style={{ display: "flex", alignItems: "center", gap: 10, padding: "16px 28px", borderRadius: 16, fontWeight: 600, fontSize: 15, backgroundColor: "transparent", color: "#193f6e", border: "1.5px solid rgba(25,63,110,.18)", cursor: "pointer" }}
          >
            View Gallery
            <ArrowRight style={{ width: 17, height: 17 }} />
          </motion.button>
        </motion.div> */}

        {/* ── Fine print ── */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.58 }}
          style={{ fontSize: "clamp(16px, 1.4vw, 18px)", color: "#193f6e", letterSpacing: ".01em" }}
        >
          ✦ Free forever on personal use &nbsp;·&nbsp; No credit card required &nbsp;·&nbsp; Delete anytime
        </motion.p>
      </div>
    </section>
  );
}
