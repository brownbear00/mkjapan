import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 100, suffix: "+", label: "Countries Served", icon: "🌍" },
  { value: 15, suffix: "+", label: "Years of Excellence", icon: "🏆" },
  { value: 10, suffix: "k+", label: "Cars Exported", icon: "🚗" },
  { value: 98, suffix: "%", label: "Client Satisfaction", icon: "⭐" },
];

function Counter({ to, duration = 2 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = Math.round(duration * 60);
    const timer = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      setCount(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (frame >= totalFrames) clearInterval(timer);
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-white relative overflow-hidden" ref={ref}>
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-gray-950 to-transparent pointer-events-none" />

      {/* Decorative bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#EFF6FF_0%,_transparent_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, type: "spring", stiffness: 100 }}
              whileHover={{ y: -6, scale: 1.04 }}
              className="group relative bg-gradient-to-br from-white to-blue-50 border border-blue-100 rounded-2xl p-8 text-center shadow-sm hover:shadow-xl hover:shadow-blue-100/60 transition-all duration-300"
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-4xl md:text-5xl font-black text-primary mb-1 tracking-tight">
                <Counter to={stat.value} />
                <span>{stat.suffix}</span>
              </div>
              <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">{stat.label}</div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-primary to-secondary rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
