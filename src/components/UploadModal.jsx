"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle, FolderPlus, Upload, X } from "lucide-react";
import { useRef, useState } from "react";

export default function UploadModal({ open, onClose, onUploadDone, folders }) {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState({ done: 0, total: 0 });
  const [finished, setFinished] = useState(false);
  const [selectedFolder, setSelectedFolder] = useState("");
  const [newFolder, setNewFolder] = useState("");
  const [showNewFolder, setShowNewFolder] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef();

  const getFolder = () => (showNewFolder && newFolder.trim() ? newFolder.trim() : selectedFolder);

  const uploadFiles = async (files) => {
    if (!files.length) return;

    setUploading(true);
    setFinished(false);
    setProgress({ done: 0, total: files.length });

    const folder = getFolder();
    let done = 0;

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      if (folder) formData.append("folder", folder);

      try {
        await fetch("/api/media/upload", { method: "POST", body: formData });
      } catch {
        // skip failed file and continue
      }

      done++;
      setProgress({ done, total: files.length });
    }

    setUploading(false);
    setFinished(true);
    onUploadDone();

    setTimeout(() => {
      setFinished(false);
      setProgress({ done: 0, total: 0 });
      onClose();
    }, 1500);
  };

  const handleFiles = (e) => uploadFiles(Array.from(e.target.files));

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    uploadFiles(
      Array.from(e.dataTransfer.files).filter(
        (f) => f.type.startsWith("image/") || f.type.startsWith("video/")
      )
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4"
          onClick={(e) => e.target === e.currentTarget && !uploading && onClose()}
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at top, rgba(114,165,211,0.28), rgba(25,63,110,0.45) 54%, rgba(12,22,40,0.74) 100%)",
              backdropFilter: "blur(10px)",
            }}
          />

          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="relative w-full max-w-136 overflow-hidden rounded-[26px] border bg-white shadow-[0_28px_80px_rgba(10,20,40,0.28)]"
            style={{ borderColor: "#b1d3e3" }}
          >
            <div
              className="absolute inset-x-0 top-0 h-24"
              style={{
                background:
                  "linear-gradient(180deg, rgba(240,247,250,0.9) 0%, rgba(255,255,255,0) 100%)",
              }}
            />

            {/* Header */}
            <div className="relative px-6 sm:px-10 pt-10 sm:pt-8">
              <div className="text-center">
                <h2 className="text-[1.35rem] sm:text-[1.7rem] font-bold tracking-tight" style={{ color: "#193f6e" }}>
                  Upload Media
                </h2>
                <p className="mt-1 text-base sm:text-[1.05rem] leading-6" style={{ color: "#72a5d3" }}>
                  Photos & videos go to Cloudinary
                </p>
              </div>

              {!uploading && (
                <button
                  onClick={onClose}
                  aria-label="Close upload modal"
                  className="absolute right-4 top-4 sm:right-6 sm:top-6 grid h-10 w-10 place-items-center rounded-full border-2 border-[#3b6ba5] transition hover:scale-105"
                  style={{
                    backgroundColor: "#f7fbfd",
                    color: "#3b6ba5",
                  }}
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="relative px-6 sm:px-10 pb-7 sm:pb-9 pt-5 sm:pt-6 space-y-5 sm:space-y-7">
              {/* Folder Selector */}
              <div>
                <label
                  className="mb-2.5 block text-md font-semibold uppercase tracking-[0.12em]"
                  style={{ color: "#3b6ba5" }}
                >
                  Upload to folder (optional)
                </label>

                {!showNewFolder ? (
                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    <select
                      value={selectedFolder}
                      onChange={(e) => setSelectedFolder(e.target.value)}
                      className="min-w-0 flex-1 rounded-2xl px-4 py-3 text-sm outline-none border-2 transition"
                      style={{
                        backgroundColor: "#f7fbfd",
                        borderColor: "#72a5d3",
                        color: "#193f6e",
                      }}
                    >
                      <option value="" >Root (my-gallery)</option>
                      {folders.map((f) => (
                        <option key={f.name} value={f.name}>
                          {f.name}
                        </option>
                      ))}
                    </select>

                    <button
                      onClick={() => setShowNewFolder(true)}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-[#72a5d3] transition hover:scale-[1.02]"
                      style={{
                        backgroundColor: "#f7fbfd",
                        color: "#3b6ba5",
                      }}
                    >
                      <FolderPlus className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      autoFocus
                      value={newFolder}
                      onChange={(e) => setNewFolder(e.target.value)}
                      placeholder="New folder name..."
                      className="min-w-0 flex-1 rounded-2xl px-4 py-3 text-sm outline-none border transition"
                      style={{
                        backgroundColor: "#f7fbfd",
                        borderColor: "#3b6ba5",
                        color: "#193f6e",
                      }}
                    />
                    <button
                      onClick={() => {
                        setShowNewFolder(false);
                        setNewFolder("");
                      }}
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border transition hover:scale-[1.02]"
                      style={{
                        backgroundColor: "#f7fbfd",
                        borderColor: "#d5e6f0",
                        color: "#72a5d3",
                      }}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => !uploading && inputRef.current?.click()}
                className="relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center gap-4 overflow-hidden rounded-[24px] border-2 border-dashed px-4 py-8 text-center transition-all duration-200 sm:min-h-[300px] sm:px-6"
                style={{
                  borderColor: dragOver ? "#3b6ba5" : "#72a5d3",
                  backgroundColor: dragOver ? "rgba(59,107,165,0.07)" : "#f4f9fc",
                  boxShadow: dragOver
                    ? "0 18px 40px rgba(59,107,165,0.10)"
                    : "inset 0 1px 0 rgba(255,255,255,0.85)",
                }}
              >
                <input
                  ref={inputRef}
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={handleFiles}
                  disabled={uploading}
                />

                {finished ? (
                  <motion.div
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center gap-3"
                  >
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-[#193f6e] text-white shadow-[0_18px_36px_rgba(25,63,110,0.24)]">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    <span className="text-base sm:text-lg font-semibold" style={{ color: "#193f6e" }}>
                      Upload Complete!
                    </span>
                  </motion.div>
                ) : uploading ? (
                  <div className="flex w-full max-w-sm flex-col items-center gap-4">
                    <div className="grid h-16 w-16 place-items-center rounded-full bg-[#193f6e] text-white shadow-[0_18px_36px_rgba(25,63,110,0.24)]">
                      <Upload className="w-7 h-7" />
                    </div>
                    <p className="text-sm sm:text-base font-medium" style={{ color: "#193f6e" }}>
                      Uploading {progress.done} of {progress.total}...
                    </p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#d6e6f0]">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: "#3b6ba5" }}
                        animate={{ width: `${(progress.done / progress.total) * 100}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="grid h-20 w-20 place-items-center rounded-full border-4 border-white bg-[#193f6e] text-white shadow-[0_18px_36px_rgba(25,63,110,0.24)]">
                      <Upload className="w-8 h-8" />
                    </div>
                    <div className="max-w-sm space-y-2">
                      <p className="text-base sm:text-lg font-semibold" style={{ color: "#193f6e" }}>
                        Drop files here or click to browse
                      </p>
                      <p className="text-sm sm:text-base" style={{ color: "#72a5d3" }}>
                        JPG, PNG, MP4, MOV and more
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
