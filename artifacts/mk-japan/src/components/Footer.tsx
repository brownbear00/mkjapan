import React from "react";
import { motion } from "framer-motion";
import logo from "@assets/mk-japan-logo.png";
import { Link } from "wouter";

const links = {
  Company: [
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Careers", href: "/careers" },
    { name: "Events", href: "/events" },
    { name: "Contact", href: "/contact" },
  ],
  Services: [
    { name: "Car Export", href: "/services" },
    { name: "Import Consultation", href: "/services" },
    { name: "Auction Access", href: "/services" },
    { name: "Vehicle Inspection", href: "/services" },
    { name: "Shipping & Logistics", href: "/services" },
  ],
};

const socials = ["Facebook", "Instagram", "YouTube", "LinkedIn"];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <img src={logo} alt="MK Japan" className="h-10 w-auto object-contain mb-6 brightness-0 invert" />
            <p className="text-white/50 font-light leading-relaxed text-sm max-w-sm mb-8">
              MK Japan is one of the leading automobile trading companies headquartered in Karachi, Pakistan, with a global presence spanning 100+ countries.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-9 h-9 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/50 hover:text-secondary hover:border-secondary/40 transition-all duration-300 text-xs font-bold"
                >
                  {s[0]}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(links).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">{title}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-white/50 text-sm hover:text-secondary transition-colors duration-200 font-light">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm font-light">© 2024 MK Japan. All Rights Reserved.</p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a key={item} href="#" className="text-white/30 text-xs hover:text-secondary transition-colors">{item}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
