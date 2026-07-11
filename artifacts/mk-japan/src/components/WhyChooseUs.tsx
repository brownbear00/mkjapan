import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Clock, Award, Users, Zap, Globe } from "lucide-react";

const features = [
  {
    icon: Globe,
    title: "Trusted by 100+ Countries",
    description: "A globally recognized name in automotive exports with a track record spanning decades and continents.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Seasoned professionals with deep expertise in Japanese automotive markets, logistics, and international trade.",
  },
  {
    icon: Shield,
    title: "End-to-End Service",
    description: "From selecting your vehicle at auction to delivery at your port, we handle everything with precision.",
  },
  {
    icon: Award,
    title: "Competitive Pricing",
    description: "Direct auction access means we cut out the middleman, giving you the best price on every vehicle.",
  },
  {
    icon: Zap,
    title: "Fast Processing",
    description: "Streamlined workflows ensure your order is processed and shipped within the shortest possible timeframe.",
  },
  {
    icon: Clock,
    title: "15+ Years Experience",
    description: "Over a decade and a half of excellence in automobile trading and export, building lasting partnerships.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-secondary" />
              <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">Why MK Japan</h3>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
              Why Choose{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">
                Us?
              </span>
            </h2>
            <p className="text-lg text-white/60 font-light leading-relaxed mb-10">
              When you partner with MK Japan, you gain access to a world-class supply chain, direct Japan auction access, and a team that treats every shipment as if it were their own vehicle.
            </p>
            <a
              href="#contact"
              className="inline-block bg-secondary hover:bg-white text-white hover:text-background px-8 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300"
            >
              Get In Touch
            </a>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-card border border-white/5 p-6 rounded-sm hover:border-secondary/30 transition-all duration-300"
              >
                <div className="w-10 h-10 bg-secondary/10 rounded-sm flex items-center justify-center mb-4 group-hover:bg-secondary/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-secondary" />
                </div>
                <h4 className="text-white font-bold text-sm mb-2 group-hover:text-secondary transition-colors">{feature.title}</h4>
                <p className="text-white/50 text-xs font-light leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
