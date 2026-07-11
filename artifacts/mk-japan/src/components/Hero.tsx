import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ChevronDown } from "lucide-react";
import heroBg from "@assets/generated_images/sleek_black_luxury_sedan_35fc.png";

const words = ["Premium", "Trusted", "Global", "Reliable"];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIndex((i) => (i + 1) % words.length), 2500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})`, backgroundAttachment: "fixed" }}
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-gray-950/95 via-gray-900/85 to-gray-900/50" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />

      {/* Decorative rings */}
      <div className="absolute right-[10%] top-1/4 w-64 h-64 rounded-full border border-blue-400/10 animate-spin-slow pointer-events-none" />
      <div className="absolute right-[12%] top-1/4 w-44 h-44 rounded-full border border-blue-400/15 pointer-events-none" style={{ animation: "spin-slow 8s linear infinite reverse" }} />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-blue-400/30 bg-blue-500/10 backdrop-blur-sm rounded-full text-blue-300 text-xs font-bold uppercase tracking-widest"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            Global Network — 100+ Countries
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05] tracking-tight mb-6"
          >
            <span className="block">MK JAPAN</span>
            <span className="block text-2xl md:text-4xl lg:text-5xl font-light mt-3 text-blue-300 tracking-normal">
              The Car Exporting Company
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="text-white/60 text-lg font-light">Your</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={words[wordIndex]}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="text-lg font-bold text-blue-400"
              >
                {words[wordIndex]}
              </motion.span>
            </AnimatePresence>
            <span className="text-white/60 text-lg font-light">Partner in Japan</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="text-lg md:text-xl text-white/65 leading-relaxed mb-10 max-w-xl font-light"
          >
            One of the leading automobile trading companies headquartered in Karachi, Pakistan. Precision engineered for global commerce.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.55 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-blue-500 text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-xl shadow-blue-900/40">
                Book Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/services" className="inline-flex items-center gap-2 border border-white/30 hover:border-white/60 backdrop-blur-sm text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300">
                Our Services
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-white/10"
          >
            {[["100+", "Countries"], ["15+", "Years"], ["10k+", "Cars"], ["98%", "Satisfaction"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-2xl font-black text-white">{val}</div>
                <div className="text-white/50 text-xs uppercase tracking-widest">{label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 z-10"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
