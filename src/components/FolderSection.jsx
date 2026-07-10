"use client";

import { motion } from "framer-motion";
import { FolderOpen, Image, Plus, Video } from "lucide-react";

const folderGradients = [
  ["#193f6e", "#3b6ba5"],
  ["#3b6ba5", "#72a5d3"],
  ["#72a5d3", "#b1d3e3"],
  ["#193f6e", "#72a5d3"],
  ["#3b6ba5", "#b1d3e3"],
  ["#1a5276", "#2e86c1"],
];

export default function FolderSection({ folders, onFolderClick, onUploadClick }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold" style={{ color: "#193f6e" }}>Folders</h2>
          <p className="text-base mt-1" style={{ color: "#72a5d3" }}>
            {folders.length} folder{folders.length !== 1 ? "s" : ""}
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onUploadClick}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition"
          style={{
            backgroundColor: "#ffffff",
            borderColor: "#b1d3e3",
            color: "#193f6e",
          }}
        >
          <Plus className="w-4 h-4" style={{ color: "#3b6ba5" }} />
          New Folder
        </motion.button>
      </div>

      {folders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div
            className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 border"
            style={{ backgroundColor: "#f0f7fa", borderColor: "#b1d3e3" }}
          >
            <FolderOpen className="w-8 h-8" style={{ color: "#72a5d3" }} />
          </div>
          <p className="font-medium text-lg" style={{ color: "#193f6e" }}>No folders yet</p>
          <p className="text-base mt-1" style={{ color: "#72a5d3" }}>
            Upload media and choose a folder to organize it
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onUploadClick}
            className="mt-6 px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md"
            style={{
              backgroundColor: "#193f6e",
              color: "#e1ebec",
              boxShadow: "0 4px 14px rgba(25,63,110,0.25)",
            }}
          >
            Upload to a Folder
          </motion.button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {folders.map((folder, i) => {
            const [from, to] = folderGradients[i % folderGradients.length];
            return (
              <motion.button
                key={folder.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ scale: 1.04, y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onFolderClick(folder.name)}
                className="group relative rounded-2xl overflow-hidden aspect-square border shadow-md cursor-pointer"
                style={{ borderColor: "#b1d3e3" }}
              >
                {/* Cover image or gradient */}
                {folder.cover ? (
                  <img
                    src={folder.cover}
                    alt={folder.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}
                  />
                )}

                {/* Dark overlay at bottom */}
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(25,63,110,0.75) 0%, rgba(25,63,110,0.1) 50%, transparent 100%)" }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-3">
                  <div className="flex items-center gap-1.5 mb-1">
                    <FolderOpen className="w-3.5 h-3.5" style={{ color: "#b1d3e3" }} />
                    <span className="font-semibold text-sm capitalize truncate" style={{ color: "#e1ebec" }}>
                      {folder.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs" style={{ color: "#b1d3e3" }}>
                    {folder.imageCount > 0 && (
                      <span className="flex items-center gap-1">
                        <Image className="w-3 h-3" /> {folder.imageCount}
                      </span>
                    )}
                    {folder.videoCount > 0 && (
                      <span className="flex items-center gap-1">
                        <Video className="w-3 h-3" /> {folder.videoCount}
                      </span>
                    )}
                    {folder.imageCount === 0 && folder.videoCount === 0 && (
                      <span>{folder.count} items</span>
                    )}
                  </div>
                </div>

                {/* Hover ring */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"
                  style={{ boxShadow: "inset 0 0 0 2px #3b6ba5" }}
                />
              </motion.button>
            );
          })}
        </div>
      )}
    </section>
  );
}
