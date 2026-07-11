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
  { q: "What is the minimum order quantity?", a: "There is no minimum — we export single vehicles as well as large fleet orders. Every client receives the same high level of service." },
  { q: "Can I visit your office in Karachi?", a: "Absolutely. Our Karachi office is open Monday to Saturday. Please contact us to schedule an appointment." },
];

const SectionLabel = ({ text }: { text: string }) => (
  <div className="flex items-center gap-3 mb-4">
    <div className="h-px w-10 bg-primary/40" />
    <span className="text-primary font-bold uppercase tracking-widest text-xs">{text}</span>
  </div>
);

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <>
      <section className="relative pt-40 pb-24 bg-gradient-to-br from-blue-50 to-background overflow-hidden">
        <div className="absolute -right-40 -top-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <SectionLabel text="Reach Out" />
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 mb-6">Contact <span className="gradient-text">Us</span></h1>
            <p className="text-lg text-gray-500 font-light max-w-2xl">Have a question or ready to start your import journey? Our team is here to help you from any corner of the world.</p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <h2 className="text-3xl font-black text-gray-900 mb-6">Let's Talk Business</h2>
              <p className="text-gray-500 font-light leading-relaxed mb-10">Whether you're importing a single car or establishing a long-term export partnership, we're ready to navigate every step with you. We serve clients from 100+ countries.</p>
              <div className="space-y-5 mb-12">
                {officeInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs uppercase tracking-widest mb-0.5">{item.label}</p>
                      <p className="text-gray-800 font-semibold">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="text-gray-900 font-bold text-sm uppercase tracking-widest mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {["Facebook", "Instagram", "YouTube", "LinkedIn"].map((s) => (
                    <motion.a key={s} href="#" whileHover={{ y: -3, scale: 1.05 }} className="px-4 py-2 bg-blue-50 border border-blue-100 text-primary hover:bg-primary hover:text-white text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200">
                      {s}
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.15 }}>
              <div className="bg-gradient-to-br from-blue-50 to-white border border-blue-100 rounded-2xl p-8 shadow-sm">
                <h3 className="text-gray-900 font-bold text-xl mb-6">Send Us a Message</h3>
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-16 h-16 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Send className="w-7 h-7 text-primary" />
                    </div>
                    <h4 className="text-gray-900 font-bold text-xl mb-2">Message Sent!</h4>
                    <p className="text-gray-500 text-sm">Our team will get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Full Name *</label>
                        <input type="text" required placeholder="Your full name" className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                      </div>
                      <div>
                        <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Email *</label>
                        <input type="email" required placeholder="your@email.com" className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Country</label>
                        <input type="text" placeholder="Your country" className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                      </div>
                      <div>
                        <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Phone</label>
                        <input type="tel" placeholder="+1 000 000 0000" className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Inquiry Type *</label>
                      <select required className="w-full bg-white border border-gray-200 text-gray-700 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all">
                        <option value="">Select type</option>
                        <option>Car Export Inquiry</option>
                        <option>Import Consultation</option>
                        <option>Auction Access</option>
                        <option>Shipping & Logistics</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Message *</label>
                      <textarea required rows={4} placeholder="Tell us about your vehicle requirements..." className="w-full bg-white border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all resize-none" />
                    </div>
                    <motion.button type="submit" whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }} className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-900/20">
                      Send Message <Send className="w-4 h-4" />
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-blue-50/40 to-white">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
            <SectionLabel text="FAQ" />
            <h2 className="text-4xl font-black text-gray-900">Frequently Asked Questions</h2>
          </motion.div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.div key={faq.q} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-gray-900 font-bold mb-3">{faq.q}</h3>
                <p className="text-gray-500 font-light text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
