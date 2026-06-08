"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

export default function CountdownScreen({ targetDate, onComplete }) {
  const calculateTimeLeft = () => {
    const difference = +targetDate - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        hari: Math.floor(difference / (1000 * 60 * 60 * 24)),
        jam: Math.floor((difference / (1000 * 60 * 60)) % 24),
        menit: Math.floor((difference / 1000 / 60) % 60),
        detik: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { hari: 0, jam: 0, menit: 0, detik: 0 };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (
        remaining.hari === 0 && remaining.jam === 0 &&
        remaining.menit === 0 && remaining.detik === 0
      ) {
        clearInterval(timer);
        onComplete();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const formatNumber = (num) => String(num).padStart(2, '0');

  return (
    <div className="min-h-screen bg-gradient-to-tr from-pink-100 via-red-50 to-rose-100 flex flex-col items-center justify-center p-4 font-body">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center z-10 max-w-md w-full bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-pink-100"
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="text-pink-500 mb-4 inline-block"
        >
          <Heart size={40} fill="currentColor" />
        </motion.div>

        <h2 className="text-xl font-bold font-title text-gray-700 mb-2">Sesuatu yang spesial bakal siap dalam...</h2>
        <p className="text-xs text-gray-400 mb-8 font-mono">Ditunggu ya sayang! 🤫</p>

        <div className="grid grid-cols-4 gap-3 mb-4">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="flex flex-col items-center">
              <motion.div
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-14 h-14 md:w-20 md:h-20 bg-gradient-to-b from-pink-500 to-rose-500 text-white rounded-2xl flex items-center justify-center text-xl md:text-3xl font-black shadow-md shadow-pink-200 font-title"
              >
                {formatNumber(value)}
              </motion.div>
              <span className="text-[10px] md:text-xs font-semibold text-gray-500 uppercase tracking-wider mt-2">
                {label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}