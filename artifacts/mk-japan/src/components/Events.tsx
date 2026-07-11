import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

const events = [
  {
    title: "Japan Auto Auction 2024",
    date: "March 2024",
    location: "Tokyo, Japan",
    description: "MK Japan participated in Japan's largest automobile auction, securing premium vehicles for clients across Africa and the Middle East.",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
  },
  {
    title: "Karachi Auto Expo",
    date: "June 2024",
    location: "Karachi, Pakistan",
    description: "Showcased our latest imported fleet at Pakistan's premier automotive exhibition, drawing thousands of buyers and industry professionals.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
  },
  {
    title: "Global Export Milestone",
    date: "September 2024",
    location: "Worldwide",
    description: "Celebrated 10,000 vehicles exported globally — a testament to our commitment to quality, trust, and worldwide automotive excellence.",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
  },
  {
    title: "Port Departure Ceremony",
    date: "November 2024",
    location: "Yokohama Port, Japan",
    description: "Marked the departure of our largest single shipment — 120 vehicles bound for East Africa — with our logistics and export team.",
    image: "https://images.unsplash.com/photo-1534093607318-f025413f49cb?w=800&q=80",
  },
];

export default function Events() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="events" className="py-24 md:py-32 bg-card relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-secondary" />
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">Latest Events</h3>
            <div className="h-px w-12 bg-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Events &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="group relative overflow-hidden rounded-sm border border-white/5 hover:border-secondary/30 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold uppercase tracking-widest text-secondary bg-background/80 backdrop-blur-sm border border-secondary/30 px-3 py-1 rounded-sm">
                    {event.date}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="text-white/40 text-xs uppercase tracking-widest mb-2">{event.location}</div>
                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-secondary transition-colors duration-300">
                  {event.title}
                </h3>
                <p className="text-white/60 text-sm font-light leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
