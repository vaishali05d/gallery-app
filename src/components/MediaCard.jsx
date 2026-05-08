"use client";

import { motion } from "framer-motion";
import { Download, Play, Trash2 } from "lucide-react";

export default function MediaCard({ item, index, onDelete, onClick }) {
  const fileName = item.public_id.split("/").pop();

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!confirm("Delete this item permanently?")) return;
    const res = await fetch(`/api/media/delete/${encodeURIComponent(item.public_id)}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId: item.public_id, resourceType: item.kind }),
    });
    if (res.ok) onDelete(item.public_id);
  };

  const handleDownload = (e) => {
    e.stopPropagation();
    const a = document.createElement("a");
    a.href = item.secure_url;
    a.download = fileName;
    a.target = "_blank";
    a.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.5) }}
      onClick={onClick}
      className="masonry-item group relative rounded-2xl overflow-hidden cursor-zoom-in border shadow-sm hover:shadow-md transition-all duration-300"
      style={{ borderColor: "#b1d3e3", backgroundColor: "#ffffff" }}
    >
      {/* Media */}
      {item.kind === "video" ? (
        <div className="relative">
          <video
            src={item.secure_url}
            className="w-full block"
            muted
            playsInline
            preload="metadata"
          />
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ backgroundColor: "rgba(25,63,110,0.2)" }}
          >
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center border-2 backdrop-blur"
              style={{ backgroundColor: "rgba(225,235,236,0.85)", borderColor: "#e1ebec" }}
            >
              <Play className="w-5 h-5 ml-0.5" style={{ color: "#193f6e" }} fill="#193f6e" />
            </div>
          </div>
        </div>
      ) : (
        <img
          src={item.secure_url}
          alt={fileName}
          className="w-full block"
          loading="lazy"
        />
      )}

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3"
        style={{ background: "linear-gradient(to top, rgba(25,63,110,0.75) 0%, rgba(25,63,110,0.15) 50%, rgba(25,63,110,0.3) 100%)" }}
      >
        {/* Top — action buttons */}
        <div className="flex justify-end gap-2">
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDownload}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition"
            style={{ backgroundColor: "rgba(225,235,236,0.85)" }}
          >
            <Download className="w-3.5 h-3.5" style={{ color: "#193f6e" }} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleDelete}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition"
            style={{ backgroundColor: "rgba(220,53,69,0.85)" }}
          >
            <Trash2 className="w-3.5 h-3.5 text-white" />
          </motion.button>
        </div>

        {/* Bottom — filename */}
        <p className="text-xs truncate font-medium" style={{ color: "#e1ebec" }}>{fileName}</p>
      </div>
    </motion.div>
  );
}
