import React from "react";
import { motion } from "framer-motion";
import logo from "@assets/mk-japan-logo.png";
import { Facebook, Instagram, Twitter, Youtube, Linkedin } from "lucide-react";

const links = {
  Company: ["About Us", "Our Services", "Careers", "Events", "Contact"],
  Services: ["Car Export", "Import Consultation", "Auction Access", "Vehicle Inspection", "Shipping & Logistics"],
};

export default function Footer() {
  return (
    <footer className="bg-card border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <img src={logo} alt="MK Japan" className="h-12 w-auto object-contain mb-6" />
            <p className="text-white/50 font-light leading-relaxed text-sm max-w-sm mb-8">
              MK Japan is one of the leading automobile trading companies headquartered in Karachi, Pakistan, with a global presence spanning 100+ countries.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-sm flex items-center justify-center text-white/50 hover:text-secondary hover:border-secondary/40 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{title}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-white/50 text-sm hover:text-secondary transition-colors duration-200 font-light"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm font-light">
            © 2024 MK Japan. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <a key={item} href="#" className="text-white/30 text-xs hover:text-secondary transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
