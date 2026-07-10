"use client";

import { motion, useAnimationFrame, useMotionValue, useTransform } from "framer-motion";
import { useRef, useState } from "react";

/* ─── Geometry ───────────────────────────────────────────────── */
const IMG_W  = 178;
const IMG_H  = 218;
const PAD    = 11;
const PAD_B  = 44;
const CARD_W = IMG_W + PAD * 2;   // 200
const GAP    = 22;
const STRIDE = CARD_W + GAP;      // 222
const SPEED  = 40;
const ARC_H  = 90;                // px — center cards rise this far above edge cards

/* Subtle z-tilt for natural polaroid feel */
const ROTS   = [-2.4, 1.4, -2.0, 2.2, -1.0, 2.3, -2.3, 0.9, -2.4, 1.6, -1.8, 2.1];
/* Float stagger delays (s) */
const FLOATS = [0, 0.45, 0.9, 1.35, 0.22, 0.67, 1.12, 0.18, 0.61, 1.07, 0.38, 0.83];

const FALLBACK = [
  "linear-gradient(145deg,#071A35,#1e4d8a)",
  "linear-gradient(145deg,#0B2347,#2d6ba0)",
  "linear-gradient(145deg,#102C5B,#4a8fc0)",
  "linear-gradient(145deg,#071A35,#0d3a6e)",
  "linear-gradient(145deg,#0B2347,#1a5585)",
  "linear-gradient(145deg,#102C5B,#2d7ab0)",
  "linear-gradient(145deg,#071A35,#1e4d8a)",
  "linear-gradient(145deg,#0B2347,#4a8fc0)",
];

const PARTICLES = [
  { x: 6,  y: 20, r: 2.5, dur: 4.2, del: 0.0  },
  { x: 14, y: 66, r: 1.8, dur: 5.5, del: 1.1  },
  { x: 23, y: 36, r: 3.0, dur: 3.8, del: 0.5  },
  { x: 34, y: 76, r: 2.0, dur: 6.2, del: 1.6  },
  { x: 48, y: 12, r: 2.8, dur: 4.7, del: 0.9  },
  { x: 57, y: 56, r: 1.6, dur: 5.8, del: 2.0  },
  { x: 65, y: 30, r: 3.0, dur: 4.0, del: 0.3  },
  { x: 74, y: 70, r: 2.2, dur: 5.0, del: 1.3  },
  { x: 83, y: 22, r: 2.6, dur: 5.3, del: 0.7  },
  { x: 91, y: 50, r: 1.8, dur: 4.5, del: 1.9  },
  { x: 9,  y: 46, r: 2.0, dur: 6.0, del: 2.4  },
  { x: 43, y: 84, r: 2.8, dur: 3.6, del: 0.8  },
  { x: 68, y: 8,  r: 1.6, dur: 5.9, del: 1.5  },
  { x: 87, y: 42, r: 3.2, dur: 4.3, del: 0.2  },
];

