"use client";

import { motion } from "framer-motion";
import { FolderOpen, Lock, Share2 } from "lucide-react";

/*
 * The 4-image grid mimics the reference:
 * each image only rounds its OUTER corner (the one facing away from the centre),
 * so together the four tiles form a single squircle-shaped composition.
 *
 *  ┌──────┬──────┐
 *  │ TL   │  TR  │
 *  ├──────┼──────┤
 *  │ BL   │  BR  │
 *  └──────┴──────┘
 */
const OUTER_RADIUS = 66;   // outer-corner radius (large)
const INNER_RADIUS = 1;    // inner-corner radius (small)
const R = OUTER_RADIUS;
const r = INNER_RADIUS;

// CSS border-radius shorthand: top-left  top-right  bottom-right  bottom-left
const CORNERS = [
  `${r}px ${R}px ${r}px ${R}px`,   // top-left tile
  `${R}px ${r}px ${R}px ${r}px`,   // top-right tile
  `${R}px ${r}px ${R}px ${r}px`,   // bottom-left tile
  `${r}px ${R}px ${r}px ${R}px`,   // bottom-right tile
];

const FALLBACK = [
  "linear-gradient(145deg,#193f6e,#3b6ba5)",
  "linear-gradient(145deg,#3b6ba5,#72a5d3)",
  "linear-gradient(145deg,#72a5d3,#b1d3e3)",
  "linear-gradient(145deg,#193f6e,#72a5d3)",
];

const FEATURES = [
  {
    icon: Lock,
    title: "Private & Secure",
    desc: "Your photos are stored safely on Cloudinary using your own credentials — nobody else can access them.",
  },
  {
    icon: FolderOpen,
    title: "Smart Organisation",
    desc: "Automatically organised into folders. Browse by album, filter by type, or search by name in seconds.",
  },
  {
    icon: Share2,
    title: "Access Anywhere",
    desc: "Your entire gallery in your pocket. View and manage every photo from any device, any time.",
  },
];

/* ── Framer Motion variants ──────────────────────────────────── */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};
const fadeUp = {
  hidden:  { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function GalleryIntro({ previewItems, onExploreClick }) {
  const imgs = (previewItems || []).filter((i) => i.kind === "image").slice(0, 4);

  const tiles =
    imgs.length >= 4
      ? imgs
      : [
          ...imgs,
          ...FALLBACK.slice(0, 4 - imgs.length).map((g, i) => ({
            public_id: `__intro_${i}`,
            secure_url: null,
            _bg: g,
          })),
        ];

  return (
    <section
      style={{
        backgroundColor: "#f0f7fa",
        paddingTop: 96,
        paddingBottom: 96,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background orbs */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div
          style={{
            position: "absolute",
            top: "10%",
            left: "-8%",
            width: 480,
            height: 480,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(59,107,165,.07) 0%,transparent 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "-5%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle,rgba(114,165,211,.08) 0%,transparent 70%)",
          }}
        />
      </div>

      {/*
       * max-w-7xl mx-auto  →  matches the navbar's container exactly (1280px)
       * px-4 sm:px-6 lg:px-8  →  responsive horizontal padding
       * flex-col lg:flex-row  →  stack on mobile, side-by-side on desktop
       * items-start  →  top-align both columns (fixes the image drift)
       */}
      {/* grid-cols-[500px_1fr]  →  left column exactly 500 px, right takes the rest.
          Change 500px to any value you like — e.g. 560px, 45%, etc.          */}
      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[2fr_1.8fr] items-start gap-8 lg:gap-12"
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* ════ LEFT — 2×2 image grid ════ */}
        <motion.div
          initial={{ opacity: 0, x: -36 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="w-full"
        >
          {/* Outer wrapper — gradient glow ring */}
          <div
            style={{
              width: "100%",
              padding: 4,
              // borderRadius: OUTER_RADIUS + 4,
              // background:
              //   "linear-gradient(145deg,rgba(177,211,227,.55),rgba(59,107,165,.18))",
              // boxShadow:
              //   "0 24px 64px rgba(25,63,110,.14), 0 4px 16px rgba(25,63,110,.08)",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                // borderRadius: OUTER_RADIUS,
                overflow: "hidden",
                backgroundColor: "#f0f7fa",
              }}
            >
              {tiles.map((item, i) => (
                <motion.div
                  key={item.public_id || i}
                  initial={{ opacity: 0, scale: 0.86 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ scale: 1.04, zIndex: 2 }}
                  style={{
                    aspectRatio: "1 / 1",
                    borderRadius: CORNERS[i],
                    overflow: "hidden",
                    position: "relative",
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
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ════ RIGHT — content ════ */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="w-full min-w-0"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} style={{ marginBottom: 22 }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 14px",
                borderRadius: 9999,
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".12em",
                textTransform: "uppercase",
                border: "1px solid rgba(59,107,165,.18)",
                backgroundColor: "rgba(59,107,165,.07)",
                color: "#3b6ba5",
              }}
            >
              <span
                className="animate-pulse"
                style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#3b6ba5", display: "inline-block" }}
              />
              Your Gallery, Your Story
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            style={{
              fontSize: "clamp(1.9rem, 3.4vw, 2.75rem)",
              fontWeight: 900,
              color: "#193f6e",
              lineHeight: 1.1,
              letterSpacing: "-0.026em",
              marginBottom: 18,
            }}
          >
            Where Every Photo
            <br />
            <span className="gradient-text">Finds Its Frame</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize: "clamp(16px, 1.6vw, 18px)",
              color: "#3b6ba5",
              lineHeight: 1.78,
              marginBottom: 38,
              maxWidth: 460,
            }}
          >
            Your personal gallery — built to preserve, organise, and celebrate
            every moment you've captured. Upload once, access everywhere,
            and cherish your memories for a lifetime.
          </motion.p>

          {/* Feature list */}
          <motion.div
            variants={container}
            style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 42 }}
          >
            {FEATURES.map((feat) => (
              <motion.div
                key={feat.title}
                variants={fadeUp}
                style={{ display: "flex", gap: 16, alignItems: "flex-start" }}
              >
                {/* Icon chip */}
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 12,
                    backgroundColor: "rgba(25,63,110,.07)",
                    border: "1px solid rgba(59,107,165,.18)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "#3b6ba5",
                  }}
                >
                  <feat.icon style={{ width: 17, height: 17 }} />
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 16, color: "#193f6e", marginBottom: 3 }}>
                    {feat.title}
                  </div>
                  <div style={{ fontSize: 16, color: "#72a5d3", lineHeight: 1.65 }}>
                    {feat.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp}>
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: "0 14px 32px rgba(25,63,110,.3)" }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreClick}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "13px 26px",
                borderRadius: 14,
                fontWeight: 700,
                fontSize: 14,
                backgroundColor: "#193f6e",
                color: "#e1ebec",
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 22px rgba(25,63,110,.24)",
              }}
            >
              Explore Gallery
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
