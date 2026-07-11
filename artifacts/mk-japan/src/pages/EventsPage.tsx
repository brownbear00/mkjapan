import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    title: "Japan Auto Auction 2024",
    date: "March 2024",
    location: "Tokyo, Japan",
    category: "Auction",
    description: "MK Japan participated in Japan's largest automobile auction, securing premium vehicles for clients across Africa and the Middle East. Over 500 vehicles were assessed and 120 acquired for export.",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
  },
  {
    title: "Karachi Auto Expo",
    date: "June 2024",
    location: "Karachi, Pakistan",
    category: "Exhibition",
    description: "Showcased our latest imported fleet at Pakistan's premier automotive exhibition, drawing thousands of buyers and industry professionals. A landmark event in our Pakistan operations.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80",
  },
  {
    title: "Global Export Milestone Celebration",
    date: "September 2024",
    location: "Karachi, Pakistan",
    category: "Milestone",
    description: "Celebrated 10,000 vehicles exported globally — a testament to our commitment to quality, trust, and worldwide automotive excellence. Staff, partners, and clients gathered for this historic occasion.",
    image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
  },
  {
    title: "Yokohama Port Departure Ceremony",
    date: "November 2024",
    location: "Yokohama, Japan",
    category: "Logistics",
    description: "Marked the departure of our largest single shipment — 120 vehicles bound for East Africa — with our logistics and export team at Yokohama Port. A proud moment for MK Japan.",
    image: "https://images.unsplash.com/photo-1534093607318-f025413f49cb?w=800&q=80",
  },
  {
    title: "Dubai Motor Show Participation",
    date: "November 2024",
    location: "Dubai, UAE",
    category: "Exhibition",
    description: "MK Japan was present at the prestigious Dubai Motor Show, connecting with Middle Eastern buyers and expanding our regional network. Formed partnerships with 5 new dealerships.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
  },
  {
    title: "Annual Client Appreciation Night",
    date: "December 2024",
    location: "Karachi, Pakistan",
    category: "Client Event",
    description: "Our annual gathering honoring our most valued clients from across the globe. A night of celebration, gratitude, and strengthening the partnerships that define MK Japan.",
    image: "https://images.unsplash.com/photo-1591447694228-41d0d15cce38?w=800&q=80",
  },
];

const categoryColors: Record<string, string> = {
  Auction: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Exhibition: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  Milestone: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Logistics: "bg-green-500/20 text-green-400 border-green-500/30",
  "Client Event": "bg-pink-500/20 text-pink-400 border-pink-500/30",
};

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Latest News</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Events &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Gallery</span>
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl">
              Follow our journey through auctions, exhibitions, milestones, and events around the globe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, i) => (
              <motion.div key={event.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: (i % 3) * 0.1 }} className="group bg-background border border-white/5 rounded-sm overflow-hidden hover:border-secondary/30 transition-all duration-300">
                <div className="relative aspect-video overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-sm border ${categoryColors[event.category] ?? "bg-secondary/20 text-secondary border-secondary/30"}`}>
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <Calendar className="w-3.5 h-3.5" /> {event.date}
                    </div>
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                      <MapPin className="w-3.5 h-3.5" /> {event.location}
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-secondary transition-colors">{event.title}</h3>
                  <p className="text-white/60 text-sm font-light leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