/* ─────────────────────────────────────────────────────────────── */
export default function RecentReel({ recentItems, onViewAll }) {
  const pausedRef = useRef(false);

  const imgs = (recentItems || []).filter((i) => i.kind === "image");
  const base =
    imgs.length >= 6
      ? imgs
      : [
          ...imgs,
          ...FALLBACK.slice(0, 8 - imgs.length).map((g, i) => ({
            public_id: `__recent_${i}`,
            secure_url: null,
            kind: "placeholder",
            _bg: g,
          })),
        ];

  const N        = base.length;
  const repeated = [...base, ...base, ...base, ...base];
  const loopW    = N * STRIDE;

  const x = useMotionValue(-loopW);

  useAnimationFrame((_, delta) => {
    if (pausedRef.current) return;
    let next = x.get() + (SPEED * delta) / 1000;
    if (next >= 0) next -= loopW;
    x.set(next);
  });

  /* SVG arc geometry — matches card arc formula */
  const svgH      = ARC_H + 60;   // total SVG height
  const arcBottom = ARC_H + 48;   // y of arc at edges (within SVG)
  const arcPeak   = 22;           // y of arc at viewport centre (within SVG)

  return (
    <section
      style={{
        position: "relative",
        background:
          "linear-gradient(180deg,#020b18 0%,#071A35 22%,#0B2347 52%,#071A35 78%,#020b18 100%)",
        overflow: "hidden",
        padding: "96px 0 84px",
      }}
    >
      {/* ── Grid overlay ─────────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute", inset: 0, pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(79,140,255,.032) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(79,140,255,.032) 1px,transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* ── Ambient radial glows ─────────────────────────────── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "-8%", left: "16%", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(79,140,255,.13) 0%,transparent 58%)" }} />
        <div style={{ position: "absolute", bottom: "-10%", right: "10%", width: 580, height: 580, borderRadius: "50%", background: "radial-gradient(circle,rgba(143,211,255,.10) 0%,transparent 60%)" }} />
        <div style={{ position: "absolute", top: "18%", left: "50%", transform: "translateX(-50%)", width: 1000, height: 520, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(79,140,255,.07) 0%,transparent 68%)" }} />
      </div>

      {/* ── Floating particles ───────────────────────────────── */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        {PARTICLES.map((p, i) => (
          <motion.div
            key={i}
            animate={{ y: [0, -14, 0], opacity: [0.14, 0.62, 0.14] }}
            transition={{ duration: p.dur, delay: p.del, repeat: Infinity, ease: "easeInOut" }}
            style={{
              position: "absolute", left: `${p.x}%`, top: `${p.y}%`,
              width: p.r * 2, height: p.r * 2, borderRadius: "50%",
              background: "rgba(79,140,255,.5)",
              boxShadow: `0 0 ${p.r * 3}px rgba(79,140,255,.55)`,
            }}
          />
        ))}
      </div>

      {/* ── Header ───────────────────────────────────────────── */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 24px", marginBottom: 68 }}>

        <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} style={{ marginBottom: 22 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            padding: "5px 18px", borderRadius: 9999,
            fontSize: 11, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase",
            background: "rgba(79,140,255,.1)", border: "1px solid rgba(79,140,255,.28)",
            color: "rgba(143,211,255,.85)",
          }}>
            <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", background: "#4F8CFF", boxShadow: "0 0 8px #4F8CFF", display: "inline-block" }} />
            Your Gallery
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.64, delay: 0.07 }}
          style={{ fontSize: "clamp(2.3rem,5vw,3.8rem)", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20, textShadow: "0 0 80px rgba(79,140,255,.22)" }}
        >
          Relive Your Memories
          <br />
          <span style={{ background: "linear-gradient(90deg,#4F8CFF 0%,#8FD3FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Beautifully
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.52, delay: 0.14 }}
          style={{ fontSize: 17, color: "rgba(143,211,255,.58)", maxWidth: 520, margin: "0 auto", lineHeight: 1.78 }}
        >
          Explore your personal collection through an immersive gallery
          experience designed to bring every memory to life.
        </motion.p>
      </div>

      {/* ── Marquee track ────────────────────────────────────── */}
      <div
        style={{ position: "relative" }}
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        {/* Underglow */}
        <div aria-hidden="true" style={{ position: "absolute", left: 0, right: 0, top: "50%", bottom: "-20px", background: "radial-gradient(ellipse 90% 60% at 50% 100%,rgba(79,140,255,.22) 0%,transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

        {/* SVG curved wire arc */}
        <svg
          aria-hidden="true"
          style={{ display: "block", position: "absolute", top: 0, left: 0, width: "100%", height: svgH, zIndex: 4, pointerEvents: "none" }}
          viewBox={`0 0 1440 ${svgH}`}
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="arc-glow" x="-10%" y="-80%" width="120%" height="260%">
              <feGaussianBlur stdDeviation="3.5" result="b" />
              <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          {/* Drop shadow */}
          <path d={`M 0 ${arcBottom} Q 720 ${arcPeak} 1440 ${arcBottom}`} fill="none" stroke="rgba(0,0,0,.55)" strokeWidth="4.5" />
          {/* Blue glow */}
          <path d={`M 0 ${arcBottom} Q 720 ${arcPeak} 1440 ${arcBottom}`} fill="none" stroke="rgba(79,140,255,.45)" strokeWidth="3.5" filter="url(#arc-glow)" />
          {/* Dashed bright wire */}
          <path d={`M 0 ${arcBottom} Q 720 ${arcPeak} 1440 ${arcBottom}`} fill="none" stroke="rgba(143,211,255,.82)" strokeWidth="1.8" strokeDasharray="10 6" />
          {/* End hooks */}
          <circle cx="6"    cy={arcBottom} r="5.5" fill="rgba(79,140,255,.2)" stroke="rgba(143,211,255,.88)" strokeWidth="1.8" />
          <circle cx="1434" cy={arcBottom} r="5.5" fill="rgba(79,140,255,.2)" stroke="rgba(143,211,255,.88)" strokeWidth="1.8" />
        </svg>

        {/* Scrolling container — paddingTop gives room for the arc */}
        <div
          style={{
            overflow: "hidden",
            paddingTop: ARC_H + 44,
            paddingBottom: 40,
            maskImage: "linear-gradient(to right,transparent 0%,black 7%,black 93%,transparent 100%)",
            WebkitMaskImage: "linear-gradient(to right,transparent 0%,black 7%,black 93%,transparent 100%)",
          }}
        >
          <motion.div style={{ x, display: "flex", gap: GAP, alignItems: "flex-end" }}>
            {repeated.map((item, i) => (
              <GalleryCard
                key={`${item.public_id}-${i}`}
                item={item}
                cardIndex={i}
                x={x}
                rotation={ROTS[i % ROTS.length]}
                floatDelay={FLOATS[i % FLOATS.length]}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── View All button ───────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.52, delay: 0.2 }}
        style={{ textAlign: "center", marginTop: 56, position: "relative", zIndex: 2 }}
      >
        <motion.button
          whileHover={{ scale: 1.07, boxShadow: "0 0 56px rgba(79,140,255,.65), 0 16px 44px rgba(2,11,24,.80)" }}
          whileTap={{ scale: 0.97 }}
          onClick={onViewAll}
          style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            padding: "14px 40px", borderRadius: 14, fontWeight: 700, fontSize: 15,
            background: "linear-gradient(135deg,#1a4a8a 0%,#2d6ba0 55%,#4F8CFF 100%)",
            color: "white", border: "1px solid rgba(79,140,255,.44)", cursor: "pointer",
            boxShadow: "0 10px 36px rgba(2,11,24,.65), 0 0 24px rgba(79,140,255,.22)",
            letterSpacing: ".028em",
          }}
        >
          View All Images
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  );
}

