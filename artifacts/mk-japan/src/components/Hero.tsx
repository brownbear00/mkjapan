import React from "react";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/sleek_black_luxury_sedan_35fc.png";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Parallax setup via fixed attachment */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          backgroundAttachment: "fixed" 
        }}
      />
      
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      <div className="absolute inset-0 z-0 bg-primary/10 mix-blend-overlay" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="inline-block px-3 py-1 mb-6 border border-secondary/30 bg-secondary/10 text-secondary text-xs font-bold uppercase tracking-widest rounded-sm">
              Global Network • 100+ Countries
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight mb-6">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                MK JAPAN
              </span>
              <span className="block text-3xl md:text-5xl lg:text-6xl mt-2 text-secondary font-light tracking-normal">
                The Car Exporting Company
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 max-w-2xl font-light"
          >
            One of the leading automobile trading companies headquartered in Karachi, Pakistan. 
            Precision engineered for global commerce.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#contact"
              className="bg-secondary hover:bg-white text-white hover:text-background px-8 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300"
            >
              Book Now
            </a>
            <a
              href="#services"
              className="px-8 py-4 rounded-sm text-sm font-bold uppercase tracking-widest text-white hover:text-secondary transition-colors flex items-center gap-2"
            >
              Explore Services
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
