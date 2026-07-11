import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";

const events = [
  { title: "Japan Auto Auction 2024", date: "March 2024", location: "Tokyo, Japan", category: "Auction", description: "MK Japan participated in Japan's largest automobile auction, securing premium vehicles for clients across Africa and the Middle East. Over 500 vehicles were assessed and 120 acquired for export.", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80" },
  { title: "Karachi Auto Expo", date: "June 2024", location: "Karachi, Pakistan", category: "Exhibition", description: "Showcased our latest imported fleet at Pakistan's premier automotive exhibition, drawing thousands of buyers and industry professionals.", image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80" },
  { title: "Global Export Milestone", date: "September 2024", location: "Worldwide", category: "Milestone", description: "Celebrated 10,000 vehicles exported globally — a testament to our commitment to quality, trust, and worldwide automotive excellence.", image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80" },
  { title: "Yokohama Port Departure", date: "November 2024", location: "Yokohama, Japan", category: "Logistics", description: "Marked the departure of our largest single shipment — 120 vehicles bound for East Africa — with our full logistics team present.", image: "https://images.unsplash.com/photo-1534093607318-f025413f49cb?w=800&q=80" },
  { title: "Dubai Motor Show", date: "November 2024", location: "Dubai, UAE", category: "Exhibition", description: "MK Japan was present at the prestigious Dubai Motor Show, connecting with Middle Eastern buyers and forming partnerships with 5 new dealerships.", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80" },
  { title: "Annual Client Appreciation Night", date: "December 2024", location: "Karachi, Pakistan", category: "Client Event", description: "Our annual gathering honoring our most valued clients from across the globe. A night of celebration, gratitude, and strengthening partnerships.", image: "https://images.unsplash.com/photo-1591447694228-41d0d15cce38?w=800&q=80" },
];

const categoryColors: Record<string, string> = {
  Auction: "bg-blue-100 text-blue-700 border-blue-200",
  Exhibition: "bg-purple-100 text-purple-700 border-purple-200",
  Milestone: "bg-amber-100 text-amber-700 border-amber-200",
  Logistics: "bg-green-100 text-green-700 border-green-200",
  "Client Event": "bg-pink-100 text-pink-700 border-pink-200",
};

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function EventsPage() {
  return (
    <>
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 -top-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="Latest News" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">Events & <span className="gradient-text">Gallery</span></h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl">Follow our journey through auctions, exhibitions, milestones, and events around the globe.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event, i) => (
              <motion.div key={event.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: (i % 3) * 0.1 }} whileHover={{ y: -8 }} className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300">
                <div className="relative aspect-video overflow-hidden">
                  <img src={event.image} alt={event.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${categoryColors[event.category] ?? "bg-blue-100 text-blue-700 border-blue-200"}`}>
                      {event.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-3 text-xs text-gray-400">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-primary" />{event.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-primary" />{event.location}</span>
                  </div>
                  <h3 className="text-gray-900 font-bold text-lg mb-2 group-hover:text-primary transition-colors">{event.title}</h3>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{event.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
