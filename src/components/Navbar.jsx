"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, Grid3X3, Home, Menu, Search, Upload, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const tabs = [
  { id: "home",    label: "Home",       icon: Home },
  { id: "media",   label: "All Images", icon: Grid3X3 },
  { id: "folders", label: "Folders",    icon: FolderOpen },
];

function AscendText({ text, isActive }) {
  return (
    <span className="relative block h-[1.2em] overflow-hidden leading-tight">
      <motion.span
        className="block font-medium"
        initial={false}
        variants={{
          rest: { y: "0%" },
          hover: { y: "-100%" },
        }}
        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
        style={{ color: isActive ? "#193f6e" : "#4a7cb9" }}
      >
        {text}
      </motion.span>
      <motion.span
        className="absolute left-0 top-0 block font-medium"
        initial={false}
        variants={{
          rest: { y: "100%" },
          hover: { y: "0%" },
        }}
        transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
        style={{ color: "#193f6e" }}
      >
        {text}
      </motion.span>
    </span>
  );
}

export default function Navbar({ activeTab, setActiveTab, search, setSearch, onUploadClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hoveredTab, setHoveredTab] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const highlightedTab = hoveredTab || activeTab;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        backgroundColor: scrolled ? "rgba(255, 255, 255, 0.8)" : "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px)",
        borderBottom: "3px solid rgba(177, 211, 227, 0.8)",
        boxShadow: scrolled ? "0 10px 30px rgba(25, 63, 110, 0.08)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex md:grid md:grid-cols-[auto_1fr_auto] items-center justify-between">

        {/* ── Left: Logo ── */}
        <div className="flex justify-start">
          <button
            onClick={() => setActiveTab("home")}
            className="relative w-24 sm:w-32 h-16 sm:h-20 transition-transform active:scale-95"
          >
            <Image
              src="/gallery logo.png"
              alt="Gallery Logo"
              fill
              className="object-contain object-left"
              priority
            />
          </button>
        </div>

        {/* ── Center: Nav Tabs ── */}
        {/* <div className="flex justify-center items-center"> */}
          <nav className="hidden md:flex justify-center items-center gap-10">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isHighlighted = highlightedTab === tab.id;

              return (
                <motion.button
                  key={tab.id}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  onClick={() => setActiveTab(tab.id)}
                  onMouseEnter={() => setHoveredTab(tab.id)}
                  onMouseLeave={() => setHoveredTab(null)}
                  onFocus={() => setHoveredTab(tab.id)}
                  onBlur={() => setHoveredTab(null)}
                  className="group relative flex h-8 w-28 items-center justify-center gap-2 overflow-visible rounded-full transition-all"
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-pill-glow"
                      className="absolute -inset-2 rounded-full blur-xl"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 50%, rgba(114, 165, 211, 0.28), rgba(25, 63, 110, 0.10) 55%, rgba(255, 255, 255, 0) 78%)",
                      }}
                      transition={{ type: "spring", stiffness: 320, damping: 32 }}
                    />
                  )}

                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full shadow-sm"
                      style={{
                        background: "rgba(255, 255, 255, 0.98)",
                        border: "1px solid rgba(25, 63, 110, 0.1)",
                      }}
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    />
                  )}

                  <Icon
                    className={`relative z-10 w-4.5 h-4.5 transition-colors duration-300 ${
                      isHighlighted ? "text-[#193f6e]" : "text-[#72a5d3]"
                    }`}
                  />

                  <span className="relative z-10 hidden md:block">
                    <AscendText text={tab.label} isActive={isHighlighted} />
                  </span>
                </motion.button>
              );
            })}
          </nav>
        {/* </div> */}

        {/* ── Right: Actions ── */}
        <div className="flex items-center justify-end gap-2 sm:gap-4">
          <div className="relative hidden md:flex items-center">
            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 250, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 h-8 max-w-[55vw] rounded-full border border-blue-100 bg-white shadow-inner"
                >
                  <Search className="w-5 h-5 sm:w-6 sm:h-6 text-blue-300 shrink-0" />
                  <input
                    autoFocus
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search..."
                    className="w-full bg-transparent text-sm outline-none text-[#193f6e] placeholder:text-blue-200"
                  />
                  <button onClick={() => { setSearchOpen(false); setSearch(""); }} className="shrink-0">
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400 hover:text-red-400 transition-colors" />
                  </button>
                </motion.div>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.08, backgroundColor: "rgba(25, 63, 110, 0.04)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 w-8 h-8 flex items-center justify-center rounded-full text-[#3b6ba5] border border-blue-400 hover:border-blue-300 transition-all"
                >
                  <Search className="w-6 h-6" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ y: -2, boxShadow: "0 8px 20px rgba(25, 63, 110, 0.2)" }}
            whileTap={{ scale: 0.97 }}
            onClick={onUploadClick}
            className="flex items-center justify-center w-10 sm:w-28 h-8 gap-2 px-0 sm:px-7 py-3 rounded-full bg-[#193f6e] text-white text-md font-bold shadow-md shadow-blue-900/10"
          >
            <Upload className="w-4 h-4" />
            <span className="hidden sm:block">Upload</span>
          </motion.button>

          {/* ── Mobile menu toggle ── */}
          <button
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 w-8 h-8 flex items-center justify-center rounded-full text-[#3b6ba5] border border-blue-400 hover:border-blue-300 transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* ── Mobile Nav Menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
            className="md:hidden overflow-hidden border-t border-blue-100 bg-white/95"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              <div className="flex items-center gap-2 mb-2 px-4 py-2.5 rounded-xl border border-blue-100 bg-white shadow-inner">
                <Search className="w-5 h-5 text-blue-300 shrink-0" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-transparent text-sm outline-none text-[#193f6e] placeholder:text-blue-200"
                />
                {search && (
                  <button onClick={() => setSearch("")} className="shrink-0">
                    <X className="w-4 h-4 text-gray-400 hover:text-red-400 transition-colors" />
                  </button>
                )}
              </div>

              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;

                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl transition-colors"
                    style={{
                      backgroundColor: isActive ? "rgba(25, 63, 110, 0.06)" : "transparent",
                      color: isActive ? "#193f6e" : "#4a7cb9",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
