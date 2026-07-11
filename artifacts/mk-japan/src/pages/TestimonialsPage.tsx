import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Link } from "wouter";

const testimonials = [
  { name: "Ahmed Al-Rashidi", country: "UAE", flag: "🇦🇪", rating: 5, years: "8 years", cars: "200+", text: "MK Japan has been our trusted partner for over 8 years. Their professionalism, transparency, and quality of vehicles is second to none. Every transaction has been flawless." },
  { name: "James Mwangi", country: "Kenya", flag: "🇰🇪", rating: 5, years: "5 years", cars: "50+", text: "The team made the entire import process seamless. From selecting the car at auction to delivery at Mombasa port, everything was handled perfectly." },
  { name: "Muhammad Tariq", country: "Pakistan", flag: "🇵🇰", rating: 5, years: "5 years", cars: "30+", text: "Best prices in the market and the quality inspection is very thorough. I've been a loyal customer for 5 years and have never been disappointed." },
  { name: "David Osei", country: "Ghana", flag: "🇬🇭", rating: 5, years: "3 years", cars: "20+", text: "Excellent service from start to finish. MK Japan guided us through every step including documentation, customs, and delivery." },
  { name: "Khalid Al-Mutairi", country: "Kuwait", flag: "🇰🇼", rating: 5, years: "4 years", cars: "45+", text: "I've tried many export companies but MK Japan stands above all. Communication is excellent, pricing is fair, vehicles always arrive as described." },
  { name: "Samuel Otieno", country: "Uganda", flag: "🇺🇬", rating: 5, years: "2 years", cars: "15+", text: "As a car dealer in Uganda, MK Japan has transformed my business. Their reliable supply chain and competitive prices have helped me grow significantly." },
  { name: "Fatima Al-Zahra", country: "Bahrain", flag: "🇧🇭", rating: 5, years: "6 years", cars: "80+", text: "We run a fleet management company and MK Japan is our exclusive supplier. The consistency in quality and service has made them indispensable." },
  { name: "Rajesh Patel", country: "UK", flag: "🇬🇧", rating: 5, years: "3 years", cars: "25+", text: "Importing JDM vehicles to the UK involves a lot of paperwork. MK Japan made this process effortless with their knowledge of UK compliance requirements." },
];

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function TestimonialsPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 top-0 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="Client Stories" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">What Clients <span className="gradient-text">Say</span></h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl">Trusted by clients from 100+ countries. Real stories from real partners worldwide.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[["100+", "Countries"], ["10k+", "Cars Exported"], ["98%", "Satisfaction Rate"], ["15+", "Years Trust"]].map(([val, label]) => (
              <div key={label}>
                <div className="text-3xl font-black text-primary mb-1">{val}</div>
                <div className="text-gray-400 text-xs uppercase tracking-widest">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-background to-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 2) * 0.12 }} whileHover={{ y: -6 }} className="group bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1.5 h-0 bg-gradient-to-b from-primary to-secondary group-hover:h-full transition-all duration-500 rounded-l-2xl" />
                <Quote className="w-8 h-8 text-blue-100 mb-4" />
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (<Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />))}
                </div>
                <p className="text-gray-600 font-light leading-relaxed mb-8 italic">"{t.text}"</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-full flex items-center justify-center text-xl">{t.flag}</div>
                    <div>
                      <p className="text-gray-900 font-bold text-sm">{t.name}</p>
                      <p className="text-primary text-xs font-semibold uppercase tracking-wider">{t.country}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-400 text-xs">{t.years} client</p>
                    <p className="text-primary text-xs font-bold">{t.cars} cars</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.08)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Join Our Global Client Family</h2>
            <p className="text-white/75 mb-8 max-w-lg mx-auto">Start your journey with MK Japan today.</p>
            <motion.div whileHover={{ scale: 1.05, y: -2 }}>
              <Link href="/contact" className="inline-block bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all shadow-xl">
                Get Started
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
