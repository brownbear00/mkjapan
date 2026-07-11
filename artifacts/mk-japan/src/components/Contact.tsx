import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-to-b from-blue-50/40 to-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-10 bg-primary/40" />
            <span className="text-primary font-bold uppercase tracking-widest text-xs">Get In Touch</span>
            <div className="h-px w-10 bg-primary/40" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900">
            Contact <span className="gradient-text">Us</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7 }}>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Let's Talk Business</h3>
            <p className="text-gray-500 font-light leading-relaxed mb-10">Whether you're importing a single car or establishing a long-term export partnership, our team is ready to help you every step of the way.</p>
            <div className="space-y-5">
              {[
                { icon: MapPin, label: "Address", value: "Karachi, Pakistan" },
                { icon: Phone, label: "Phone", value: "+92 300 000 0000" },
                { icon: Mail, label: "Email", value: "info@mkjapan.org" },
              ].map((item) => (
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
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Full Name</label>
                    <input type="text" required placeholder="Your name" className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                  </div>
                  <div>
                    <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Email</label>
                    <input type="email" required placeholder="your@email.com" className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                  </div>
                </div>
                <div>
                  <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Subject</label>
                  <input type="text" required placeholder="Car export inquiry" className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all" />
                </div>
                <div>
                  <label className="text-gray-500 text-xs uppercase tracking-widest block mb-2">Message</label>
                  <textarea required rows={4} placeholder="Tell us your requirements..." className="w-full bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/10 transition-all resize-none" />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-secondary text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-900/20"
                >
                  {submitted ? "Message Sent!" : <><span>Send Message</span><Send className="w-4 h-4" /></>}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
