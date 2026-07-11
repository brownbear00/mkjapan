import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Stats from "@/components/Stats";
import aboutImg from "@assets/generated_images/professional_car_export_team_707e.png";
import { Link } from "wouter";

const milestones = [
  { year: "2008", title: "Company Founded", desc: "MK Japan was established in Karachi, Pakistan with a vision to connect Japan's premium automotive market with buyers worldwide." },
  { year: "2012", title: "50 Countries Reached", desc: "Expanded our global network to over 50 countries, building trusted partnerships across Africa, the Middle East, and South Asia." },
  { year: "2018", title: "10,000 Cars Exported", desc: "Reached the landmark of exporting 10,000 vehicles — a testament to our operational excellence and client trust." },
  { year: "2023", title: "100+ Countries", desc: "Achieved the milestone of an active presence in over 100 countries, becoming one of Pakistan's top car exporters." },
];

const team = [
  { name: "Muhammad Kamran", role: "CEO & Founder", country: "Pakistan" },
  { name: "Hiroshi Tanaka", role: "Japan Operations Head", country: "Japan" },
  { name: "Ali Hassan", role: "Export Manager", country: "Pakistan" },
  { name: "Sarah Ahmed", role: "Client Relations", country: "UAE" },
];

export default function AboutPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Who We Are</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              About <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">MK Japan</span>
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl leading-relaxed">
              One of the leading automobile trading companies with headquarters in Karachi, Pakistan. We have been connecting the world to Japan's finest vehicles for over 15 years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-card" ref={ref}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                We Worked To Provide The{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Best</span>
              </h2>
              <p className="text-white/60 font-light leading-relaxed mb-6 text-lg">
                MK Japan has achieved the milestone of dealing in 100+ countries and producing high-quality automobile exports. From Karachi to the rest of the world, we ensure every vehicle meets our rigorous standards.
              </p>
              <p className="text-white/60 font-light leading-relaxed mb-8">
                Our direct access to Japanese auction houses means our clients get the best prices on premium vehicles. We handle everything — from bidding and inspection to shipping, documentation, and delivery at your destination port.
              </p>
              <div className="bg-background border border-white/5 p-8 rounded-sm">
                <h4 className="text-white font-bold mb-6">Top Sales Destinations</h4>
                <div className="space-y-5">
                  {[
                    { country: "Pakistan", pct: 95 },
                    { country: "UAE", pct: 80 },
                    { country: "Kenya", pct: 65 },
                    { country: "UK", pct: 50 },
                    { country: "Ghana", pct: 40 },
                  ].map((item, i) => (
                    <div key={item.country}>
                      <div className="flex justify-between text-sm font-bold text-white mb-2 uppercase tracking-wider">
                        <span>{i + 1}. {item.country}</span>
                        <span className="text-secondary">{item.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={inView ? { width: `${item.pct}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10 group">
                <img src={aboutImg} alt="MK Japan Team" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 bg-background/80 backdrop-blur-md border border-white/10 p-6 rounded-sm">
                  <p className="text-white font-medium">"Excellence is not an act, but a habit in our daily exports."</p>
                  <p className="text-secondary text-sm font-bold uppercase tracking-wider mt-3">— CEO, MK Japan</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <Stats />

      {/* Timeline */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Our Journey</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Milestones</h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
            <div className="space-y-12">
              {milestones.map((m, i) => (
                <motion.div key={m.year} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="flex gap-8 relative pl-20">
                  <div className="absolute left-0 w-16 text-secondary font-black text-sm uppercase tracking-widest pt-1">{m.year}</div>
                  <div className="absolute left-[30px] top-2 w-4 h-4 rounded-full bg-secondary border-4 border-background" />
                  <div className="bg-card border border-white/5 p-6 rounded-sm flex-1">
                    <h3 className="text-white font-bold text-lg mb-2">{m.title}</h3>
                    <p className="text-white/60 text-sm font-light leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">The People</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">Our Leadership Team</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="group bg-background border border-white/5 p-8 rounded-sm text-center hover:border-secondary/30 transition-all duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-5 text-2xl font-black text-white">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-white font-bold mb-1 group-hover:text-secondary transition-colors">{member.name}</h3>
                <p className="text-secondary text-xs font-bold uppercase tracking-wider mb-2">{member.role}</p>
                <p className="text-white/40 text-xs">{member.country}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-6">Ready to Start Your Import Journey?</h2>
            <p className="text-white/60 mb-8 max-w-lg mx-auto">Contact our team today and let us help you find the perfect vehicle from Japan's finest auction houses.</p>
            <Link href="/contact" className="inline-block bg-secondary hover:bg-white text-white hover:text-background px-10 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300">
              Get In Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
