"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";

import FilterBar from "@/components/FilterBar";
import FolderSection from "@/components/FolderSection";
import FullscreenViewer from "@/components/FullscreenViewer";
import GalleryGrid from "@/components/GalleryGrid";
import GalleryIntro from "@/components/GalleryIntro";
import GalleryReel from "@/components/GalleryReel";
import HeroSection from "@/components/HeroSection";
import UploadModal from "@/components/UploadModal";
import PrivacySection from "@/components/PrivacySection";
import OrganizeSection from "@/components/OrganizeSection";
import CtaSection from "@/components/CtaSection";
import SplitShowcase from "@/components/SplitShowcase";
import { useApp } from "@/context/AppContext";

// Extract subfolder from a cloudinary public_id like "my-gallery/travel/photo1"
function getFolder(publicId) {
  const stripped = publicId.replace(/^my-gallery\//, "");
  const parts = stripped.split("/");
  return parts.length > 1 ? parts[0] : null;
}

export default function Home() {
  const { activeTab, setActiveTab, search, showUpload, setShowUpload } = useApp();

  const [allMedia, setAllMedia]             = useState([]);
  const [loading, setLoading]               = useState(true);
  const [filter, setFilter]                 = useState("all");
  const [selectedFolder, setSelectedFolder] = useState(null);
  const [viewer, setViewer]                 = useState({ open: false, index: 0 });

  // Clear folder selection when navigating away from the media tab
  useEffect(() => {
    if (activeTab !== "media") setSelectedFolder(null);
  }, [activeTab]);

  // Fetch all media once
  const fetchMedia = useCallback(async () => {
    setLoading(true);
    try {
      const res  = await fetch("/api/media/list");
      const data = await res.json();
      setAllMedia(data.media || []);
    } catch {
      setAllMedia([]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchMedia(); }, [fetchMedia]);

  // Compute folders from allMedia
  const folders = useMemo(() => {
    const map = {};
    allMedia.forEach((item) => {
      const f = getFolder(item.public_id);
      if (!f) return;
      if (!map[f]) map[f] = { name: f, cover: null, count: 0, imageCount: 0, videoCount: 0 };
      map[f].count++;
      if (item.kind === "image") { map[f].imageCount++; if (!map[f].cover) map[f].cover = item.secure_url; }
      if (item.kind === "video") map[f].videoCount++;
    });
    return Object.values(map);
  }, [allMedia]);

  // Apply filters + search
  const filteredMedia = useMemo(() => {
    return allMedia.filter((item) => {
      const inFolder = selectedFolder ? getFolder(item.public_id) === selectedFolder : true;
      const inType   = filter === "all" ? true : item.kind === filter;
      const inSearch = search
        ? item.public_id.toLowerCase().includes(search.toLowerCase())
        : true;
      return inFolder && inType && inSearch;
    });
  }, [allMedia, selectedFolder, filter, search]);

  const handleItemClick = (index) => setViewer({ open: true, index });
  const handleViewerDelete = (publicId) => {
    setAllMedia((prev) => prev.filter((m) => m.public_id !== publicId));
  };

  const handleFolderClick = (folderName) => {
    setSelectedFolder(folderName);
    setActiveTab("media");
  };

  const handleExplore = () => setActiveTab("media");

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#f0f7fa" }}>
      {/* Page content */}
      <AnimatePresence mode="wait">
        {activeTab === "home" && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <HeroSection
              onUploadClick={() => setShowUpload(true)}
              onExploreClick={handleExplore}
              previewItems={allMedia.slice(0, 4)}
            />

            <GalleryIntro
              previewItems={allMedia.slice(0, 4)}
              onExploreClick={handleExplore}
            />

            <GalleryReel previewItems={allMedia.slice(0, 10)} />

            <PrivacySection />

            <OrganizeSection previewItems={allMedia.slice(0, 6)} />

            <CtaSection
              onUploadClick={() => setShowUpload(true)}
              onExploreClick={handleExplore}
            />

            {folders.length > 0 && (
              <FolderSection
                folders={folders}
                onFolderClick={handleFolderClick}
                onUploadClick={() => setShowUpload(true)}
              />
            )}
          </motion.div>
        )}

        {activeTab === "media" && (
          <motion.div
            key="media"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <SplitShowcase previewItems={allMedia} />
            <div className="pt-4">
              <FilterBar
                filter={filter}
                setFilter={setFilter}
                selectedFolder={selectedFolder}
                setSelectedFolder={setSelectedFolder}
                folders={folders}
              />
              <GalleryGrid
                media={filteredMedia}
                loading={loading}
                onItemClick={handleItemClick}
                onDelete={(id) => setAllMedia((prev) => prev.filter((m) => m.public_id !== id))}
              />
            </div>
          </motion.div>
        )}

        {activeTab === "folders" && (
          <motion.div
            key="folders"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pt-16"
          >
            <FolderSection
              folders={folders}
              onFolderClick={handleFolderClick}
              onUploadClick={() => setShowUpload(true)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload Modal */}
      <UploadModal
        open={showUpload}
        onClose={() => setShowUpload(false)}
        onUploadDone={fetchMedia}
        folders={folders}
      />

      {/* Fullscreen Viewer */}
      <AnimatePresence>
        {viewer.open && filteredMedia.length > 0 && (
          <FullscreenViewer
            items={filteredMedia}
            startIndex={viewer.index}
            onClose={() => setViewer({ open: false, index: 0 })}
            onDelete={handleViewerDelete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
