"use client";

import { useRef, useState } from "react";

export default function UploadForm({ onUploadDone }) {
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const inputRef = useRef();

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    setUploading(true);
    setMessage("");

    let successCount = 0;

    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);

      try {
        const res = await fetch("/api/media/upload", {
          method: "POST",
          body: formData,
        });
        if (res.ok) successCount++;
      } catch {
        // skip failed file
      }
    }

    setUploading(false);
    setMessage(`${successCount} of ${files.length} file(s) uploaded!`);
    inputRef.current.value = "";
    if (onUploadDone) onUploadDone();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <label className="cursor-pointer flex flex-col items-center gap-2 border-2 border-dashed border-blue-400 rounded-xl px-10 py-8 hover:bg-blue-50 transition">
        <span className="text-4xl">📁</span>
        <span className="text-blue-600 font-medium">
          {uploading ? "Uploading..." : "Click to upload photos / videos"}
        </span>
        <span className="text-gray-400 text-xs">Supports JPG, PNG, MP4, MOV and more</span>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/*,video/*"
          className="hidden"
          onChange={handleUpload}
          disabled={uploading}
        />
      </label>
      {message && (
        <p className="text-green-600 text-sm font-medium">{message}</p>
      )}
    </div>
  );
}
