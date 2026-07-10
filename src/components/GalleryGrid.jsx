"use client";

import { motion } from "framer-motion";
import { ImageOff } from "lucide-react";
import MediaCard from "./MediaCard";

export default function GalleryGrid({ media, loading, onItemClick, onDelete }) {
  if (loading) {
    return (
      <div className="masonry-grid px-4 max-w-7xl mx-auto py-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="masonry-item rounded-2xl animate-pulse border"
            style={{
              height: `${150 + (i % 4) * 60}px`,
              backgroundColor: "#e1ebec",
              borderColor: "#b1d3e3",
            }}
          />
        ))}
      </div>
    );
  }

  if (media.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-32 text-center px-4"
      >
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mb-6 border"
          style={{ backgroundColor: "#e1ebec", borderColor: "#b1d3e3" }}
        >
          <ImageOff className="w-10 h-10" style={{ color: "#72a5d3" }} />
        </div>
        <p className="font-semibold text-lg" style={{ color: "#193f6e" }}>No media found</p>
        <p className="text-base mt-2" style={{ color: "#72a5d3" }}>
          Try a different filter or upload something new
        </p>
      </motion.div>
    );
  }

  return (
    <div className="masonry-grid px-4 max-w-7xl mx-auto py-8">
      {media.map((item, index) => (
        <MediaCard
          key={item.public_id}
          item={item}
          index={index}
          onClick={() => onItemClick(index)}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
