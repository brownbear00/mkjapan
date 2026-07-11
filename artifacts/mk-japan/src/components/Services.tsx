import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Ship, FileText, Search, Wrench, Globe, Phone } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Car Export",
    description: "We export premium Japanese vehicles to 100+ countries worldwide with full documentation and safe delivery.",
  },
  {
    icon: Phone,
    title: "Import Consultation",
    description: "Expert guidance through the entire import process, from selection to customs clearance at your destination.",
  },
  {
    icon: Search,
    title: "Auction House Access",
    description: "Direct access to Japan's top car auction houses with real-time bidding support and market insights.",
  },
  {
    icon: Wrench,
    title: "Vehicle Inspection",
    description: "Thorough pre-shipment inspections ensuring every vehicle meets international quality standards.",
  },
  {
    icon: Ship,
    title: "Shipping & Logistics",
    description: "End-to-end shipping solutions including RoRo and container shipping to all major ports globally.",
  },
  {
    icon: FileText,
    title: "Paperwork & Documentation",
    description: "Complete handling of all export/import documentation, customs papers, and compliance requirements.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-secondary" />
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">What We Offer</h3>
            <div className="h-px w-12 bg-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Services</span>
          </h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={cardVariants}
              className="group relative bg-background border border-white/5 p-8 rounded-sm hover:border-secondary/40 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-secondary/10 border border-secondary/20 rounded-sm flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-white/60 font-light leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-secondary to-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
