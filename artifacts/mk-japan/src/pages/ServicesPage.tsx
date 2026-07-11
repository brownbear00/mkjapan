import React from "react";
import { motion } from "framer-motion";
import { Ship, FileText, Search, Wrench, Globe, Phone, CheckCircle, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const services = [
  {
    icon: Globe,
    title: "Car Export",
    description: "We export premium Japanese vehicles to 100+ countries worldwide with full documentation and safe delivery guaranteed.",
    features: ["Direct auction access", "Pre-export inspection", "Full documentation", "Port-to-port tracking"],
  },
  {
    icon: Phone,
    title: "Import Consultation",
    description: "Expert guidance through the entire import process, from vehicle selection to customs clearance at your destination port.",
    features: ["Market analysis", "Budget planning", "Customs guidance", "Regulatory compliance"],
  },
  {
    icon: Search,
    title: "Auction House Access",
    description: "Direct access to Japan's top car auction houses with real-time bidding support and live market insights.",
    features: ["Real-time bidding", "Auction grading reports", "Vehicle history checks", "Competitive pricing"],
  },
  {
    icon: Wrench,
    title: "Vehicle Inspection",
    description: "Thorough pre-shipment inspections ensuring every vehicle meets international quality standards before departure.",
    features: ["Mechanical check", "Body condition report", "Mileage verification", "Photo documentation"],
  },
  {
    icon: Ship,
    title: "Shipping & Logistics",
    description: "End-to-end shipping solutions including RoRo and container shipping to all major ports globally.",
    features: ["RoRo shipping", "Container options", "Marine insurance", "Real-time tracking"],
  },
  {
    icon: FileText,
    title: "Paperwork & Documentation",
    description: "Complete handling of all export/import documentation, customs papers, and compliance requirements.",
    features: ["Export certificates", "Bill of lading", "Customs clearance", "C&F documentation"],
  },
];

const process = [
  { step: "01", title: "Select Your Vehicle", desc: "Browse auction listings or tell us your requirements and budget." },
  { step: "02", title: "Bidding & Purchase", desc: "We bid at Japan auctions on your behalf at the best market price." },
  { step: "03", title: "Inspection", desc: "Thorough pre-shipment inspection with a detailed report sent to you." },
  { step: "04", title: "Documentation", desc: "All export papers, certificates, and customs forms prepared by our team." },
  { step: "05", title: "Shipping", desc: "Vehicle loaded on vessel and shipped to your nearest port." },
  { step: "06", title: "Delivery", desc: "Confirm arrival and complete import formalities at your end." },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">What We Do</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Services</span>
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl leading-relaxed">
              From auction bidding to doorstep delivery, MK Japan provides a complete end-to-end vehicle export and import solution tailored to your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div key={service.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="group bg-background border border-white/5 p-8 rounded-sm hover:border-secondary/40 transition-all duration-300 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-secondary/10 border border-secondary/20 rounded-sm flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                    <service.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-secondary transition-colors">{service.title}</h3>
                  <p className="text-white/60 font-light leading-relaxed text-sm mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-white/50 text-xs">
                        <CheckCircle className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-gradient-to-r from-secondary to-primary group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">How It Works</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Our Process</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p, i) => (
              <motion.div key={p.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card border border-white/5 p-8 rounded-sm relative group hover:border-secondary/30 transition-all duration-300">
                <div className="text-6xl font-black text-white/5 absolute top-4 right-6 leading-none select-none">{p.step}</div>
                <div className="text-secondary font-black text-sm uppercase tracking-widest mb-4">{p.step}</div>
                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-secondary transition-colors">{p.title}</h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Ready to Import Your Dream Car?</h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Our team is standing by to help you navigate every step of the car import journey.</p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-secondary hover:bg-white text-white hover:text-background px-10 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300">
              Book a Consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
