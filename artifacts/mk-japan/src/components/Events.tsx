import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { Link } from "wouter";

const events = [
  { title: "Japan Auto Auction 2024", date: "March 2024", location: "Tokyo, Japan", description: "MK Japan participated in Japan's largest automobile auction, securing premium vehicles for clients across Africa and the Middle East.", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80" },
  { title: "Karachi Auto Expo", date: "June 2024", location: "Karachi, Pakistan", description: "Showcased our latest imported fleet at Pakistan's premier automotive exhibition, drawing thousands of buyers.", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80" },
  { title: "Global Export Milestone", date: "September 2024", location: "Worldwide", description: "Celebrated 10,000 vehicles exported globally — a testament to our commitment to quality, trust, and excellence.", image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80" },
  { title: "Port Departure Ceremony", date: "November 2024", location: "Yokohama, Japan", description: "Marked the departure of our largest single shipment — 120 vehicles bound for East Africa.", image: "https://images.unsplash.com/photo-1534093607318-f025413f49cb?w=800&q=80" },
];

export default function Events() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="events" className="py-24 md:py-32 bg-gradient-to-b from-white to-blue-50/40 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary/40" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Latest News</span>
            <div className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Events & <span className="gradient-text">Gallery</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {events.map((event, i) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300"
            >
              <div className="relative aspect-video overflow-hidden">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-white bg-primary/80 backdrop-blur-sm px-3 py-1 rounded-full">
                    {event.date}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-3">
                  <MapPin className="w-3.5 h-3.5 text-primary" /> {event.location}
                </div>
                <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                <p className="text-gray-500 text-sm font-light leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <Link href="/events" className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider hover:gap-3 transition-all duration-200">
            View All Events <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
