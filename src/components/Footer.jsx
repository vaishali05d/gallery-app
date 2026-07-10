"use client";

import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { FolderOpen, Grid3X3, Home, Mail, Shield, Upload } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

/* ─────────────── link data ─────────────── */
const navLinks = [
  { label: "Home",       icon: Home,       id: "home" },
  { label: "All Images", icon: Grid3X3,    id: "media" },
  { label: "Folders",    icon: FolderOpen, id: "folders" },
];
const supportLinks = [
  { label: "How It Works",     href: "/how-it-works" },
  { label: "FAQ",               href: "/how-it-works#faq" },
  { label: "Contact Support",   href: "/contact" },
];
const legalLinks   = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy",   href: "/privacy" },
  { label: "Cookie Policy",    href: "/cookies" },
];

/* ─────────────── hover helper ─────────────── */
const linkHover = {
  onMouseEnter: (e) => (e.currentTarget.style.color = "#e1ebec"),
  onMouseLeave: (e) => (e.currentTarget.style.color = "rgba(210,228,238,0.85)"),
};

/* ─────────────── film strip constants ─────────────── */
const FRAME_H = 72;   // px — height of each photo frame
const GAP     = 8;    // px — grid gap (also gap between set-1 and set-2 rows)
const ROWS    = 4;    // rows per set  (8 frames / 2 cols)
/*
 * CSS grid gap applies between ALL rows, including between row ROWS-1 of set-1
 * and row 0 of set-2, so the seamless-loop distance is exactly ROWS × (FRAME_H + GAP).
 */
const SET_H = ROWS * (FRAME_H + GAP); // 4 × 80 = 320 px

const FRAMES = [
  "linear-gradient(145deg,#193f6e,#3b6ba5)",
  "linear-gradient(145deg,#3b6ba5,#72a5d3)",
  "linear-gradient(145deg,#72a5d3,#b1d3e3)",
  "linear-gradient(145deg,#0c1d38,#193f6e)",
  "linear-gradient(145deg,#3b6ba5,#b1d3e3)",
  "linear-gradient(145deg,#193f6e,#72a5d3)",
  "linear-gradient(145deg,#72a5d3,#193f6e)",
  "linear-gradient(145deg,#b1d3e3,#3b6ba5)",
];
const ALL_FRAMES = [...FRAMES, ...FRAMES]; // 16 items → seamless loop