/* ─── Gallery card ───────────────────────────────────────────── */
function GalleryCard({ item, cardIndex, x, rotation, floatDelay }) {
  const [hovered, setHovered] = useState(false);

  /*
   * Dynamic arc Y — parabola keyed to real screen X position.
   * Centre of viewport → arcY = -ARC_H (card sits highest).
   * Viewport edges     → arcY = 0      (card at baseline).
   * Cards smoothly ride the curve as the marquee scrolls.
   */
  const arcY = useTransform(x, (xVal) => {
    const vw     = typeof window !== "undefined" ? window.innerWidth : 1440;
    const cardCX = xVal + cardIndex * STRIDE + CARD_W / 2;  // card centre on screen
    const t      = (cardCX - vw / 2) / (vw / 2);           // –1 … 0 … +1
    const tc     = Math.max(-1.8, Math.min(1.8, t));
    return -ARC_H * Math.max(0, 1 - tc * tc * 0.72);        // parabola arch
  });

  const name = item.public_id?.split("/").pop()?.replace(/\.[^.]+$/, "") || "memory";

  return (
    /* Layer 1 — arc position (reactive MotionValue) */
    <motion.div
      style={{ flexShrink: 0, y: arcY, position: "relative", zIndex: hovered ? 10 : 1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Layer 2 — gentle float oscillation */}
      <motion.div
        animate={{ y: [0, -9, 0] }}
        transition={{ duration: 3.8, delay: floatDelay, repeat: Infinity, ease: "easeInOut" }}
      >
        {/* Layer 3 — hover spring (scale, tilt, shadow) */}
        <motion.div
          animate={{
            scale:     hovered ? 1.09 : 1,
            rotateZ:   hovered ? 0 : rotation,
            y:         hovered ? -12 : 0,
            boxShadow: hovered
              ? "0 50px 120px rgba(0,0,0,.85), 0 0 52px rgba(79,140,255,.46), inset 0 1px 0 rgba(255,255,255,.95)"
              : "0 28px 72px rgba(0,0,0,.62), 0 0 0 1px rgba(255,255,255,.05), inset 0 1px 0 rgba(255,255,255,.80)",
          }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{
            width: CARD_W,
            background: "rgba(255,255,255,0.97)",
            borderRadius: 20,
            padding: `${PAD}px ${PAD}px ${PAD_B}px`,
            transformOrigin: "top center",
            cursor: "pointer",
            position: "relative",
            border: "1px solid rgba(255,255,255,.88)",
          }}
        >
          {/* Pin — connects card to the arc wire above */}
          <div style={{
            position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
            width: 12, height: 12, borderRadius: "50%",
            backgroundColor: "rgba(30,77,138,.92)",
            border: "1.5px solid rgba(79,140,255,.96)",
            boxShadow: "0 0 12px rgba(79,140,255,.8), 0 2px 4px rgba(0,0,0,.5)",
            zIndex: 4,
          }} />

          {/* Gloss / reflection */}
          <div style={{
            position: "absolute", top: 0, left: 0, right: 0, height: "44%",
            background: "linear-gradient(180deg,rgba(255,255,255,.52) 0%,rgba(255,255,255,0) 100%)",
            borderRadius: "20px 20px 0 0", pointerEvents: "none", zIndex: 3,
          }} />

          {/* Photo */}
          <div style={{ width: "100%", height: IMG_H, overflow: "hidden", borderRadius: 12, position: "relative", backgroundColor: "#071A35" }}>
            {item.secure_url ? (
              <motion.img
                src={item.secure_url} alt={name}
                animate={{ scale: hovered ? 1.07 : 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                loading="lazy" draggable={false}
              />
            ) : (
              <div style={{ width: "100%", height: "100%", background: item._bg }} />
            )}

            {/* Title overlay on hover */}
            <motion.div
              animate={{ opacity: hovered ? 1 : 0 }}
              transition={{ duration: 0.22 }}
              style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(0deg,rgba(7,26,53,.94) 0%,rgba(7,26,53,.18) 58%,transparent 100%)",
                display: "flex", alignItems: "flex-end", padding: "12px 10px",
              }}
            >
              <span style={{ color: "white", fontSize: 11, fontWeight: 600, letterSpacing: ".06em", textTransform: "capitalize" }}>
                {name}
              </span>
            </motion.div>
          </div>

          {/* Polaroid label */}
          <div style={{
            marginTop: 13, fontSize: 9, color: "#94a3b8",
            textAlign: "center", fontFamily: "monospace", letterSpacing: ".1em",
            overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", userSelect: "none",
          }}>
            {name}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
