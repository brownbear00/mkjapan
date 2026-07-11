import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-secondary" />
            <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">Get In Touch</h3>
            <div className="h-px w-12 bg-secondary" />
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Us</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Let's Talk Business</h3>
            <p className="text-white/60 font-light leading-relaxed mb-10">
              Whether you're looking to import a single car or establish a long-term export partnership, our team is ready to help you navigate every step of the process.
            </p>

            <div className="space-y-6">
              {[
                { icon: MapPin, label: "Address", value: "Karachi, Pakistan" },
                { icon: Phone, label: "Phone", value: "+92 300 000 0000" },
                { icon: Mail, label: "Email", value: "info@mkjapan.org" },
              ].map((item) => (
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
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="your@email.com"
                    className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Country</label>
                <input
                  type="text"
                  placeholder="Your country"
                  className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors"
                />
              </div>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Subject</label>
                <input
                  type="text"
                  required
                  placeholder="Car export inquiry"
                  className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors"
                />
              </div>
              <div>
                <label className="text-white/60 text-xs uppercase tracking-widest block mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your vehicle requirements..."
                  className="w-full bg-card border border-white/10 text-white placeholder-white/30 px-4 py-3 rounded-sm text-sm focus:outline-none focus:border-secondary/60 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-secondary hover:bg-white text-white hover:text-background px-8 py-4 rounded-sm text-sm font-bold uppercase tracking-widest transition-all duration-300"
              >
                {submitted ? "Message Sent!" : (
                  <>
                    Send Message
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
