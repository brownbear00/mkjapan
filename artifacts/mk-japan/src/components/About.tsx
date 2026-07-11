import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import aboutImg from "@assets/generated_images/professional_car_export_team_707e.png";

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -right-40 top-20 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-40 bottom-20 w-80 h-80 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <SectionLabel text="About Us" />
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
              We Worked To Provide<br />
              <span className="gradient-text">The Best</span>
            </h2>
            <p className="text-gray-600 font-light leading-relaxed mb-8 text-lg">
              MK Japan has achieved the milestone of dealing in 100+ countries, producing high-quality automobile exports. From Karachi to the rest of the world, every vehicle meets our rigorous standards.
            </p>

            <div className="bg-white border border-blue-100 rounded-2xl p-8 shadow-sm">
              <h4 className="text-gray-900 font-bold mb-6 flex items-center gap-2">
                <span className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary text-sm">🌍</span>
                Top Sales Destinations
              </h4>
              <div className="space-y-5">
                {[
                  { country: "Pakistan", pct: 95 },
                  { country: "UAE", pct: 80 },
                  { country: "Kenya", pct: 65 },
                  { country: "UK", pct: 50 },
                ].map((item, i) => (
                  <div key={item.country}>
                    <div className="flex justify-between text-sm font-semibold text-gray-800 mb-2">
                      <span>{i + 1}. {item.country}</span>
                      <span className="text-primary font-bold">{item.pct}%</span>
                    </div>
                    <div className="h-2 w-full bg-blue-50 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.pct}%` } : { width: 0 }}
                        transition={{ duration: 1.2, delay: 0.4 + i * 0.12, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-xl" />
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-2xl border border-blue-100 shadow-2xl shadow-blue-200/40 group">
              <img
                src={aboutImg}
                alt="MK Japan Team"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md border border-white/60 p-5 rounded-xl shadow-lg">
                <p className="text-gray-800 font-semibold text-sm leading-snug">"Excellence is not an act, but a habit in our daily exports."</p>
                <p className="text-primary text-xs font-bold uppercase tracking-wider mt-2">— CEO, MK Japan</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
