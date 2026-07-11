import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  { name: "Ahmed Al-Rashidi", country: "UAE", flag: "🇦🇪", rating: 5, text: "MK Japan has been our trusted partner for over 8 years. Their professionalism, transparency, and quality of vehicles is second to none. We've imported over 200 cars through them." },
  { name: "James Mwangi", country: "Kenya", flag: "🇰🇪", rating: 5, text: "The team made the entire import process seamless. From selecting the car at auction to delivery at Mombasa port, everything was handled perfectly." },
  { name: "Muhammad Tariq", country: "Pakistan", flag: "🇵🇰", rating: 5, text: "Best prices in the market and the quality inspection is very thorough. I've been a loyal customer for 5 years and have never been disappointed." },
  { name: "David Osei", country: "Ghana", flag: "🇬🇭", rating: 5, text: "Excellent service from start to finish. MK Japan guided us through every step including documentation, customs, and delivery. Outstanding professionalism." },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-gradient-to-b from-blue-50/50 to-white relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary/40" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Client Stories</span>
            <div className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            What Our Clients <span className="gradient-text">Say</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="group bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1.5 h-0 bg-gradient-to-b from-primary to-secondary group-hover:h-full transition-all duration-500 rounded-l-2xl" />
              <Quote className="w-8 h-8 text-blue-100 mb-4" />
              <div className="flex mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-gray-600 font-light leading-relaxed mb-8 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-xl">{t.flag}</div>
                <div>
                  <p className="text-gray-900 font-bold text-sm">{t.name}</p>
                  <p className="text-primary text-xs font-semibold uppercase tracking-wider">{t.country}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
