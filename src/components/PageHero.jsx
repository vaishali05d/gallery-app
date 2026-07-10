"use client";

import { motion } from "framer-motion";

export default function PageHero({ eyebrow, title, highlight, subtitle, meta }) {
  return (
    <section
      className="min-h-[50vh] flex items-center justify-center px-6 pt-20 sm:pt-24 pb-12"
      style={{ backgroundColor: "#060f1e", overflow: "hidden", position: "relative" }}
    >
      {/* ambient glow — slow breathing pulse */}
      <motion.div
        aria-hidden
        animate={{ opacity: [0.45, 0.85, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: -140, right: -120, width: 440, height: 440, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,107,165,.12) 0%,transparent 65%)", pointerEvents: "none" }}
      />
      <motion.div
        aria-hidden
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ position: "absolute", bottom: -160, left: -120, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle,rgba(14,165,233,.10) 0%,transparent 65%)", pointerEvents: "none" }}
      />

      <div className="max-w-3xl mx-auto text-center relative" style={{ zIndex: 1 }}>
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(14,165,233,.1)", color: "#7dd3fc", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 22 }}
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          style={{ fontSize: "clamp(2.2rem,4.5vw,3.3rem)", fontWeight: 900, color: "#fff", lineHeight: 1.08, letterSpacing: "-0.03em", marginBottom: 16 }}
        >
          {title}
          {highlight && (
            <>
              <br />
              <span style={{ background: "linear-gradient(135deg,#7dd3fc,#a5f3fc)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                {highlight}
              </span>
            </>
          )}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            style={{ fontSize: "clamp(16px, 1.8vw, 19px)", color: "white", lineHeight: 1.78, maxWidth: 560, margin: "0 auto" }}
          >
            {subtitle}
          </motion.p>
        )}

        {meta && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.26 }}
            style={{ fontSize: 14, color: "white", marginTop: 18 }}
          >
            {meta}
          </motion.p>
        )}
      </div>
    </section>
  );
}