/* ═══════════════════════════════════════════════════════════ */
export default function Footer({ onUploadClick, onExploreClick, setActiveTab }) {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: "relative" }}>

      {/* ════════════════════════════════════════════
          CTA BANNER
          marginBottom: -210px  →  pulls footer body
          210 px UP, creating the overlap effect.
          zIndex: 10  →  banner renders on top.
      ════════════════════════════════════════════ */}
      <style>{`
        @keyframes ctaBorderMove {
          0%   { background-position: 0%   50%; }
          50%  { background-position: 100% 50%; }
          100% { background-position: 0%   50%; }
        }
        .cta-shiny-border {
          background: linear-gradient(270deg,
            #00c6ff,
            #a78bfa 10%,
            #ffffff 20%,
            #38bdf8 30%,
            #818cf8 40%,
            #ffffff 50%,
            #7dd3fc 60%,
            #c084fc 70%,
            #ffffff 80%,
            #38bdf8 90%,
            #00c6ff
          );
          background-size: 300% 300%;
          animation: ctaBorderMove 5s linear infinite;
        }
        .footer-cta-text {
          padding-right: calc(40% + clamp(20px, 3vw, 40px));
        }
        @media (max-width: 767px) {
          .footer-cta-text { padding-right: 0; }
        }
      `}</style>

      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "0 clamp(12px, 3vw, 28px)",
          marginBottom: "-210px",
        }}
      >
        {/* 3D depth shadow layers */}
        <div aria-hidden style={{
          position: "absolute",
          top: "40%", bottom: -40,
          left: "clamp(40px, 6vw, 100px)", right: "clamp(40px, 6vw, 100px)",
          borderRadius: "clamp(16px, 2vw, 24px)",
          background: "linear-gradient(135deg, rgba(0,198,255,0.45), rgba(167,139,250,0.45), rgba(56,189,248,0.4))",
          filter: "blur(48px)",
          transform: "scaleX(0.92) translateY(10px)",
          zIndex: 0,
          pointerEvents: "none",
        }} />
        <div aria-hidden style={{
          position: "absolute",
          top: "60%", bottom: -16,
          left: "clamp(80px, 10vw, 160px)", right: "clamp(80px, 10vw, 160px)",
          borderRadius: "clamp(16px, 2vw, 24px)",
          background: "rgba(6,15,30,0.85)",
          filter: "blur(20px)",
          transform: "scaleX(0.88) translateY(6px)",
          zIndex: 0,
          pointerEvents: "none",
        }} />

        {/* Animated shiny border wrapper */}
        <div
          className="cta-shiny-border"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            borderRadius: "calc(clamp(16px, 2vw, 24px) + 2px)",
            padding: "5px",
          }}
        >
        <motion.div
          initial={{ opacity: 0, y: 44 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: "clamp(16px, 2vw, 24px)",
            background: "linear-gradient(160deg,#060f1e 0%,#0c1d38 42%,#152d52 70%,#060f1e 100%)",
            padding: "clamp(28px, 5vw, 52px) clamp(20px, 5vw, 56px)",
            display: "flex",
            alignItems: "center",
            gap: "clamp(20px, 3vw, 40px)",
            boxShadow: "0 48px 120px rgba(6,15,30,0.95), 0 16px 48px rgba(0,198,255,0.12), 0 4px 16px rgba(0,0,0,0.6), 0 0 0 1px rgba(177,211,227,0.07)",
          }}
        >
          {/* ambient glows */}
          <div aria-hidden style={{ position:"absolute", top:-80, left:-80, width:360, height:360, borderRadius:"50%", background:"radial-gradient(circle,rgba(59,107,165,0.28) 0%,transparent 65%)", pointerEvents:"none" }} />
          <div aria-hidden style={{ position:"absolute", bottom:-100, right:80, width:420, height:420, borderRadius:"50%", background:"radial-gradient(circle,rgba(114,165,211,0.12) 0%,transparent 65%)", pointerEvents:"none" }} />

          {/* ── Left: text + CTAs ── */}
          <div className="footer-cta-text" style={{ flex: 1, position: "relative", zIndex: 1, minWidth: 0 }}>

            {/* badge */}
            <motion.div initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:0.15 }} style={{ marginBottom:14 }}>
              <span style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"5px 13px", borderRadius:9999, fontSize:13, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", border:"1px solid rgba(177,211,227,0.18)", backgroundColor:"rgba(177,211,227,0.07)", color:"rgba(177,211,227,0.7)" }}>
                <span className="animate-pulse" style={{ width:6, height:6, borderRadius:"50%", backgroundColor:"#72a5d3", display:"inline-block" }} />
                Personal Cloud Gallery
              </span>
            </motion.div>

            {/* headline */}
            <motion.h2 initial={{ opacity:0, y:22 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6, delay:0.18 }}
              style={{ fontSize:"clamp(1.9rem,3.5vw,3rem)", fontWeight:900, lineHeight:1.08, letterSpacing:"-0.03em", marginBottom:14, color:"#ffffff" }}
            >
              Your memories deserve
              <br />
              <span style={{ background:"linear-gradient(135deg,#72a5d3,#b1d3e3)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text" }}>
                the perfect home.
              </span>
            </motion.h2>

            {/* subtitle */}
            <motion.p initial={{ opacity:0, y:14 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:0.26 }}
              style={{ fontSize:"clamp(15px,1.6vw,18px)", color:"rgba(177,211,227,0.65)", lineHeight:1.78, marginBottom:"clamp(22px,3vw,32px)", maxWidth:420 }}
            >
              Upload photos &amp; videos, organize them into folders, and relive
              every precious moment — all in your beautifully crafted private vault.
            </motion.p>

            {/* CTAs */}
            <motion.div initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5, delay:0.34 }} style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <motion.button
                whileHover={{ scale:1.04, boxShadow:"0 8px 28px rgba(177,211,227,0.22)" }} whileTap={{ scale:0.97 }}
                onClick={onUploadClick}
                style={{ display:"flex", alignItems:"center", gap:9, padding:"clamp(10px,1.5vw,13px) clamp(16px,2vw,24px)", borderRadius:14, fontWeight:700, fontSize:16, backgroundColor:"#ffffff", color:"#193f6e", border:"none", cursor:"pointer", boxShadow:"0 4px 16px rgba(0,0,0,0.2)" }}
              >
                <Upload style={{ width:15, height:15 }} />
                Start Uploading
              </motion.button>
              <motion.button
                whileHover={{ scale:1.04, backgroundColor:"rgba(177,211,227,0.12)" }} whileTap={{ scale:0.97 }}
                onClick={onExploreClick}
                style={{ display:"flex", alignItems:"center", gap:9, padding:"clamp(10px,1.5vw,13px) clamp(16px,2vw,24px)", borderRadius:14, fontWeight:600, fontSize:16, backgroundColor:"rgba(177,211,227,0.07)", color:"#b1d3e3", border:"1px solid rgba(177,211,227,0.22)", cursor:"pointer", transition:"background-color 0.2s" }}
              >
                Explore Gallery
              </motion.button>
            </motion.div>
          </div>

          {/* ── Right: Film strip — absolutely fills right 40%, top-0 to bottom-0 ── */}
          <motion.div
            initial={{ opacity:0, x:28 }} whileInView={{ opacity:1, x:0 }}
            viewport={{ once:true }} transition={{ duration:0.85, delay:0.3, ease:[0.22,1,0.36,1] }}
            className="max-md:hidden"
            style={{
              /* taken out of flex flow — banner's overflow:hidden clips corners */
              position: "absolute",
              top: 0, right: 0, bottom: 0,
              width: "40%",
              zIndex: 1,
            }}
          >
            <FilmStrip />
          </motion.div>

        </motion.div>
        </div>{/* end cta-shiny-border wrapper */}
      </div>

      {/* ════════════════════════════════════════════
          MAIN FOOTER BODY
          paddingTop: 230px  =  210px overlap
          + 20px breathing room below banner edge.
      ════════════════════════════════════════════ */}
      <div style={{ position:"relative", zIndex:1, backgroundColor:"#060f1e", paddingTop:"230px" }}>
        <div
          className="text-center sm:text-left"
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "clamp(24px,4vw,40px) clamp(16px,4vw,32px) clamp(20px,4vw,32px)",
          }}
        >
          {/* ── columns row ── */}
          <div
            className="flex flex-col sm:flex-row"
            style={{ gap:"clamp(20px,4vw,48px)", flexWrap:"wrap", marginBottom:"clamp(32px,5vw,48px)" }}
          >

            {/* Brand */}
            <div className="self-center sm:self-auto" style={{ flex:"1 1 200px", maxWidth:300 }}>
              <div className="mx-auto sm:mx-0" style={{ position:"relative", width:150, height:70, marginBottom:16 }}>
                <Image src="/gallery logo.png" alt="PhotoVault" fill className="object-contain object-left"
                  style={{ filter:"brightness(0) invert(1)", opacity:0.95 }}
                />
              </div>
              <p style={{ fontSize:17, color:"white", lineHeight:1.85, marginBottom:22 }}>
                Your private cloud gallery — store, organize, and relive your memories beautifully.
              </p>
              <div className="items-center sm:items-start" style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <Mail style={{ width:15, height:15, color:"#72a5d3", flexShrink:0 }} />
                  <span style={{ fontSize:17, color:"rgba(200,220,230,0.7)" }}>support@photovault.app</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:9 }}>
                  <Shield style={{ width:15, height:15, color:"#72a5d3", flexShrink:0 }} />
                  <span style={{ fontSize:17, color:"rgba(200,220,230,0.7)" }}>Your data stays private</span>
                </div>
              </div>
            </div>

            {/* push link columns right on wide screens */}
            <div style={{ flex:"1 1 0" }} className="max-sm:hidden" />

            {/* Navigate / Support / Legal — grouped together so they stay below Brand as one block on mobile */}
            <div className="flex flex-col sm:flex-row flex-wrap" style={{ gap:"clamp(20px,4vw,48px)" }}>
              {/* Navigate */}
              <FooterColumn title="Navigate">
                {navLinks.map(({ label, icon: Icon, id }) => (
                  <li key={label}>
                    <button onClick={() => setActiveTab?.(id)} {...linkHover}
                      style={{ background:"none", border:"none", cursor:"pointer", padding:0, fontSize:17, color:"white", display:"flex", alignItems:"center", gap:8, transition:"color 0.2s" }}
                    >
                      <Icon style={{ width:16, height:16, opacity:0.6 }} />
                      {label}
                    </button>
                  </li>
                ))}
              </FooterColumn>

              {/* Support */}
              <FooterColumn title="Support">
                {supportLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} {...linkHover} style={{ fontSize:17, color:"white", textDecoration:"none", transition:"color 0.2s" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </FooterColumn>

              {/* Legal */}
              <FooterColumn title="Legal">
                {legalLinks.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} {...linkHover} style={{ fontSize:17, color:"white", textDecoration:"none", transition:"color 0.2s" }}>
                      {label}
                    </Link>
                  </li>
                ))}
              </FooterColumn>
            </div>
          </div>

          {/* divider */}
          <div style={{ height:2, backgroundColor:"white", marginBottom:22 }} />

          {/* bottom bar */}
          <div className="flex-col sm:flex-row justify-center sm:justify-between" style={{ display:"flex", alignItems:"center", flexWrap:"wrap", gap:10 }}>
            <p style={{ fontSize:18, color:"white" }}>© {year} PhotoVault. All rights reserved.</p>
            <p style={{ fontSize:18, color:"white" }}>Crafted with <span className="text-white font-extrabold text-4xl">♡</span> for your memories</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════
   FILM STRIP — continuous bottom-to-top marquee
   ═══════════════════════════════════════════════════════
   Uses useMotionValue + useAnimationFrame so the y value
   is updated every rAF tick — no jump-reset at loop end.
   When y crosses -SET_H we add SET_H back; the duplicate
   frames make that position visually identical to y=0.
