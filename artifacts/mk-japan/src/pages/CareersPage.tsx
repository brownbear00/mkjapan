import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Clock, Briefcase, Check } from "lucide-react";
import { Link } from "wouter";

const positions = [
  {
    title: "Sales Executive",
    type: "Full-time",
    location: "Karachi, Pakistan",
    department: "Sales",
    description: "Drive global vehicle sales and build lasting client relationships across international markets. You will work directly with buyers from Africa, the Middle East, and South Asia.",
    requirements: [
      "3+ years sales experience",
      "Excellent communication skills",
      "Knowledge of automotive industry preferred",
      "Ability to manage international client relationships",
      "Proficiency in English and Urdu",
    ],
  },
  {
    title: "Logistics Coordinator",
    type: "Full-time",
    location: "Karachi, Pakistan",
    department: "Operations",
    description: "Oversee end-to-end shipping logistics, customs documentation, and port coordination. You will manage shipments from Japan to destinations across the globe.",
    requirements: [
      "Degree in logistics or supply chain",
      "2+ years logistics experience",
      "Knowledge of shipping documentation",
      "Experience with customs procedures",
      "Strong organizational skills",
    ],
  },
  {
    title: "Car Inspector",
    type: "Full-time",
    location: "Japan (Remote Inspections)",
    department: "Quality Control",
    description: "Conduct thorough pre-shipment vehicle inspections at Japan auction houses and dealerships. Prepare detailed inspection reports and liaise with the Karachi headquarters.",
    requirements: [
      "Mechanical engineering background preferred",
      "Knowledge of Japanese automotive standards",
      "Experience with vehicle inspection",
      "Basic Japanese language skills",
      "Ability to travel within Japan",
    ],
  },
  {
    title: "Digital Marketing Specialist",
    type: "Full-time",
    location: "Karachi, Pakistan",
    department: "Marketing",
    description: "Lead MK Japan's digital marketing strategy including social media, SEO, email campaigns, and online advertising to reach buyers in 100+ countries.",
    requirements: [
      "3+ years digital marketing experience",
      "Proficiency in social media platforms",
      "SEO and SEM knowledge",
      "Content creation skills",
      "Analytical mindset",
    ],
  },
  {
    title: "Finance & Accounts Officer",
    type: "Full-time",
    location: "Karachi, Pakistan",
    department: "Finance",
    description: "Manage international payments, trade finance, and accounts for our global export operations. Work with banks, clients, and shipping companies on financial settlements.",
    requirements: [
      "Accounting/Finance degree",
      "Experience in trade finance",
      "Knowledge of international payments",
      "Proficiency in accounting software",
      "Attention to detail",
    ],
  },
];

const benefits = [
  "Competitive salary package",
  "Annual performance bonuses",
  "Health insurance coverage",
  "Career growth opportunities",
  "International exposure",
  "Team events & retreats",
];

export default function CareersPage() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Join Our Team</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Careers</span>{" "}
              at MK Japan
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl">
              Be part of a global automotive trading company shaping the future of vehicle exports. We are always looking for passionate, driven professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-card border-y border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <h2 className="text-2xl font-black text-white text-center mb-10">Why Work With Us</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {benefits.map((b, i) => (
              <motion.div key={b} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.07 }} className="flex items-center gap-2 bg-background border border-white/5 px-4 py-3 rounded-sm">
                <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                <span className="text-white/70 text-xs font-medium">{b}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Positions */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Open Roles</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Current Openings</h2>
          </motion.div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {positions.map((pos, i) => (
              <motion.div key={pos.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card border border-white/5 rounded-sm overflow-hidden hover:border-secondary/30 transition-all duration-300">
                <button
                  onClick={() => setExpanded(expanded === pos.title ? null : pos.title)}
                  className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 text-left"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-white font-bold text-lg">{pos.title}</h3>
                    <span className="text-xs font-bold uppercase tracking-wider text-secondary bg-secondary/10 border border-secondary/20 px-2 py-0.5 rounded-sm">{pos.type}</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-white/40 bg-white/5 border border-white/10 px-2 py-0.5 rounded-sm">{pos.department}</span>
                  </div>
                  <div className="flex items-center gap-4 text-white/40 text-xs flex-shrink-0">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{pos.location}</span>
                    <ArrowRight className={`w-4 h-4 text-secondary transition-transform duration-300 ${expanded === pos.title ? "rotate-90" : ""}`} />
                  </div>
                </button>

                {expanded === pos.title && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="border-t border-white/5 px-6 pb-6">
                    <p className="text-white/60 font-light leading-relaxed my-4">{pos.description}</p>
                    <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Requirements</h4>
                    <ul className="space-y-2 mb-6">
                      {pos.requirements.map((r) => (
                        <li key={r} className="flex items-center gap-2 text-white/50 text-sm">
                          <Check className="w-4 h-4 text-secondary flex-shrink-0" />
                          {r}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact" className="inline-flex items-center gap-2 bg-secondary hover:bg-white text-white hover:text-background px-6 py-3 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300">
                      Apply for This Role <ArrowRight className="w-4 h-4" />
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
