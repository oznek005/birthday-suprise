"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * @param {Object} props
 * @param {Date} props.targetDate - Objek tanggal target hitung mundur
 * @param {Function} props.onComplete - Fungsi callback saat waktu habis
 */
export default function CelestialCountdown({ targetDate, onComplete }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  // Kalkulasi sisa waktu murni dikonversi ke Jam, Menit, Detik
  const calculateTime = useCallback(() => {
    const difference = targetDate.getTime() - new Date().getTime();
    
    if (difference <= 0) {
      onComplete();
      return;
    }

    setTimeLeft({
      hours: Math.floor(difference / (1000 * 60 * 60)),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    });
  }, [targetDate, onComplete]);

  useEffect(() => {
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [calculateTime]);

  // Data mapping diubah ke Bahasa Inggris agar serasi dengan gaya desain editorial global
  const timeBlocks = [
    { label: "hours", value: timeLeft.hours, key: "hours" },
    { label: "minutes", value: timeLeft.minutes, key: "minutes" },
    { label: "seconds", value: timeLeft.seconds, key: "seconds" }
  ];

  return (
    <div className="min-h-screen bg-[#fdfaf7] text-[#2d221e] flex flex-col items-center justify-center p-6 font-serif relative overflow-hidden">
      
      {/* BACKGROUND ROSÉ FLUID LIQUID ART */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.05, 0.95, 1],
            rotate: [0, 90, 180, 360],
            x: [0, 30, -20, 0],
            y: [0, -40, 20, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#fceee9] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] blur-3xl opacity-80" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 0.9, 1.1, 1],
            rotate: [360, 270, 90, 0],
            x: [0, -40, 30, 0],
            y: [0, 50, -30, 0]
          }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#f3e5d8]/50 rounded-[50%_40%_30%_70%_/_50%_60%_40%_60%] blur-3xl opacity-70" 
        />
      </div>

      {/* BACKGROUND GRAPHIC TEXTURE */}
      <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#2d221e_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />
      
      {/* CONTAINER ELEMEN EDITORIAL */}
      <div className="z-10 text-center max-w-md w-full px-4">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#9c847c] font-sans block mb-6">
          Counting Down the Moments
        </span>
        
        <motion.h1 
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="text-2xl md:text-3xl font-normal italic text-[#2d221e] mb-16 tracking-wide"
        >
          To my universe, something is waiting for you...
        </motion.h1>

        {/* 3-COLUMN MINIMALIST SYMETRIC GRID */}
        <div className="grid grid-cols-3 gap-6 max-w-xs mx-auto mb-16 relative">
          {timeBlocks.map((block) => (
            <div key={block.key} className="flex flex-col items-center border-b border-[#e6e1da] h-24 pb-2 justify-between">
              
              {/* ROLLING ANIMATE PRESENCE CONTAINER */}
              <div className="relative h-14 w-full flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="popLayout">
                  <motion.span
                    key={`${block.key}-${block.value}`} 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ type: "spring", stiffness: 120, damping: 15 }}
                    className="text-3xl md:text-4xl font-light text-[#2d221e] tracking-tighter font-sans absolute"
                  >
                    {String(block.value || 0).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>

              <span className="text-[10px] text-[#9c847c] tracking-widest font-sans font-light uppercase">
                {block.label}
              </span>
            </div>
          ))}
        </div>

        {/* SUB-TEXT FOOTER (Dibuat menjadi Bahasa Inggris puitis agar estetik) */}
        <motion.p 
          animate={{ opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-xs text-[#9c847c] font-sans tracking-wide leading-relaxed max-w-xs mx-auto italic"
        >
          "Please wait a little longer, this space will unfold automatically when the clock strikes midnight."
        </motion.p>
      </div>
    </div>
  );
}