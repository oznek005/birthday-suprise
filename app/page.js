"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Volume2, VolumeX, ArrowRight, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';
import CelestialCountdown from '../components/CelestialCountdown';

// =========================================================================
// CONFIGURATION: TARGET TIME & TESTING MODE
// =========================================================================

// 1. Tanggal asli target utama (9 Juni 2026, jam 00:00:00 tengah malam)
const TANGGAL_ASLI = new Date(2026, 5, 9, 0, 0, 0); 

// 2. TOMBOL TESTING: Isi angka menit di sini untuk mencoba countdown singkat!
// JIKA SUDAH SELESAI TESTING DAN MAU DIKUNCI KE TANGGAL ASLI, UBAH ANGKA INI MENJADI 0.
const MENIT_TESTING = 0; 

// 3. Otomatisasi penggabungan logika target waktu
const TARGET_BIRTHDAY = MENIT_TESTING > 0 
  ? new Date(new Date().getTime() + MENIT_TESTING * 60 * 1000) 
  : TANGGAL_ASLI;

// =========================================================================

// AUDIO URL BGM (Sudah Diperbarui)
const ROMANTIC_BGM_URL = "/monokrom.mp3"; 

// PHOTOGRAPHY GALLERY IMAGES DATA
const photos = [
  { url: "/image1.png", caption: "Chapter I — Di mana semuanya terasa lebih indah." },
  { url: "/image2.png", caption: "Chapter II — Senyum yang selalu menenangkan badai." },
  { url: "/image3.png", caption: "Chapter III — Setiap tawa kecil yang kita bagi bersama." },
  { url: "/image4.png", caption: "Chapter IV — Menjelajahi dunia genggam demi genggam." },
  { url: "/image5.png", caption: "Chapter V — Tempat paling nyaman di semesta ini." },
  { url: "/image6.png", caption: "Chapter VI — Selamat bertambah usia, Sayang." },
];

// TEKS UNTUK ANIMASI MENGETIK DI HALAMAN AKHIR
const THANK_YOU_TEXT = "Terima kasih sudah bertahan hingga sejauh ini, terima kasih sudah lahir ke dunia, dan terima kasih telah mengizinkanku menjadi bagian dari perjalanan penuh warna hidupmu. Selamat ulang tahun, Semestaku. ❤️";

// =========================================================================
// ANIMATION VARIANTS FOR GALLERY (LIGHTWEIGHT & PREMIUM)
// =========================================================================
const galleryContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const photoVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
    },
  },
};

