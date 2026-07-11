import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Stats from "@/components/Stats";
import aboutImg from "@assets/generated_images/professional_car_export_team_707e.png";
import { Link } from "wouter";

const milestones = [
  { year: "2008", title: "Company Founded", desc: "MK Japan was established in Karachi, Pakistan with a vision to connect Japan's premium automotive market with buyers worldwide." },
  { year: "2012", title: "50 Countries Reached", desc: "Expanded our global network to over 50 countries, building trusted partnerships across Africa, the Middle East, and South Asia." },
  { year: "2018", title: "10,000 Cars Exported", desc: "Reached the landmark of exporting 10,000 vehicles — a testament to our operational excellence and client trust." },
  { year: "2023", title: "100+ Countries", desc: "Achieved an active presence in over 100 countries, becoming one of Pakistan's top car exporters." },
];

const team = [
  { name: "Muhammad Kamran", role: "CEO & Founder", country: "Pakistan", color: "from-blue-500 to-blue-700" },
  { name: "Hiroshi Tanaka", role: "Japan Operations", country: "Japan", color: "from-indigo-500 to-indigo-700" },
  { name: "Ali Hassan", role: "Export Manager", country: "Pakistan", color: "from-violet-500 to-violet-700" },
  { name: "Sarah Ahmed", role: "Client Relations", country: "UAE", color: "from-sky-500 to-sky-700" },
];

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function AboutPage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 -top-20 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="Who We Are" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-tight">
              About <span className="gradient-text">MK Japan</span>
            </h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl leading-relaxed">
              One of the leading automobile trading companies with headquarters in Karachi, Pakistan. We have been connecting the world to Japan's finest vehicles for over 15 years.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white" ref={ref}>
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <SectionLabel text="Our Story" />
              <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6">
                We Worked To Provide The <span className="gradient-text">Best</span>
              </h2>
              <p className="text-gray-500 font-light leading-relaxed mb-6 text-lg">
                MK Japan has achieved the milestone of dealing in 100+ countries, producing high-quality automobile exports. From Karachi to the rest of the world, every vehicle meets our rigorous standards.
              </p>
              <p className="text-gray-500 font-light leading-relaxed mb-8">
                Our direct access to Japanese auction houses means our clients get the best prices on premium vehicles. We handle everything — from bidding and inspection to shipping and delivery at your port.
              </p>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-8">
                <h4 className="text-gray-900 font-bold mb-6">Top Sales Destinations</h4>
                <div className="space-y-5">
                  {[{ country: "Pakistan", pct: 95 }, { country: "UAE", pct: 80 }, { country: "Kenya", pct: 65 }, { country: "UK", pct: 50 }, { country: "Ghana", pct: 40 }].map((item, i) => (
                    <div key={item.country}>
                      <div className="flex justify-between text-sm font-semibold text-gray-800 mb-2">
                        <span>{i + 1}. {item.country}</span>
                        <span className="text-primary font-bold">{item.pct}%</span>
                      </div>
                      <div className="h-2 w-full bg-white rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={inView ? { width: `${item.pct}%` } : {}} transition={{ duration: 1.2, delay: 0.4 + i * 0.12 }} className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.15 }}>
              <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl border border-blue-100 shadow-2xl shadow-blue-200/30 group">
                <img src={aboutImg} alt="MK Japan Team" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md border border-white/60 p-5 rounded-xl shadow-lg">
                  <p className="text-gray-800 font-semibold text-sm">"Excellence is not an act, but a habit in our daily exports."</p>
                  <p className="text-primary text-xs font-bold uppercase tracking-wider mt-2">— CEO, MK Japan</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Stats />

      {/* Timeline */}
      <section className="py-24 bg-gradient-to-b from-background to-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel text="Our Journey" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">Milestones</h2>
          </motion.div>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/20 via-primary/40 to-primary/20" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div key={m.year} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }} className="flex gap-8 relative pl-20">
                  <div className="absolute left-0 w-16 text-primary font-black text-sm pt-1.5">{m.year}</div>
                  <div className="absolute left-[26px] top-2 w-5 h-5 rounded-full bg-white border-2 border-primary shadow-md shadow-blue-200" />
                  <div className="bg-white border border-gray-100 p-6 rounded-2xl flex-1 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-gray-900 font-bold text-lg mb-2">{m.title}</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <SectionLabel text="The People" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900">Our Leadership</h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} whileHover={{ y: -8 }} className="group bg-white border border-gray-100 p-8 rounded-2xl text-center shadow-sm hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300">
                <div className={`w-16 h-16 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center mx-auto mb-5 text-2xl font-black text-white shadow-lg group-hover:scale-110 transition-transform`}>
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-gray-900 font-bold mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
                <p className="text-primary text-xs font-bold uppercase tracking-wider mb-2">{member.role}</p>
                <p className="text-gray-400 text-xs">{member.country}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-secondary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.1)_0%,_transparent_70%)]" />
        <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl font-black mb-6">Ready to Start Your Import Journey?</h2>
            <p className="text-white/75 mb-8 max-w-lg mx-auto">Contact our team today and let us help you find the perfect vehicle from Japan's finest auction houses.</p>
            <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
              <Link href="/contact" className="inline-block bg-white text-primary hover:bg-gray-100 px-10 py-4 rounded-xl text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-xl">
                Get In Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
