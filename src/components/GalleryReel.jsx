"use client";

import { motion, useAnimationFrame, useMotionValue } from "framer-motion";

/* ─── Card geometry ─────────────────────────────────────────── */
const IMG_W   = 150;
const IMG_H   = 192;
const PAD_H   = 10;    // left / right / top frame padding
const PAD_B   = 36;    // bottom polaroid label space
const CARD_W  = IMG_W + PAD_H * 2;      // 170
const CARD_H  = IMG_H + PAD_H + PAD_B; // 238
const GAP     = 30;
const STRIDE  = CARD_W + GAP;           // 200
const SPEED   = 36;                     // px / second  LEFT → RIGHT

/* Rope SVG height — cards start paddingTop below the section top */
const ROPE_H = 68;

/* Alternating rotation angles */
const ROTS = [-8, 5, -5, 9, -3, 7, -7, 4, -6, 8, -4, 6];

const FALLBACK = [
  "linear-gradient(145deg,#193f6e,#3b6ba5)",
  "linear-gradient(145deg,#3b6ba5,#72a5d3)",
  "linear-gradient(145deg,#72a5d3,#b1d3e3)",
  "linear-gradient(145deg,#0a1628,#193f6e)",
  "linear-gradient(145deg,#b1d3e3,#72a5d3)",
  "linear-gradient(145deg,#3b6ba5,#193f6e)",
  "linear-gradient(145deg,#193f6e,#b1d3e3)",
  "linear-gradient(145deg,#0a1628,#3b6ba5)",
];

export default function GalleryReel({ previewItems }) {
  const imgs = (previewItems || []).filter((i) => i.kind === "image");

  const base =
    imgs.length >= 6
      ? imgs
      : [
          ...imgs,
          ...FALLBACK.slice(0, 8 - imgs.length).map((g, i) => ({
            public_id: `__reel_${i}`,
            secure_url: null,
            kind: "placeholder",
            _bg: g,
          })),
        ];

  const N        = base.length;
  const repeated = [...base, ...base, ...base, ...base];
  const loopW    = N * STRIDE;

  /* LEFT → RIGHT: x starts at -loopW, climbs to 0, then resets */
  const x = useMotionValue(-loopW);

  useAnimationFrame((_, delta) => {
    let next = x.get() + (SPEED * delta) / 1000;
    if (next >= 0) next -= loopW;
    x.set(next);
  });

  return (
    <section
      style={{
        position: "relative",
        background: "var(--gradient-dark)",
        overflow: "hidden",
        padding: "72px 0 60px",
      }}
    >
      {/* ── Center radial glow ── */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 72% 55% at 50% 52%, rgba(59,107,165,.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* ── Header ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          textAlign: "center",
          padding: "0 24px",
          marginBottom: 54,
        }}
      >
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.48 }}
          style={{
            display: "inline-block",
            padding: "4px 16px",
            borderRadius: 9999,
            fontSize: 11,
            fontWeight: 700,
            letterSpacing: ".15em",
            textTransform: "uppercase",
            border: "1px solid rgba(177,211,227,.22)",
            color: "rgba(177,211,227,.65)",
            marginBottom: 18,
          }}
        >
          Gallery Reel
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.58, delay: 0.06 }}
          style={{
            fontSize: "clamp(1.85rem,4vw,2.85rem)",
            fontWeight: 900,
            color: "white",
            letterSpacing: "-0.025em",
            lineHeight: 1.1,
            marginBottom: 14,
          }}
        >
          Your Memories, on the Reel
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          style={{
            fontSize: 16,
            color: "rgba(177,211,227,.62)",
            maxWidth: 460,
            margin: "0 auto",
            lineHeight: 1.74,
          }}
        >
          Slide through every captured moment — your gallery presented as a
          cinematic slideshow, beautifully framed and endlessly in motion.
        </motion.p>
      </div>

      {/* ── Reel area ── */}
      <div style={{ position: "relative" }}>

        {/* ── Catenary rope SVG (static, above the cards) ── */}
        <svg
          aria-hidden="true"
          style={{
            display: "block",
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: ROPE_H,
            zIndex: 8,
            pointerEvents: "none",
          }}
          viewBox={`0 0 1440 ${ROPE_H}`}
          preserveAspectRatio="none"
        >
          <defs>
            <filter id="rg" x="-5%" y="-100%" width="110%" height="300%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* Drop shadow */}
          <path
            d={`M 0 16 C 480 ${ROPE_H - 2}, 960 ${ROPE_H - 2}, 1440 16`}
            fill="none"
            stroke="rgba(0,0,0,.4)"
            strokeWidth="3.5"
          />
          {/* Glowing base */}
          <path
            d={`M 0 16 C 480 ${ROPE_H - 2}, 960 ${ROPE_H - 2}, 1440 16`}
            fill="none"
            stroke="rgba(59,107,165,.45)"
            strokeWidth="3"
            filter="url(#rg)"
          />
          {/* Dashed bright rope */}
          <path
            d={`M 0 16 C 480 ${ROPE_H - 2}, 960 ${ROPE_H - 2}, 1440 16`}
            fill="none"
            stroke="rgba(177,211,227,.72)"
            strokeWidth="1.5"
            strokeDasharray="8 5"
          />
          {/* End-hook circles */}
          <circle cx="8"    cy="16" r="6" fill="rgba(177,211,227,.25)" stroke="rgba(177,211,227,.75)" strokeWidth="1.5" />
          <circle cx="1432" cy="16" r="6" fill="rgba(177,211,227,.25)" stroke="rgba(177,211,227,.75)" strokeWidth="1.5" />
        </svg>

        {/* ── Scrolling track ── */}
        <div
          style={{
            overflow: "hidden",
            paddingTop: ROPE_H - 14,   // cards start 14px inside the rope area so pins touch the rope
            paddingBottom: 24,
            maskImage:
              "linear-gradient(to right,transparent 0%,black 5%,black 95%,transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to right,transparent 0%,black 5%,black 95%,transparent 100%)",
          }}
        >
          <motion.div style={{ x, display: "flex", gap: GAP, alignItems: "flex-start" }}>
            {repeated.map((item, i) => (
              <PolaroidCard
                key={`${item.public_id}-${i}`}
                item={item}
                rotation={ROTS[i % ROTS.length]}
              />
            ))}
          </motion.div>
        </div>

        {/* ── Film-strip footer ── */}
        <FilmStrip />
      </div>
    </section>
  );
}