export default function BirthdayPage() {
  const [isLocked, setIsLocked] = useState(true);
  const [step, setStep] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [audio, setAudio] = useState(null);
  const [isFlameBlown, setIsFlameBlown] = useState(false);

  // 1. Real-time sync countdown lock check
  useEffect(() => {
    const checkLockStatus = () => {
      setIsLocked(new Date().getTime() < TARGET_BIRTHDAY.getTime());
    };
    
    checkLockStatus();
    const timer = setInterval(checkLockStatus, 1000);
    return () => clearInterval(timer);
  }, []);

  // 2. Audio initialization & Image Preloading optimization
  useEffect(() => {
    // Init Audio BGM
    const bgm = new Audio(ROMANTIC_BGM_URL); 
    bgm.loop = true;
    bgm.volume = 0.4; 
    setAudio(bgm);

    // Preload Gallery Images
    photos.forEach((photo) => {
      const img = new Image();
      img.src = photo.url;
    });

    return () => {
      if (bgm) bgm.pause();
    };
  }, []);

  const toggleMute = () => {
    if (audio) {
      audio.muted = !audio.muted;
      setIsMuted(!isMuted);
    }
  };

  const handleReplay = () => {
    setIsFlameBlown(false);
    if (audio) {
      audio.currentTime = 0; 
      if (isMuted) {
        audio.muted = false;
        setIsMuted(false);
      }
      audio.play().catch(() => console.log("Audio active."));
    }
    setStep(1);
  };

  // PREMIUM FALLING ROSE PETALS CONFETTI EFFECTS
  const triggerRosePetals = () => {
    const end = Date.now() + (4 * 1000);
    const colors = ['#b91c1c', '#e11d48', '#fb7185', '#9f1239'];

    (function frame() {
      confetti({ particleCount: 1, angle: 60, spread: 55, origin: { x: 0 }, colors: colors, scalar: 1.2, drift: 0.5 });
      confetti({ particleCount: 1, angle: 120, spread: 55, origin: { x: 1 }, colors: colors, scalar: 1.2, drift: -0.5 });
      if (Date.now() < end) requestAnimationFrame(frame);
    }());
  };

  const nextStep = () => {
    if (step === 1 && audio) {
      audio.play().catch(() => console.log("Audio playing."));
    }
    if (step === 4) {
      triggerRosePetals();
    }
    setStep(step + 1);
  };

  const handleBlowCandle = () => {
    if (isFlameBlown) return;
    
    setIsFlameBlown(true);
    triggerRosePetals();
    
    setTimeout(() => {
      nextStep();
    }, 700);
  };

  if (isLocked) {
    return <CelestialCountdown targetDate={TARGET_BIRTHDAY} onComplete={() => setIsLocked(false)} />; 
  }

  const textLetters = Array.from(THANK_YOU_TEXT);

  return (
    <div className="min-h-screen bg-[#fdfaf7] text-[#2d221e] flex flex-col items-center justify-center overflow-x-hidden p-4 md:p-6 relative font-serif">
      
      {/* RE-USABLE ROSÉ FLUID CANVAS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div 
          animate={{ scale: [1, 1.05, 0.95, 1], rotate: [0, 90, 180, 360], x: [0, 30, -20, 0], y: [0, -40, 20, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-[#fceee9] rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] blur-3xl opacity-80" 
        />
        <motion.div 
          animate={{ scale: [1, 0.9, 1.1, 1], rotate: [360, 270, 90, 0], x: [0, -40, 30, 0], y: [0, 50, -30, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#f3e5d8]/50 rounded-[50%_40%_30%_70%_/_50%_60%_40%_60%] blur-3xl opacity-70" 
        />
      </div>

      <div className="absolute inset-0 opacity-[0.015] bg-[radial-gradient(#2d221e_1.5px,transparent_1.5px)] [background-size:20px_20px] pointer-events-none" />

      {/* AUDIO MUTE ACTION BUTTON */}
      {step > 1 && (
        <button 
          onClick={toggleMute}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white/70 border border-[#e6e1da] text-[#9c847c] hover:text-[#2d221e] transition-all backdrop-blur-sm shadow-sm"
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      )}

      <AnimatePresence mode="wait">
        {/* STEP 1: Bespoke Card Envelope Entry */}
        {step === 1 && (
          <motion.div
            key="rosé-step1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center z-10 max-w-sm w-full bg-white border border-[#e6e1da] p-10 rounded-2xl shadow-[0_15px_40px_rgba(45,34,30,0.03)]"
          >
            <div className="w-12 h-12 mx-auto mb-6 rounded-full bg-[#fdfaf7] border border-[#e6e1da] flex items-center justify-center text-[#c55d5d]">
              <Heart size={18} fill="currentColor" className="animate-pulse" />
            </div>
            <h1 className="text-xl font-normal text-[#2d221e] tracking-wide mb-3">
              Ada sebuah surat untukmu.
            </h1>
            <p className="text-xs text-[#9c847c] font-sans leading-relaxed mb-8 max-w-[240px] mx-auto">
              Dibuat dengan penuh ketulusan, khusus untuk merayakan hari kelahiranmu.
            </p>
            <button
              onClick={nextStep}
              className="group px-6 py-3 bg-[#2d221e] text-white text-xs font-sans uppercase tracking-widest rounded-lg hover:bg-[#1a1512] transition-all duration-300 flex items-center gap-2 mx-auto"
            >
              Buka Surat <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        )}

        {/* STEP 2: Editorial Letter Narrative Content */}
        {step === 2 && (
          <motion.div
            key="rosé-step2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-md w-full bg-white border border-[#e6e1da] rounded-2xl p-8 md:p-10 z-10 relative mx-4 shadow-[0_20px_50px_rgba(45,34,30,0.04)]"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#9c847c] font-sans block mb-6 text-center">— Dear, Semestaku</span>
            <div className="text-[#2d221e] font-light text-left leading-relaxed text-sm md:text-base space-y-5 px-2">
              <p>
                Hari ini adalah pengingat indah tentang betapa beruntungnya aku bisa memilikimu di dalam hidupku. 
              </p>
              <p>
                Terima kasih sudah menjadi tempat paling aman untuk pulang, pendengar terbaik, dan alasan di balik senyum tulusku setiap hari. Di usiamu yang baru ini, aku berharap bisa terus ada untuk mendukung, menemani, dan tumbuh bersamamu di setiap musim.
              </p>
              <p className="italic text-[#c55d5d] font-normal pt-2 text-center font-serif">
                Selamat ulang tahun. Aku menyayangimu, hari ini dan seterusnya. ❤️
              </p>
            </div>
            <button
              onClick={nextStep}
              className="w-full mt-10 py-3 bg-[#fdfaf7] hover:bg-[#f5efe6] text-[#2d221e] font-sans text-xs uppercase tracking-widest rounded-lg border border-[#e6e1da] transition-all flex items-center justify-center gap-2"
            >
              Lanjutkan <ArrowRight size={12} />
            </button>
          </motion.div>
        )}

        {/* STEP 3: Minimal Candle Blowout Scene */}
        {step === 3 && (
          <motion.div
            key="rosé-step3"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center z-10 max-w-sm px-4 flex flex-col items-center"
          >
            <h2 className="text-xl font-normal text-[#2d221e] mb-1 tracking-wide">Make a Wish</h2>
            <p className="text-[10px] font-sans text-[#9c847c] tracking-widest uppercase mb-16">Ketuk sumbu lilin untuk meniupnya</p>
            
            <div 
              onClick={handleBlowCandle}
              className="relative w-40 h-48 flex flex-col items-center justify-end cursor-pointer group"
            >
              <AnimatePresence>
                {!isFlameBlown && (
                  <motion.div 
                    initial={{ scale: 1, opacity: 0.8 }}
                    animate={{ scale: [1, 1.1, 1], y: [0, -1, 0], opacity: [0.8, 1, 0.8] }}
                    exit={{ scale: 0, opacity: 0, transition: { duration: 0.2 } }}
                    transition={{ repeat: Infinity, duration: 0.7, ease: "easeInOut" }}
                    className="w-3.5 h-6 bg-gradient-to-t from-[#ea580c] via-[#f97316] to-[#fef08a] rounded-full blur-[0.5px] shadow-[0_0_20px_rgba(249,115,22,0.4)]"
                  />
                )}
              </AnimatePresence>

              <div className="w-[1px] h-3 bg-[#2d221e]/30" />
              <div className="w-6 h-28 bg-gradient-to-b from-white to-[#fcfaf7] border border-[#e6e1da] rounded-t shadow-sm relative flex flex-col items-center pt-4">
                <div className="w-[1px] h-full bg-[#f5efe6]" />
              </div>
              
              <span className="text-[10px] font-sans text-[#9c847c] mt-6 tracking-wider uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                {isFlameBlown ? "[ Lilin Padam ✨ ]" : "[ Sentuh Sumbu Lilin ]"}
              </span>
            </div>
          </motion.div>
        )}

        {/* STEP 4: Editorial Polaroid Picture Array Grid */}
        {step === 4 && (
          <motion.div
            key="rosé-step4"
            initial="hidden"
            animate="visible"
            variants={galleryContainerVariants}
            exit={{ opacity: 0, scale: 0.95 }}
            className="text-center z-10 max-w-5xl w-full px-2 flex flex-col items-center gap-8 md:gap-10 my-4"
          >
            <motion.div variants={photoVariants}>
              <h1 className="text-2xl md:text-3xl font-normal tracking-wide text-[#2d221e] mb-2">
                Our Beautiful Memories.
              </h1>
              <p className="text-[10px] font-sans text-[#9c847c] max-w-sm mx-auto tracking-widest uppercase font-light">
                Setiap detik bersamamu adalah bagian favoritku.
              </p>
            </motion.div>

            {/* Grid Responsif + no-scrollbar Terintegrasi */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-8 w-full max-w-4xl max-h-[60vh] overflow-y-auto no-scrollbar sm:max-h-none sm:overflow-visible px-2 py-1">
              {photos.map((photo, index) => (
                <motion.div
                  key={index}
                  variants={photoVariants}
                  className="bg-white border border-[#e6e1da] p-2 md:p-3 shadow-[0_10px_30px_rgba(45,34,30,0.02)] flex flex-col group cursor-pointer overflow-hidden rounded-sm"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden bg-[#fdfaf7] relative rounded-sm">
                    <motion.img 
                      src={photo.url} 
                      alt="Memory" 
                      className="w-full h-full object-cover filter brightness-[98%] will-change-transform" 
                      whileHover={{
                        scale: 1.05,
                        brightness: 1,
                        transition: { duration: 0.4 }
                      }}
                    />
                  </div>
                  <p className="text-left italic text-[10px] md:text-xs text-[#2d221e] mt-2 md:mt-4 px-1 font-serif leading-snug">
                    {photo.caption}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div variants={photoVariants} className="flex gap-4 font-sans text-xs tracking-widest uppercase">
              <button
                onClick={triggerRosePetals}
                className="px-5 py-3 bg-white border border-[#e6e1da] hover:bg-[#fdfaf7] rounded-md text-[#2d221e] transition-all"
              >
                Tabur Mawar 🌹
              </button>
              <button
                onClick={nextStep}
                className="px-5 py-3 bg-[#2d221e] hover:bg-[#1a1512] text-white rounded-md transition-all flex items-center gap-2"
              >
                Lihat Penutup <ArrowRight size={12} />
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* STEP 5: New Minimalist Typewriter Thank You Page */}
        {step === 5 && (
          <motion.div
            key="rosé-step5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md w-full bg-white border border-[#e6e1da] rounded-2xl p-8 md:p-10 z-10 text-center shadow-[0_20px_50px_rgba(45,34,30,0.04)] mx-4"
          >
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#9c847c] font-sans block mb-6">— A Final Note</span>
            
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                visible: { transition: { staggerChildren: 0.04 } }
              }}
              className="text-[#2d221e] font-light leading-relaxed text-sm md:text-base min-h-[140px] text-center px-2 font-serif"
            >
              {textLetters.map((letter, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: { opacity: 0, display: "none" },
                    visible: { opacity: 1, display: "inline" }
                  }}
                >
                  {letter}
                </motion.span>
              ))}
              
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                className="inline-block w-[2px] h-4 bg-[#c55d5d] ml-0.5 relative top-0.5"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 8 }} 
              className="mt-10"
            >
              <button
                onClick={handleReplay}
                className="w-full py-3 bg-[#2d221e] hover:bg-[#1a1512] text-white font-sans text-xs uppercase tracking-widest rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <RotateCcw size={12} /> Baca Dari Awal
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}