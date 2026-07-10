"use client";

import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
} from "framer-motion";
import { ArrowRight, Images, Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CARD_W  = 188;
const CARD_H  = 132;
const GAP     = 12;
const STRIDE  = CARD_W + GAP;   // 200 px per slot
const SPEED   = 42;             // px / second  →  LEFT to RIGHT

const GRAD = [
  "linear-gradient(135deg,#193f6e,#3b6ba5)",
  "linear-gradient(135deg,#3b6ba5,#72a5d3)",
  "linear-gradient(135deg,#72a5d3,#b1d3e3)",
  "linear-gradient(135deg,#193f6e,#72a5d3)",
  "linear-gradient(135deg,#b1d3e3,#c4d9e8)",
  "linear-gradient(135deg,#3b6ba5,#193f6e)",
];

export default function HeroSection({ onUploadClick, onExploreClick, previewItems }) {
  const imgs = (previewItems || []).filter((i) => i.kind === "image");

  const base =
    imgs.length >= 4
      ? imgs
      : [
          ...imgs,
          ...GRAD.slice(0, 6 - imgs.length).map((g, i) => ({
            public_id: `__ph_${i}`,
            secure_url: null,
            kind: "placeholder",
            _bg: g,
          })),
        ];

  const N         = base.length;
  const repeated  = [...base, ...base, ...base, ...base];
  const loopWidth = N * STRIDE;

  /*
   * LEFT → RIGHT direction:
   * x starts at -loopWidth and climbs toward 0.
   * When x hits 0, reset to -loopWidth — seamless because the repeated
   * strip at positions [0…loopWidth] is identical to [loopWidth…2·loopWidth].
   */
  const x = useMotionValue(-loopWidth);

  const trackRef  = useRef(null);   // carousel overflow container
  const panelRef  = useRef(null);   // featured-image inner box
  const cwRef     = useRef(700);    // live carousel container width
  const lastRef   = useRef(-1);

  /*
   * originRef stores the starting transform for the "card → panel" animation.
   * It is written synchronously (in the rAF callback) before the React state
   * update, so when the new motion.div mounts it can read the correct value
   * via the `initial` function.
   */
  const originRef = useRef({ x: 0, y: 0, scaleX: 0.55, scaleY: 0.22 });

  const [featIdx, setFeatIdx] = useState(0);
  const [featKey, setFeatKey] = useState(0);

  // Keep cwRef accurate on resize
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    cwRef.current = el.offsetWidth;
    const ro = new ResizeObserver(([e]) => {
      cwRef.current = e.contentRect.width;
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    let next = x.get() + (SPEED * delta) / 1000;
    if (next >= 0) next -= loopWidth;   // seamless loop reset
    x.set(next);

    const cw = cwRef.current;

    /*
     * Which item sits at the RIGHT edge of the carousel?
     * Item i in the repeated array is at viewport-x = i·STRIDE + next.
     * Rightmost = largest i where that position ≤ cw − CARD_W·0.5
     * (triggers when the card is ≥50 % visible on the right side).
     */
    const rawIdx = Math.floor((cw - CARD_W * 0.5 - next) / STRIDE);
    const idx    = ((rawIdx % N) + N) % N;

    if (idx !== lastRef.current) {
      lastRef.current = idx;

      /*
       * Measure positions NOW — synchronously, before the React render —
       * so the motion.div's `initial` function finds the correct values.
       *
       * We project from the approximate center of the rightmost carousel card
       * to the center of the featured panel, giving a "card expands into panel"
       * physical connection.
       */
      const track = trackRef.current;
      const panel = panelRef.current;
      if (track && panel) {
        const tR = track.getBoundingClientRect();
        const pR = panel.getBoundingClientRect();

        const cardCX = tR.right  - CARD_W * 0.5;
        const cardCY = tR.top    + CARD_H * 0.5;
        const panCX  = pR.left   + pR.width  * 0.5;
        const panCY  = pR.top    + pR.height * 0.5;

        originRef.current = {
          x:      cardCX - panCX,                   // negative → card is left of panel
          y:      cardCY - panCY,                   // positive → card is below panel center
          scaleX: CARD_W / pR.width,
          scaleY: CARD_H / pR.height,
        };
      }

      setFeatIdx(idx);
      setFeatKey((k) => k + 1);
    }
  });

  const featured = base[featIdx];

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        backgroundColor: "#0d2a4a",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ── Blurred featured-image background ── */}
      <AnimatePresence>
        <motion.div
          key={`bg-${featKey}`}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 0,
          }}
        >
          {featured?.secure_url ? (
            <img
              src={featured.secure_url}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "blur(2px) saturate(1)",
                transform: "scale(1.08)",
                transformOrigin: "center center",
              }}
              draggable={false}
            />
          ) : (
            <div
              style={{
                width: "100%",
                height: "100%",
                background: featured?._bg || GRAD[0],
                filter: "blur(28px)",
                transform: "scale(1.08)",
              }}
            />
          )}
          {/* Dark overlay so text stays legible */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(135deg,rgba(10,26,50,.82) 0%,rgba(10,26,50,.65) 100%)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* ── Ambient background ── */}
      <div
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 1 }}
      >
        <div style={{ position: "absolute", top: -200, left: -200, width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle,rgba(59,107,165,.09) 0%,transparent 65%)" }} />
        <div style={{ position: "absolute", bottom: -160, right: -160, width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(114,165,211,.11) 0%,transparent 65%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(177,211,227,.18) 1px,transparent 1px)", backgroundSize: "32px 32px", opacity: .35 }} />
      </div>

      {/* ── Two-column wrapper ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          gap: 16,
          // maxWidth: 1200,
          margin: "0 auto",
          width: "100%",
          paddingLeft: 30,
          paddingRight: 30,
          paddingBottom: 36,
          position: "relative",
          zIndex: 10,
          // sits above the blurred bg (z:0) and ambient (z:1)
          boxSizing: "border-box",
        }}
        className="max-w-7xl pt-18 sm:pt-22"
      >
        {/* ════ LEFT column ════ */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>

          {/* Text block – flex-1 pushes track to the bottom */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 40 }}>

            {/* Badge */}
            {/* <motion.div
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .5 }} style={{ marginBottom: 26 }}
            >
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 14px", borderRadius: 9999, fontSize: 12, fontWeight: 600, border: "1px solid rgba(177,211,227,.28)", backgroundColor: "rgba(255,255,255,.08)", color: "#b1d3e3" }}>
                <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#72a5d3", display: "inline-block" }} />
                Your personal cloud gallery
              </span>
            </motion.div> */}

            {/* H1 */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .65, delay: .08 }}
              style={{ fontWeight: 1000, lineHeight: 1.06, letterSpacing: "-0.03em", marginBottom: 20, fontSize: "clamp(2.6rem,4.5vw,5rem)", color: "#ffffff", paddingTop:"30px" }}
            >
              Your Personal
              <br />
              <span style={{ background: "linear-gradient(135deg,#7dd3fc,#a5f3fc,#ffffff)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Photo Vault</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .55, delay: .18 }}
              style={{ fontSize: "clamp(18px, 2vw, 22px)", color: "white", lineHeight: 1.4, marginBottom: 32, maxWidth: 440 }}
            >
              Store, organize, and relive your memories. No Google Photos
              limits — your gallery, your rules.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .5, delay: .26 }}
              style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 40 }}
            >
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}
                onClick={onUploadClick}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 24px", borderRadius: 16, fontWeight: 600, fontSize: 18, background: "linear-gradient(135deg,#3b82f6,#0ea5e9)", color: "#ffffff", border: "none", cursor: "pointer", boxShadow: "0 8px 28px rgba(14,165,233,.45)" }}
              >
                <Upload style={{ width: 16, height: 16 }} />
                Upload Media
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.04 }} whileTap={{ scale: .97 }}
                onClick={onExploreClick}
                style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 24px", borderRadius: 16, fontWeight: 600, fontSize: 18, backgroundColor: "rgba(255,255,255,.12)", color: "#ffffff", border: "1px solid rgba(255,255,255,.3)", cursor: "pointer", backdropFilter: "blur(10px)" }}
              >
                Explore Gallery
                <ArrowRight style={{ width: 16, height: 16 }} />
              </motion.button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: .42 }}
              style={{ display: "flex", gap: 32 }}
            >
              {[
                { l: "Free Storage",   v: "25 GB" },
                { l: "File Types",     v: "Images & Videos" },
                { l: "Access",         v: "Anywhere" },
              ].map((s) => (
                <div key={s.l}>
                  <div style={{ fontWeight: 700, fontSize: 18, color: "#ffffff" }}>{s.v}</div>
                  <div style={{ fontSize: 16, color: "rgba(177,211,227,.7)" }}>{s.l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* ── Infinite track (LEFT → RIGHT) ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: .5, duration: .6 }}
          >
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "rgba(177,211,227,.6)", marginBottom: 10 }}>
              Gallery Preview
            </div>

            <div
              ref={trackRef}
              style={{
                overflow: "hidden",
                borderRadius: 16,
                maxWidth: 600,
                maskImage: "linear-gradient(to right,transparent 0%,black 7%,black 93%,transparent 100%)",
                WebkitMaskImage: "linear-gradient(to right,transparent 0%,black 7%,black 93%,transparent 100%)",
              }}
            >
              <motion.div style={{ x, display: "flex", gap: GAP }}>
                {repeated.map((item, i) => (
                  <TrackCard key={`${item.public_id}-${i}`} item={item} />
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* ════ RIGHT column — featured image ════
            Outer div: no inline display, so max-lg:hidden can control it cleanly. */}
        <div className="max-lg:hidden" style={{ flex: "0 0 600px" }}>
          <motion.div
            initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8, delay: .22 }}
            style={{ height: "100%", display: "flex", flexDirection: "column" }}
          >
            {/* Panel */}
            <div
              ref={panelRef}
              style={{
                flex: 1,
                position: "relative",
                borderRadius: 28,
                overflow: "hidden",
                minHeight: 480,
                boxShadow: "0 40px 80px rgba(25,63,110,.18),0 0 0 1px rgba(177,211,227,.35)",
              }}
            >
              {/* Progress bar */}
              <div style={{ position: "absolute", top: 14, left: 14, right: 14, display: "flex", gap: 4, zIndex: 20 }}>
                {base.map((_, i) => (
                  <div key={i} style={{ height: 3, flex: 1, borderRadius: 9999, backgroundColor: i === featIdx ? "rgba(255,255,255,.92)" : "rgba(255,255,255,.22)", transition: "background-color .4s ease" }} />
                ))}
              </div>

              {/*
               * The featured image animates FROM the carousel card's screen position
               * (stored in originRef) TO the panel's natural position (x:0, y:0, scale:1).
               *
               * `initial` is a function so Framer Motion evaluates it at mount time,
               * after originRef has been written in the same synchronous flush.
               */}
              <AnimatePresence>
                <motion.div
                  key={featKey}
                  initial={() => ({
                    opacity: 0,
                    x:      originRef.current.x,
                    y:      originRef.current.y,
                    scaleX: originRef.current.scaleX,
                    scaleY: originRef.current.scaleY,
                  })}
                  animate={{ opacity: 1, x: 0, y: 0, scaleX: 1, scaleY: 1 }}
                  exit={{ opacity: 0, scale: .96, filter: "blur(4px)" }}
                  transition={{ duration: .68, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: "absolute", inset: 0, transformOrigin: "center center" }}
                >
                  {featured?.secure_url ? (
                    <img
                      src={featured.secure_url}
                      alt=""
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                      draggable={false}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", background: featured?._bg || GRAD[0], display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Images style={{ width: 56, height: 56, opacity: .2, color: "white" }} />
                    </div>
                  )}

                  {/* Gradient overlay */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(25,63,110,.72) 0%,rgba(25,63,110,.08) 45%,transparent 68%)" }} />

                  {/* Caption */}
                  <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, zIndex: 10 }}>
                    <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.5)", marginBottom: 4 }}>Featured</div>
                    <div style={{ color: "white", fontWeight: 600, fontSize: 13, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", textShadow: "0 1px 6px rgba(0,0,0,.45)" }}>
                      {featured?.public_id?.split("/").pop()?.replace(/\.[^.]+$/, "") || "Gallery Preview"}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TrackCard({ item }) {
  return (
    <motion.div
      whileHover={{ scale: 1.07, y: -5 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      style={{ flexShrink: 0, width: CARD_W, height: CARD_H, borderRadius: 14, overflow: "hidden", boxShadow: "0 4px 16px rgba(25,63,110,.1)", border: "1px solid rgba(177,211,227,.38)" }}
    >
      {item.secure_url ? (
        <img src={item.secure_url} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" draggable={false} />
      ) : (
        <div style={{ width: "100%", height: "100%", background: item._bg }} />
      )}
    </motion.div>
  );
}