/* ─── Polaroid card ────────────────────────────────────────── */
function PolaroidCard({ item, rotation }) {
  return (
    <motion.div
      whileHover={{ scale: 1.09, y: -12 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      style={{
        flexShrink: 0,
        width: CARD_W,
        backgroundColor: "#fff",
        borderRadius: 3,
        padding: `${PAD_H}px ${PAD_H}px ${PAD_B}px`,
        rotate: rotation,
        transformOrigin: "top center",
        boxShadow:
          "0 16px 52px rgba(0,0,0,.55), 0 2px 10px rgba(0,0,0,.35), inset 0 0 0 0.5px rgba(0,0,0,.06)",
        cursor: "pointer",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Pin — visually connects card to the rope above */}
      <div
        style={{
          position: "absolute",
          top: -6,
          left: "50%",
          transform: "translateX(-50%)",
          width: 11,
          height: 11,
          borderRadius: "50%",
          backgroundColor: "rgba(100,155,210,.9)",
          border: "1.5px solid rgba(177,211,227,.95)",
          boxShadow:
            "0 0 10px rgba(114,165,211,.7), 0 2px 4px rgba(0,0,0,.35)",
          zIndex: 3,
        }}
      />

      {/* Photo area */}
      <div
        style={{
          width: "100%",
          height: IMG_H,
          overflow: "hidden",
          backgroundColor: "#d0dce8",
        }}
      >
        {item.secure_url ? (
          <img
            src={item.secure_url}
            alt=""
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            loading="lazy"
            draggable={false}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", background: item._bg }} />
        )}
      </div>

      {/* Polaroid label */}
      <div
        style={{
          marginTop: 9,
          fontSize: 9,
          color: "#c0c0c0",
          textAlign: "center",
          fontFamily: "monospace",
          letterSpacing: ".08em",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          userSelect: "none",
        }}
      >
        {item.public_id?.split("/").pop()?.replace(/\.[^.]+$/, "") || "memory"}
      </div>
    </motion.div>
  );
}

/* ─── Film-strip footer decoration ─────────────────────────── */
function FilmStrip() {
  const holes = Array.from({ length: 8 });
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        paddingTop: 14,
        paddingBottom: 4,
      }}
    >
      {holes.map((_, i) => (
        <div
          key={`l${i}`}
          style={{
            width: 15,
            height: 10,
            borderRadius: 2,
            backgroundColor: "rgba(177,211,227,.13)",
            border: "1px solid rgba(177,211,227,.1)",
          }}
        />
      ))}
      {/* Center lens */}
      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          border: "2px solid rgba(177,211,227,.28)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 6px",
        }}
      >
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "rgba(177,211,227,.28)",
          }}
        />
      </div>
      {holes.map((_, i) => (
        <div
          key={`r${i}`}
          style={{
            width: 15,
            height: 10,
            borderRadius: 2,
            backgroundColor: "rgba(177,211,227,.13)",
            border: "1px solid rgba(177,211,227,.1)",
          }}
        />
      ))}
    </div>
  );
}
