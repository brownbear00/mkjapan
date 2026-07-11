import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";

const positions = [
  {
    title: "Sales Executive",
    type: "Full-time",
    location: "Karachi, Pakistan",
    description: "Drive global vehicle sales and build lasting client relationships across international markets.",
  },
  {
    title: "Logistics Coordinator",
    type: "Full-time",
    location: "Karachi, Pakistan",
    description: "Oversee end-to-end shipping logistics, customs documentation, and port coordination.",
  },
  {
    title: "Car Inspector",
    type: "Full-time",
    location: "Japan (Remote Inspections)",
    description: "Conduct thorough pre-shipment vehicle inspections at Japan auction houses and dealerships.",
  },
];

export default function Careers() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="careers" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-secondary/5 blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-secondary" />
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">Careers</h3>
            <div className="h-px w-12 bg-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Join Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Team</span>
          </h2>
          <p className="text-lg text-white/60 font-light max-w-xl mx-auto">
            Be part of a global automotive trading company that is shaping the future of vehicle exports. We are always looking for passionate professionals.
          </p>
        </motion.div>

        <div className="space-y-4 max-w-3xl mx-auto">
          {positions.map((pos, index) => (
            <motion.div
              key={pos.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-card border border-white/5 p-6 rounded-sm hover:border-secondary/40 transition-all duration-300 cursor-pointer"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h3 className="text-white font-bold text-lg group-hover:text-secondary transition-colors">{pos.title}</h3>
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-sm">
                    {pos.type}
                  </span>
                </div>
                <p className="text-white/40 text-xs uppercase tracking-wider mb-2">{pos.location}</p>
                <p className="text-white/60 text-sm font-light">{pos.description}</p>
              </div>
              <a
                href="#contact"
                className="flex items-center gap-2 text-secondary text-sm font-bold uppercase tracking-wider whitespace-nowrap group-hover:gap-3 transition-all duration-300"
              >
                Apply Now
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
