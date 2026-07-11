import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Ship, FileText, Search, Wrench, Globe, Phone } from "lucide-react";

const services = [
  { icon: Globe, title: "Car Export", description: "We export premium Japanese vehicles to 100+ countries worldwide with full documentation and safe delivery.", color: "from-blue-500 to-blue-600" },
  { icon: Phone, title: "Import Consultation", description: "Expert guidance through the entire import process, from vehicle selection to customs clearance.", color: "from-indigo-500 to-indigo-600" },
  { icon: Search, title: "Auction House Access", description: "Direct access to Japan's top car auction houses with real-time bidding support.", color: "from-violet-500 to-violet-600" },
  { icon: Wrench, title: "Vehicle Inspection", description: "Thorough pre-shipment inspections ensuring every vehicle meets international quality standards.", color: "from-sky-500 to-sky-600" },
  { icon: Ship, title: "Shipping & Logistics", description: "End-to-end shipping solutions including RoRo and container shipping to all major ports.", color: "from-cyan-500 to-cyan-600" },
  { icon: FileText, title: "Documentation", description: "Complete handling of all export/import documentation, customs papers, and compliance requirements.", color: "from-teal-500 to-teal-600" },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 md:py-32 bg-gradient-to-b from-white to-blue-50/50 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary/40" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">What We Offer</span>
            <div className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl mx-auto font-light">Complete automotive export solutions from Japan to the world, handled with precision.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-bl-full opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed text-sm">{service.description}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-500 rounded-b-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
