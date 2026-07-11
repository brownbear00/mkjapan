import React, { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send, Clock, Globe } from "lucide-react";

const officeInfo = [
  { icon: MapPin, label: "Headquarters", value: "Karachi, Pakistan" },
  { icon: Phone, label: "Phone", value: "+92 300 000 0000" },
  { icon: Mail, label: "Email", value: "info@mkjapan.org" },
  { icon: Clock, label: "Business Hours", value: "Mon–Sat: 9am – 6pm PKT" },
  { icon: Globe, label: "Website", value: "www.mkjapan.org" },
];

const faqs = [
  { q: "How long does shipping take from Japan?", a: "Shipping typically takes 3–6 weeks depending on your destination port. We provide real-time tracking throughout the journey." },
  { q: "Do you handle customs clearance?", a: "We provide all export documentation from Japan. Import customs clearance at your destination is handled by your local agent, and we can recommend trusted partners." },
  { q: "What is the minimum order quantity?", a: "There is no minimum — we export single vehicles as well as large fleet orders. Every client, big or small, receives the same level of service." },
  { q: "Can I visit your office in Karachi?", a: "Absolutely. Our Karachi office is open Monday to Saturday. Please contact us to schedule an appointment." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 bg-background overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">Reach Out</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Us</span>
            </h1>
            <p className="text-lg text-white/60 font-light max-w-2xl">
              Have a question or ready to start your import journey? Our team is standing by to help you from any corner of the world.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-card">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16">

            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="text-3xl font-black text-white mb-8">Let's Talk Business</h2>
              <p className="text-white/60 font-light leading-relaxed mb-10">
                Whether you're looking to import a single car or establish a long-term export partnership, our team is ready to navigate every step with you. We serve clients from over 100 countries and speak your language.
              </p>

              <div className="space-y-5 mb-12">
                {officeInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-secondary/10 border border-secondary/20 rounded-sm flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-white/40 text-xs uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div>
                <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {["Facebook", "Instagram", "YouTube", "LinkedIn"].map((s) => (
                    <a key={s} href="#" className="px-4 py-2 bg-background border border-white/10 text-white/50 hover:text-secondary hover:border-secondary/30 text-xs font-bold uppercase tracking-wider rounded-sm transition-all duration-300">
                      {s}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <div className="bg-background border border-white/5 p-8 rounded-sm">
                <h3 className="text-white font-bold text-xl mb-6">Send Us a Message</h3>
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-16 h-16 bg-secondary/20 border border-secondary/30 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-7 h-7 text-secondary" />
                    </div>
                    <h4 className="text-white font-bold text-xl mb-2">Message Sent!</h4>
                    <p className="text-white/60 text-sm">Our team will get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Full Name *</label>
                        <input type="text" required placeholder="Your full name" className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors" />
                      </div>
                      <div>
                        <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Email *</label>
                        <input type="email" required placeholder="your@email.com" className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Country</label>
                        <input type="text" placeholder="Your country" className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors" />
                      </div>
                      <div>
                        <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Phone</label>
                        <input type="tel" placeholder="+1 000 000 0000" className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Subject *</label>
                      <select required className="w-full bg-card border border-white/10 text-white/70 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors">
                        <option value="">Select inquiry type</option>
                        <option>Car Export Inquiry</option>
                        <option>Import Consultation</option>
                        <option>Auction Access</option>
                        <option>Shipping & Logistics</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Message *</label>
                      <textarea required rows={5} placeholder="Tell us about your vehicle requirements..." className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors resize-none" />
                    </div>
                    <button type="submit" className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-white text-white hover:text-background px-8 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300">
                      Send Message <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="h-px w-12 bg-secondary" />
              <span className="text-secondary font-bold uppercase tracking-widest text-sm">FAQ</span>
              <div className="h-px w-12 bg-secondary" />
            </div>
            <h2 className="text-4xl font-black text-white">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card border border-white/5 p-6 rounded-sm">
                <h3 className="text-white font-bold mb-3">{faq.q}</h3>
                <p className="text-white/60 font-light text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