*/
const SCROLL_PX_PER_SEC = 38;

function FilmStrip() {
  const y = useMotionValue(0);

  useAnimationFrame((_, delta) => {
    let next = y.get() - (SCROLL_PX_PER_SEC * delta) / 1000;
    if (next <= -SET_H) next += SET_H;   // seamless reset
    y.set(next);
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",          /* parent is position:absolute top:0 bottom:0 */
        display: "flex",
        overflow: "hidden",
        backgroundColor: "#060f1e",
        boxShadow: "inset 1px 0 0 rgba(114,165,211,0.18)",
        position: "relative",
      }}
    >
      {/* top fade-out */}
      <div aria-hidden style={{ position:"absolute", top:0, left:0, right:0, height:56, background:"linear-gradient(to bottom,#060f1e 15%,transparent 100%)", zIndex:10, pointerEvents:"none" }} />
      {/* bottom fade-out */}
      <div aria-hidden style={{ position:"absolute", bottom:0, left:0, right:0, height:56, background:"linear-gradient(to top,#060f1e 15%,transparent 100%)", zIndex:10, pointerEvents:"none" }} />

      <SprocketTrack />

      <div style={{ flex:1, overflow:"hidden", position:"relative" }}>
        <motion.div
          style={{ y, display:"grid", gridTemplateColumns:"1fr 1fr", gap:GAP, padding:"0 8px" }}
        >
          {ALL_FRAMES.map((bg, i) => (
            <div
              key={i}
              style={{ height:FRAME_H, borderRadius:8, background:bg, border:"1px solid rgba(255,255,255,0.07)" }}
            />
          ))}
        </motion.div>
      </div>

      <SprocketTrack />
    </div>
  );
}

/* ─── sprocket-hole side track ─── */
function SprocketTrack() {
  return (
    <div
      style={{
        width: 18,
        flexShrink: 0,
        backgroundColor: "#03080f",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-around",
        padding: "10px 0",
      }}
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          style={{ width:9, height:7, borderRadius:2, backgroundColor:"#0c1d38", boxShadow:"0 0 0 1px rgba(114,165,211,0.2)" }}
        />
      ))}
    </div>
  );
}

/* ─── footer link column ─── */
function FooterColumn({ title, children }) {
  return (
    <div style={{ flex:"0 0 auto" }}>
      <h4
        style={{
          fontSize:18,
          fontWeight:500,
          letterSpacing:"0.10em",
          textTransform:"uppercase",
          color:"white",
          marginBottom:14,
          paddingBottom:10,
          borderBottom:"1px solid rgba(255,255,255,0.2)",
        }}
      >
        {title}
      </h4>
      <ul className="items-center sm:items-stretch" style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:16 }}>
        {children}
      </ul>
    </div>
  );
}
