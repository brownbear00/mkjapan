import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Clock, Award, Users, Zap, Globe } from "lucide-react";
import { Link } from "wouter";

const features = [
  { icon: Globe, title: "100+ Countries", description: "A globally recognized name in automotive exports with a presence spanning decades and continents.", color: "bg-blue-50 text-blue-600 border-blue-100" },
  { icon: Users, title: "Expert Team", description: "Seasoned professionals with deep expertise in Japanese automotive markets and international trade.", color: "bg-indigo-50 text-indigo-600 border-indigo-100" },
  { icon: Shield, title: "End-to-End Service", description: "From selecting your vehicle at auction to delivery at your port, we handle everything.", color: "bg-violet-50 text-violet-600 border-violet-100" },
  { icon: Award, title: "Best Prices", description: "Direct auction access cuts out the middleman, giving you the best price on every vehicle.", color: "bg-sky-50 text-sky-600 border-sky-100" },
  { icon: Zap, title: "Fast Processing", description: "Streamlined workflows ensure your order is processed and shipped in the shortest timeframe.", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
  { icon: Clock, title: "15+ Years Experience", description: "Over a decade and a half of excellence in automobile trading and export.", color: "bg-teal-50 text-teal-600 border-teal-100" },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute -left-40 top-1/2 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-primary/40" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Why MK Japan</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
              Why Choose <span className="gradient-text">Us?</span>
            </h2>
            <p className="text-gray-500 font-light leading-relaxed mb-10 text-lg">
              When you partner with MK Japan, you gain world-class supply chain access, direct Japan auction pricing, and a team that treats every shipment as their own.
            </p>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-900/20">
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="group bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-blue-100/40 transition-all duration-300"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h4 className="text-gray-900 font-bold text-sm mb-2 group-hover:text-primary transition-colors">{feature.title}</h4>
                <p className="text-gray-400 text-xs font-light leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
