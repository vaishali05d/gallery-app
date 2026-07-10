"use client";

import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef, useState } from "react";

const FAQS = [
  {
    q: "Do I need to create a PhotoVault account?",
    a: "No. There's no sign-up, login, or password to remember. The app runs on a single Cloudinary account wired in through server-side credentials — you just open it and start uploading.",
  },
  {
    q: "Where is my data actually stored?",
    a: "Directly in your own Cloudinary account. PhotoVault's server never keeps a second copy — it only holds the API credentials needed to upload, list, and delete on your behalf.",
  },
  {
    q: "Can I upload photos and videos the same way?",
    a: 'Yes. Every upload goes through the same route with resource_type: "auto", so Cloudinary detects whether it\'s an image or video and stores it correctly — no separate flow to think about.',
  },
  {
    q: "How do folders actually work under the hood?",
    a: "Folders aren't a database table — they're literally part of the asset's path inside Cloudinary (my-gallery/<folder>/filename). Type a new folder name while uploading and Cloudinary creates that path the moment the first file lands in it.",
  },
  {
    q: "What happens when I delete something?",
    a: "PhotoVault calls Cloudinary's destroy API immediately. The asset is permanently removed from your Cloudinary account — there's no recycle bin inside the app.",
  },
  {
    q: "Is my gallery private?",
    a: "Yes. There's no public sharing link or social feed built in. The only way in is through the server's Cloudinary credentials, so your media is only ever visible through your own deployment.",
  },
  {
    q: "What if I stop using PhotoVault?",
    a: "Nothing happens to your media. It stays exactly where it always lived — your Cloudinary account — with or without this app sitting on top of it.",
  },
];

function FAQItem({ item, isOpen, onToggle, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.08, 0.4) }}
      style={{
        borderRadius: 18,
        border: isOpen ? "1px solid rgba(14,165,233,.35)" : "1px solid rgba(255,255,255,.08)",
        background: isOpen ? "rgba(14,165,233,.06)" : "rgba(255,255,255,.02)",
        overflow: "hidden",
        transition: "border-color .3s, background-color .3s",
      }}
    >
      <motion.button
        onClick={onToggle}
        whileHover={{ backgroundColor: "rgba(255,255,255,.03)" }}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "20px 24px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <span style={{ fontSize: 17, fontWeight: 700, color: isOpen ? "#7dd3fc" : "#fff", transition: "color .3s" }}>
          {item.q}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{ flexShrink: 0, display: "flex", width: 28, height: 28, borderRadius: "50%", alignItems: "center", justifyContent: "center", background: isOpen ? "rgba(14,165,233,.18)" : "rgba(255,255,255,.06)" }}
        >
          <ChevronDown style={{ width: 16, height: 16, color: isOpen ? "#7dd3fc" : "rgba(255,255,255,.6)" }} />
        </motion.span>
      </motion.button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{ overflow: "hidden" }}
          >
            <p style={{ padding: "0 24px 22px", fontSize: 17, color: "rgba(210,228,238,0.78)", lineHeight: 1.75 }}>
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" ref={ref} style={{ backgroundColor: "#021226", padding: "90px 0", overflow: "hidden", position: "relative", scrollMarginTop: 96 }}>
      <div aria-hidden style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "10%", right: "-8%", width: 520, height: 520, borderRadius: "50%", background: "radial-gradient(circle,rgba(14,165,233,.08) 0%,transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle,rgba(14,165,233,.035) 1px,transparent 1px)", backgroundSize: "36px 36px" }} />
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "0 24px", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 52 }}
        >
          <span style={{ display: "inline-block", padding: "5px 16px", borderRadius: 9999, backgroundColor: "rgba(14,165,233,.1)", color: "#7dd3fc", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", marginBottom: 20 }}>
            Frequently Asked
          </span>
          <h2 style={{ fontSize: "clamp(2rem,3.5vw,2.8rem)", fontWeight: 800, color: "#fff", lineHeight: 1.12, marginBottom: 16 }}>
            Questions, answered
          </h2>
          <p style={{ fontSize: "clamp(16px, 1.6vw, 18px)", color: "rgba(210,228,238,0.65)", lineHeight: 1.75, maxWidth: 480, margin: "0 auto" }}>
            The honest, technical answers — not the marketing version.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {FAQS.map((item, i) => (
            <FAQItem
              key={item.q}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
