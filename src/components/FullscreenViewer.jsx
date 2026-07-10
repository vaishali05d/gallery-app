"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Download, Link, Play, Trash2, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useState } from "react";

function copyFallback(text, onSuccess) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    document.execCommand("copy");
    onSuccess();
  } catch {
    // copying isn't supported in this browser — fail silently
  }
  document.body.removeChild(textarea);
}

export default function FullscreenViewer({ items, startIndex, onClose, onDelete }) {
  const [index, setIndex]   = useState(startIndex);
  const [zoomed, setZoomed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [direction, setDirection] = useState(0);

  const item = items[index];

  useEffect(() => { setIndex(startIndex); setZoomed(false); }, [startIndex]);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape")      onClose();
      if (e.key === "ArrowRight")  goNext();
      if (e.key === "ArrowLeft")   goPrev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [index]);

  const goNext = () => {
    if (index < items.length - 1) { setDirection(1); setZoomed(false); setIndex((i) => i + 1); }
  };
  const goPrev = () => {
    if (index > 0) { setDirection(-1); setZoomed(false); setIndex((i) => i - 1); }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this item permanently?")) return;
    const res = await fetch(`/api/media/delete/${encodeURIComponent(item.public_id)}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId: item.public_id, resourceType: item.kind }),
    });
    if (res.ok) {
      onDelete(item.public_id);
      if (items.length === 1) { onClose(); return; }
      if (index >= items.length - 1) setIndex(index - 1);
    }
  };

  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = item.secure_url;
    a.download = item.public_id.split("/").pop();
    a.target = "_blank";
    a.click();
  };

  const handleShare = () => {
    const url = item.secure_url;
    const showCopied = () => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(showCopied).catch(() => copyFallback(url, showCopied));
    } else {
      copyFallback(url, showCopied);
    }
  };

  const fileName = item.public_id.split("/").pop();

  const variants = {
    enter:  (dir) => ({ x: dir > 0 ? 300 : -300, opacity: 0, scale: 0.9 }),
    center: { x: 0, opacity: 1, scale: 1 },
    exit:   (dir) => ({ x: dir > 0 ? -300 : 300, opacity: 0, scale: 0.9 }),
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-100 flex flex-col"
      style={{ backgroundColor: "rgba(15,25,40,0.97)", backdropFilter: "blur(20px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-4 py-3 shrink-0 border-b"
        style={{ backgroundColor: "rgba(25,63,110,0.3)", borderColor: "rgba(177,211,227,0.12)" }}
      >
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 rounded-xl transition"
            style={{ backgroundColor: "rgba(225,235,236,0.1)", color: "#b1d3e3" }}
          >
            <X className="w-5 h-5" />
          </button>
          <div>
            <p className="text-sm font-medium truncate max-w-xs" style={{ color: "#e1ebec" }}>{fileName}</p>
            <p className="text-xs" style={{ color: "#72a5d3" }}>{index + 1} / {items.length}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {item.kind === "image" && (
            <button
              onClick={() => setZoomed(!zoomed)}
              className="p-2 rounded-xl transition"
              style={{ backgroundColor: "rgba(225,235,236,0.08)", color: "#b1d3e3" }}
            >
              {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            </button>
          )}
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm transition"
            style={{ backgroundColor: "rgba(225,235,236,0.08)", color: "#b1d3e3" }}
          >
            <Link className="w-4 h-4" />
            {copied ? "Copied!" : "Copy Link"}
          </button>
          <button
            onClick={handleDownload}
            className="p-2 rounded-xl transition"
            style={{ backgroundColor: "rgba(225,235,236,0.08)", color: "#b1d3e3" }}
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={handleDelete}
            className="p-2 rounded-xl transition"
            style={{ backgroundColor: "rgba(220,53,69,0.2)", color: "#f87171" }}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main viewer */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden px-14">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={item.public_id}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="max-w-full max-h-full flex items-center justify-center"
            onClick={() => item.kind === "image" && setZoomed(!zoomed)}
          >
            {item.kind === "video" ? (
              <video
                src={item.secure_url}
                controls
                autoPlay
                className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl"
              />
            ) : (
              <motion.img
                src={item.secure_url}
                alt={fileName}
                animate={{ scale: zoomed ? 2 : 1 }}
                transition={{ duration: 0.3 }}
                className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl object-contain"
                style={{ cursor: zoomed ? "zoom-out" : "zoom-in" }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Prev */}
        {index > 0 && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goPrev}
            className="absolute left-2 p-3 rounded-2xl border transition shadow-xl"
            style={{ backgroundColor: "rgba(225,235,236,0.1)", borderColor: "rgba(177,211,227,0.15)", color: "#e1ebec" }}
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>
        )}

        {/* Next */}
        {index < items.length - 1 && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goNext}
            className="absolute right-2 p-3 rounded-2xl border transition shadow-xl"
            style={{ backgroundColor: "rgba(225,235,236,0.1)", borderColor: "rgba(177,211,227,0.15)", color: "#e1ebec" }}
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        )}
      </div>

      {/* Thumbnail strip */}
      <div
        className="shrink-0 py-3 px-4 flex items-center justify-center gap-2 overflow-x-auto border-t"
        style={{ borderColor: "rgba(177,211,227,0.12)" }}
      >
        {items.map((it, i) => (
          <button
            key={it.public_id}
            onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i); setZoomed(false); }}
            className="shrink-0 w-12 h-12 rounded-lg overflow-hidden border-2 transition-all"
            style={{
              borderColor: i === index ? "#3b6ba5" : "rgba(177,211,227,0.2)",
              opacity: i === index ? 1 : 0.5,
              transform: i === index ? "scale(1.1)" : "scale(1)",
            }}
          >
            {it.kind === "video" ? (
              <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: "#193f6e" }}>
                <Play className="w-3 h-3" style={{ color: "#b1d3e3" }} />
              </div>
            ) : (
              <img src={it.secure_url} alt="" className="w-full h-full object-cover" />
            )}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
