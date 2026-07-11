import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "wouter";

const positions = [
  { title: "Sales Executive", type: "Full-time", location: "Karachi, Pakistan", description: "Drive global vehicle sales and build lasting client relationships across international markets.", color: "bg-blue-50 text-blue-700 border-blue-200" },
  { title: "Logistics Coordinator", type: "Full-time", location: "Karachi, Pakistan", description: "Oversee end-to-end shipping logistics, customs documentation, and port coordination.", color: "bg-indigo-50 text-indigo-700 border-indigo-200" },
  { title: "Car Inspector", type: "Full-time", location: "Japan", description: "Conduct thorough pre-shipment vehicle inspections at Japan auction houses.", color: "bg-violet-50 text-violet-700 border-violet-200" },
];

export default function Careers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="careers" className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary/40" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Careers</span>
            <div className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">
            Join Our <span className="gradient-text">Team</span>
          </h2>
          <p className="text-gray-500 font-light max-w-lg mx-auto">Be part of a global automotive trading company. We are always looking for passionate professionals.</p>
        </motion.div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {positions.map((pos, i) => (
            <motion.div
              key={pos.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ x: 6 }}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-blue-100/40 hover:border-blue-200 transition-all duration-300"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <h3 className="text-gray-900 font-bold text-lg group-hover:text-primary transition-colors">{pos.title}</h3>
                  <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${pos.color}`}>{pos.type}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-2">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> {pos.location}
                </div>
                <p className="text-gray-500 text-sm font-light">{pos.description}</p>
              </div>
              <Link
                href="/contact"
                className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider whitespace-nowrap group-hover:gap-3 transition-all duration-300"
              >
                Apply Now <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link href="/careers" className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all duration-200">
            View All Openings <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
