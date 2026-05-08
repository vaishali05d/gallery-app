"use client";

import { motion } from "framer-motion";
import { ChevronDown, FolderOpen, Grid3X3, Image, Video, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const filters = [
  { id: "all",   label: "All",    icon: Grid3X3 },
  { id: "image", label: "Images", icon: Image },
  { id: "video", label: "Videos", icon: Video },
];

export default function FilterBar({ filter, setFilter, selectedFolder, setSelectedFolder, folders }) {
  const [folderDropdown, setFolderDropdown] = useState(false);
  const dropdownRef = useRef();

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setFolderDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div
      className="sticky top-16 z-40 py-3 px-4 border-b"
      style={{
        backgroundColor: "rgba(225,235,236,0.9)",
        backdropFilter: "blur(16px)",
        borderColor: "rgba(25,63,110,0.08)",
      }}
    >
      <div className="max-w-7xl mx-auto flex items-center gap-3 flex-wrap">

        {/* Type filters */}
        <div
          className="flex items-center rounded-xl p-1 gap-1"
          style={{ backgroundColor: "rgba(25,63,110,0.06)" }}
        >
          {filters.map((f) => {
            const Icon = f.icon;
            const isActive = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className="relative px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5"
              >
                {isActive && (
                  <motion.div
                    layoutId="filter-active"
                    className="absolute inset-0 rounded-lg shadow-sm"
                    style={{ backgroundColor: "#193f6e" }}
                    transition={{ type: "spring", duration: 0.35 }}
                  />
                )}
                <Icon
                  className="w-3.5 h-3.5 relative z-10"
                  style={{ color: isActive ? "#e1ebec" : "#3b6ba5" }}
                />
                <span
                  className="relative z-10"
                  style={{ color: isActive ? "#e1ebec" : "#193f6e" }}
                >
                  {f.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Folder filter dropdown */}
        {folders.length > 0 && (
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setFolderDropdown(!folderDropdown)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition border"
              style={{
                backgroundColor: selectedFolder ? "rgba(25,63,110,0.08)" : "#ffffff",
                borderColor: selectedFolder ? "#3b6ba5" : "#b1d3e3",
                color: selectedFolder ? "#193f6e" : "#3b6ba5",
              }}
            >
              <FolderOpen className="w-3.5 h-3.5" />
              <span className="capitalize">{selectedFolder || "All Folders"}</span>
              <ChevronDown
                className="w-3.5 h-3.5 transition-transform"
                style={{ transform: folderDropdown ? "rotate(180deg)" : "rotate(0deg)" }}
              />
            </button>

            {folderDropdown && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 left-0 min-w-44 rounded-xl border overflow-hidden shadow-xl z-50 bg-white"
                style={{ borderColor: "#b1d3e3" }}
              >
                <button
                  onClick={() => { setSelectedFolder(null); setFolderDropdown(false); }}
                  className="w-full px-4 py-2.5 text-left text-sm transition hover:bg-[#f0f7fa]"
                  style={{ color: "#193f6e" }}
                >
                  All Folders
                </button>
                {folders.map((f) => (
                  <button
                    key={f.name}
                    onClick={() => { setSelectedFolder(f.name); setFolderDropdown(false); }}
                    className="w-full px-4 py-2.5 text-left text-sm transition capitalize hover:bg-[#f0f7fa]"
                    style={{ color: "#193f6e" }}
                  >
                    {f.name}
                  </button>
                ))}
              </motion.div>
            )}
          </div>
        )}

        {/* Active folder chip */}
        {selectedFolder && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm border"
            style={{
              backgroundColor: "rgba(59,107,165,0.1)",
              borderColor: "#72a5d3",
              color: "#193f6e",
            }}
          >
            <FolderOpen className="w-3.5 h-3.5" style={{ color: "#3b6ba5" }} />
            <span className="capitalize font-medium">{selectedFolder}</span>
            <button onClick={() => setSelectedFolder(null)} className="transition hover:opacity-60">
              <X className="w-3.5 h-3.5" style={{ color: "#3b6ba5" }} />
            </button>
          </motion.div>
        )}

      </div>
    </div>
  );
}
