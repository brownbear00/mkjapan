import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Al-Rashidi",
    country: "UAE",
    flag: "🇦🇪",
    rating: 5,
    text: "MK Japan has been our trusted partner for over 8 years. Their professionalism, transparency, and quality of vehicles is second to none. We have imported over 200 cars through them.",
  },
  {
    name: "James Mwangi",
    country: "Kenya",
    flag: "🇰🇪",
    rating: 5,
    text: "The team at MK Japan made the entire import process seamless. From selecting the car at auction to delivery at Mombasa port, everything was handled perfectly.",
  },
  {
    name: "Muhammad Tariq",
    country: "Pakistan",
    flag: "🇵🇰",
    rating: 5,
    text: "Best prices in the market and the quality inspection is very thorough. I have been a loyal customer for 5 years and have never been disappointed. Highly recommended.",
  },
  {
    name: "David Osei",
    country: "Ghana",
    flag: "🇬🇭",
    rating: 5,
    text: "Excellent service from start to finish. MK Japan guided us through every step, including documentation, customs, and delivery. Outstanding professionalism.",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-secondary" />
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">Client Stories</h3>
            <div className="h-px w-12 bg-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            What Our Clients{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group bg-background border border-white/5 p-8 rounded-sm hover:border-secondary/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-secondary to-primary group-hover:h-full transition-all duration-500" />
              
              <div className="flex mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                ))}
              </div>
              
              <p className="text-white/70 font-light leading-relaxed mb-8 text-sm italic">
                "{t.text}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/20 border border-secondary/30 rounded-full flex items-center justify-center text-lg">
                  {t.flag}
                </div>
                <div>
                  <p className="text-white font-bold text-sm">{t.name}</p>
                  <p className="text-secondary text-xs font-medium uppercase tracking-wider">{t.country}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
