import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Link } from "wouter";

const testimonials = [
  { name: "Ahmed Al-Rashidi", country: "UAE", flag: "🇦🇪", rating: 5, years: "8 years", cars: "200+", text: "MK Japan has been our trusted partner for over 8 years. Their professionalism, transparency, and quality of vehicles is second to none. We have imported over 200 cars through them and every single transaction has been flawless." },
  { name: "James Mwangi", country: "Kenya", flag: "🇰🇪", rating: 5, years: "5 years", cars: "50+", text: "The team at MK Japan made the entire import process seamless. From selecting the car at auction to delivery at Mombasa port, everything was handled perfectly. The documentation was spotless." },
  { name: "Muhammad Tariq", country: "Pakistan", flag: "🇵🇰", rating: 5, years: "5 years", cars: "30+", text: "Best prices in the market and the quality inspection is very thorough. I have been a loyal customer for 5 years and have never been disappointed. The auction access they provide is unmatched." },
  { name: "David Osei", country: "Ghana", flag: "🇬🇭", rating: 5, years: "3 years", cars: "20+", text: "Excellent service from start to finish. MK Japan guided us through every step, including documentation, customs, and delivery. Outstanding professionalism and transparency throughout." },
  { name: "Khalid Al-Mutairi", country: "Kuwait", flag: "🇰🇼", rating: 5, years: "4 years", cars: "45+", text: "I have tried many export companies from Japan but MK Japan stands above all. The communication is excellent, the pricing is fair, and the vehicles always arrive in the exact condition described." },
  { name: "Samuel Otieno", country: "Uganda", flag: "🇺🇬", rating: 5, years: "2 years", cars: "15+", text: "As a car dealer in Uganda, MK Japan has transformed my business. Their reliable supply chain, competitive auction prices, and fast shipping have helped me grow significantly." },
  { name: "Fatima Al-Zahra", country: "Bahrain", flag: "🇧🇭", rating: 5, years: "6 years", cars: "80+", text: "We run a fleet management company and MK Japan is our exclusive supplier. The consistency in quality, pricing, and service has made them an indispensable business partner for us." },
  { name: "Rajesh Patel", country: "UK", flag: "🇬🇧", rating: 5, years: "3 years", cars: "25+", text: "Importing JDM vehicles to the UK involves a lot of paperwork. MK Japan made this process effortless. Their knowledge of UK compliance requirements saved us countless hours." },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Client Stories</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              What Our Clients{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Say</span>
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl">
              Trusted by clients from 100+ countries. Read what they say about their experience with MK Japan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-card border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { val: "100+", label: "Countries" },
              { val: "10k+", label: "Cars Exported" },
              { val: "98%", label: "Satisfaction Rate" },
              { val: "15+", label: "Years Trust" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-black text-secondary mb-1">{s.val}</div>
                <div className="text-white/50 text-xs uppercase tracking-widest">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 2) * 0.15 }} className="group bg-card border border-white/5 p-8 rounded-sm hover:border-secondary/30 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-secondary to-primary group-hover:h-full transition-all duration-500" />
                <Quote className="w-8 h-8 text-secondary/30 mb-4" />
                <div className="flex mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-white/70 font-light leading-relaxed mb-8 italic">"{t.text}"</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/20 border border-secondary/30 rounded-full flex items-center justify-center text-lg">{t.flag}</div>
                    <div>
                      <p className="text-white font-bold text-sm">{t.name}</p>
                      <p className="text-secondary text-xs font-medium uppercase tracking-wider">{t.country}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white/30 text-xs">{t.years} client</p>
                    <p className="text-secondary text-xs font-bold">{t.cars} cars</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Join Our Global Client Family</h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Start your journey with MK Japan today and experience the difference that 15+ years of expertise makes.</p>
            <Link href="/contact" className="inline-block bg-secondary hover:bg-white text-white hover:text-background px-10 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300">
              Get Started
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
