import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Check } from "lucide-react";
import { Link } from "wouter";

const positions = [
  { title: "Sales Executive", type: "Full-time", location: "Karachi, Pakistan", department: "Sales", color: "bg-blue-50 text-blue-700 border-blue-200", description: "Drive global vehicle sales and build lasting client relationships across international markets.", requirements: ["3+ years sales experience", "Excellent communication skills", "Knowledge of automotive industry", "International client management", "Proficiency in English and Urdu"] },
  { title: "Logistics Coordinator", type: "Full-time", location: "Karachi, Pakistan", department: "Operations", color: "bg-indigo-50 text-indigo-700 border-indigo-200", description: "Oversee end-to-end shipping logistics, customs documentation, and port coordination.", requirements: ["Degree in logistics or supply chain", "2+ years logistics experience", "Shipping documentation knowledge", "Customs procedures experience", "Strong organizational skills"] },
  { title: "Car Inspector", type: "Full-time", location: "Japan", department: "Quality", color: "bg-violet-50 text-violet-700 border-violet-200", description: "Conduct thorough pre-shipment vehicle inspections at Japan auction houses.", requirements: ["Mechanical engineering background", "Japanese automotive standards", "Vehicle inspection experience", "Basic Japanese language skills", "Ability to travel within Japan"] },
  { title: "Digital Marketing Specialist", type: "Full-time", location: "Karachi, Pakistan", department: "Marketing", color: "bg-sky-50 text-sky-700 border-sky-200", description: "Lead MK Japan's digital marketing strategy across social media, SEO, and online advertising.", requirements: ["3+ years digital marketing", "Social media proficiency", "SEO and SEM knowledge", "Content creation skills", "Analytical mindset"] },
  { title: "Finance & Accounts Officer", type: "Full-time", location: "Karachi, Pakistan", department: "Finance", color: "bg-cyan-50 text-cyan-700 border-cyan-200", description: "Manage international payments, trade finance, and accounts for global export operations.", requirements: ["Accounting/Finance degree", "Trade finance experience", "International payments knowledge", "Accounting software proficiency", "Detail-oriented"] },
];

const benefits = ["Competitive salary", "Performance bonuses", "Health insurance", "Career growth", "International exposure", "Team events"];

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function CareersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 -top-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="Join Our Team" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6"><span className="gradient-text">Careers</span> at MK Japan</h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl">Be part of a global automotive trading company shaping the future of vehicle exports worldwide.</p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-14 bg-white border-y border-gray-100">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-xl font-black text-gray-900 text-center mb-8">Why Work With Us</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {benefits.map((b, i) => (
              <motion.div key={b} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.3, delay: i * 0.07 }} className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full text-sm font-medium text-gray-700">
                <Check className="w-4 h-4 text-primary" />{b}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-24 bg-gradient-to-b from-background to-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel text="Open Roles" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">Current Openings</h2>
          </motion.div>
          <div className="space-y-4 max-w-4xl mx-auto">
            {positions.map((pos, i) => (
              <motion.div key={pos.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300">
                <button onClick={() => setExpanded(expanded === pos.title ? null : pos.title)} className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 text-left">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-gray-900 font-bold text-lg">{pos.title}</h3>
                    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${pos.color}`}>{pos.type}</span>
                    <span className="text-xs font-medium text-gray-400 bg-gray-50 border border-gray-200 px-2.5 py-0.5 rounded-full">{pos.department}</span>
                  </div>
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <span className="flex items-center gap-1 text-gray-400 text-xs"><MapPin className="w-3.5 h-3.5 text-primary" />{pos.location}</span>
                    <motion.div animate={{ rotate: expanded === pos.title ? 90 : 0 }} className="text-primary">
                      <ArrowRight className="w-4 h-4" />
                    </motion.div>
                  </div>
                </button>
                {expanded === pos.title && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="border-t border-gray-100 px-6 pb-6">
                    <p className="text-gray-500 font-light leading-relaxed my-4">{pos.description}</p>
                    <h4 className="text-gray-900 font-bold text-sm uppercase tracking-wider mb-3">Requirements</h4>
                    <ul className="space-y-2 mb-6">
                      {pos.requirements.map((r) => (
                        <li key={r} className="flex items-center gap-2 text-gray-500 text-sm">
                          <Check className="w-4 h-4 text-primary flex-shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="inline-flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-3 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-900/20">
                      Apply Now <ArrowRight className="w-4 h-4" />
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
