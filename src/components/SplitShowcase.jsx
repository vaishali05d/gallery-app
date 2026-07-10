"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2 } from 'lucide-react';

const STATIC_SLIDES = [
  {
    id: 1,
    tag: 'Photography',
    title: 'Raw Cityscape',
    description: 'The only way to make sense out of change is to plunge into it, move with it, and join the dance.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 2,
    tag: 'Exploration',
    title: 'The Kingdom',
    description: 'Zen does not confuse spirituality with thinking about God while one is peeling potatoes. Zen spirituality is just to peel the potatoes.',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 3,
    tag: 'Miscellaneous',
    title: 'Going in Deep',
    description: "To have faith is to trust yourself to the water. When you swim you don't grab hold of the water, because if you do you will sink and drown. Instead you relax, and float.",
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 4,
    tag: 'Nightsky',
    title: 'Galactic Oneness',
    description: 'Things are as they are. Looking out into the universe at night, we make no comparisons between right and wrong stars, nor between well and badly arranged constellations.',
    image: 'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 5,
    tag: 'HTML5 Video',
    title: 'Wonderful Sunrise',
    description: 'You and I are all as much continuous with the physical universe as a wave is continuous with the ocean.',
    image: 'https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 6,
    tag: 'Traveling',
    title: 'Vast Deserts',
    description: 'The journey of a thousand miles begins with a single step. Explore the vast untouched sands of time.',
    image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=1200&q=80',
  }
];

function getFolder(publicId) {
  const stripped = (publicId || '').replace(/^my-gallery\//, '');
  const parts = stripped.split('/');
  return parts.length > 1 ? parts[0] : null;
}

function mapMediaToSlides(items) {
  return items.map((item, idx) => {
    const folder = getFolder(item.public_id);
    const filename = (item.public_id || '').split('/').pop()?.replace(/\.[^.]+$/, '') || `Image ${idx + 1}`;
    const title = filename.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    const tag = folder ? folder.charAt(0).toUpperCase() + folder.slice(1) : 'Gallery';
    return {
      id: item.public_id,
      tag,
      title,
      description: '',
      image: item.secure_url,
    };
  });
}

export default function SplitShowcase({ previewItems }) {
  const slides = useMemo(() => {
    const images = (previewItems || []).filter((i) => i.kind === 'image').slice(0, 6);
    return images.length > 0 ? mapMediaToSlides(images) : STATIC_SLIDES;
  }, [previewItems]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setCurrentIndex(0);
  }, [slides]);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleSelect = (index) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const nextIndex = (currentIndex + 1) % slides.length;

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden select-none font-sans text-white">

      {/* 1. TOP MARQUEE INDICATOR */}
      <div className="absolute top-24 left-0 right-0 z-40 flex justify-center items-center pointer-events-auto">
        <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md p-2 rounded-lg border border-white/10 shadow-2xl">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => handleSelect(idx)}
              className={`relative w-12 h-10 md:w-16 md:h-12 rounded overflow-hidden transition-all duration-300 transform hover:scale-105 ${
                idx === currentIndex ? 'ring-2 ring-white scale-110 shadow-lg z-10' : 'opacity-60 hover:opacity-100'
              }`}
            >
              <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* 2. MAIN IMMERSIVE SPLIT PRESENTATION LAYOUT */}
      <div className="w-full h-full flex relative">

        {/* LEFT PANEL: Dynamic Background & Content Base */}
        <div className="hidden md:block w-[28%] h-full relative overflow-hidden border-r border-white/5 z-20">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ y: direction > 0 ? '100%' : '-100%' }}
              animate={{ y: 0 }}
              exit={{ y: direction > 0 ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 45, damping: 15 }}
              className="absolute inset-0 w-full h-full"
            >
              <img src={slides[currentIndex].image} className="w-full h-full object-cover filter brightness-[0.65]" alt="Left Panel view" />
            </motion.div>
          </AnimatePresence>

          {/* DYNAMIC SIDE NAVIGATION (Pinned to Left Frame overlay) */}
          <div className="absolute top-0 left-0 h-full w-full flex flex-col justify-center px-8 md:px-12 z-30 bg-gradient-to-r from-black/50 to-transparent">
            <div className="space-y-6">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  onClick={() => handleSelect(idx)}
                  className="group flex flex-col items-start text-left focus:outline-none block w-fit"
                >
                  <span className={`text-[10px] uppercase tracking-widest transition-all duration-300 ${
                    idx === currentIndex ? 'text-teal-400 font-bold' : 'text-gray-400 opacity-60 group-hover:opacity-100'
                  }`}>
                    {slide.tag}
                  </span>
                  <span className={`text-base md:text-lg font-semibold transition-all duration-300 tracking-wide mt-0.5 ${
                    idx === currentIndex ? 'text-white translate-x-2' : 'text-white/60 group-hover:text-white group-hover:translate-x-1'
                  }`}>
                    {slide.title}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: Slide Reveal & Next Slide Parallax Peek */}
        <div className="w-full md:w-[72%] h-full relative overflow-hidden z-10">
          <AnimatePresence initial={false} custom={direction}>
            {/* The Active Focused Canvas Frame */}
            <motion.div
              key={currentIndex}
              custom={direction}
              initial={{ x: direction > 0 ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: direction > 0 ? '-100%' : '100%' }}
              transition={{ type: 'spring', stiffness: 45, damping: 15 }}
              className="absolute inset-0 w-full h-full z-10"
            >
              <img src={slides[currentIndex].image} className="w-full h-full object-cover filter brightness-[0.85]" alt="Main interactive visual" />
            </motion.div>
          </AnimatePresence>

          {/* Next Slide Preview Element (Sneak peek framing right edge layout match video) */}
          <div className="absolute right-0 top-0 bottom-0 w-1/4 h-full pointer-events-none z-0 opacity-50 overflow-hidden">
            <img src={slides[nextIndex].image} className="w-full h-full object-cover scale-110 translate-x-4" alt="Next slide preview peek" />
          </div>
        </div>

      </div>

      {/* 3. DYNAMIC METADATA DISPLAYER (Overlayed lower container across split bounds) */}
      <div className="absolute bottom-12 left-0 md:left-[38%] right-0 px-6 md:pl-12 md:pr-16 z-40 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-wide drop-shadow-md mb-4">
              {slides[currentIndex].title}
            </h1>
            <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-xl drop-shadow-sm font-light">
              {slides[currentIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Lower Right Border Expand Toggle */}
        <div className="absolute right-6 md:right-12 bottom-0 pointer-events-auto">
          <button className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm transition-all active:scale-95">
            <Maximize2 className="w-5 h-5 text-white/90" />
          </button>
        </div>
      </div>

    </div>
  );
}