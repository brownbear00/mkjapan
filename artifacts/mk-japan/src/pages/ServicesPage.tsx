import React from "react";
import { motion } from "framer-motion";
import { Ship, FileText, Search, Wrench, Globe, Phone, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  { icon: Globe, title: "Car Export", color: "from-blue-500 to-blue-600", description: "We export premium Japanese vehicles to 100+ countries worldwide with full documentation and safe delivery.", features: ["Direct auction access", "Pre-export inspection", "Full documentation", "Port-to-port tracking"] },
  { icon: Phone, title: "Import Consultation", color: "from-indigo-500 to-indigo-600", description: "Expert guidance through the entire import process, from vehicle selection to customs clearance.", features: ["Market analysis", "Budget planning", "Customs guidance", "Regulatory compliance"] },
  { icon: Search, title: "Auction House Access", color: "from-violet-500 to-violet-600", description: "Direct access to Japan's top car auction houses with real-time bidding support.", features: ["Real-time bidding", "Auction grading", "Vehicle history", "Competitive pricing"] },
  { icon: Wrench, title: "Vehicle Inspection", color: "from-sky-500 to-sky-600", description: "Thorough pre-shipment inspections ensuring every vehicle meets international quality standards.", features: ["Mechanical check", "Body condition", "Mileage verification", "Photo documentation"] },
  { icon: Ship, title: "Shipping & Logistics", color: "from-cyan-500 to-cyan-600", description: "End-to-end shipping solutions including RoRo and container shipping to all major ports.", features: ["RoRo shipping", "Container options", "Marine insurance", "Real-time tracking"] },
  { icon: FileText, title: "Documentation", color: "from-teal-500 to-teal-600", description: "Complete handling of all export/import documentation, customs papers, and compliance requirements.", features: ["Export certificates", "Bill of lading", "Customs clearance", "C&F documentation"] },
];

const process = [
  { step: "01", title: "Select Vehicle", desc: "Browse listings or tell us your requirements and budget." },
  { step: "02", title: "Bidding & Purchase", desc: "We bid at Japan auctions on your behalf at the best price." },
  { step: "03", title: "Inspection", desc: "Thorough pre-shipment inspection with a detailed report." },
  { step: "04", title: "Documentation", desc: "All export papers and customs forms prepared for you." },
  { step: "05", title: "Shipping", desc: "Vehicle loaded on vessel and shipped to your port." },
  { step: "06", title: "Delivery", desc: "Confirm arrival and complete import formalities." },
];

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 -top-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="What We Do" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">Our <span className="gradient-text">Services</span></h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl">Complete automotive export solutions from Japan to the world, handled with precision and care.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.1 }} whileHover={{ y: -8 }} className="group bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-bl-full opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-gray-500 font-light text-sm mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-gray-400 text-xs">
                        <CheckCircle className="w-3.5 h-3.5 text-primary flex-shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-blue-50/40 to-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel text="How It Works" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">Our Process</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p, i) => (
              <motion.div key={p.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -6 }} className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-lg hover:shadow-blue-100/40 transition-all duration-300 relative group">
                <div className="text-7xl font-black text-gray-100 absolute top-3 right-5 leading-none select-none group-hover:text-blue-50 transition-colors">{p.step}</div>
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white text-xs font-black mb-4">{p.step}</div>
                <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-primary transition-colors">{p.title}</h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.08)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Ready to Import Your Dream Car?</h2>
            <p className="text-white/75 mb-8 max-w-lg mx-auto">Our team is standing by to help you navigate every step.</p>
            <motion.div whileHover={{ scale: 1.05, y: -2 }}>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all shadow-xl">
                Book a Consultation <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
