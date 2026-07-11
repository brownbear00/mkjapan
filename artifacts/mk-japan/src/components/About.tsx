import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import aboutImg from "@assets/generated_images/professional_car_export_team_707e.png";

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Decorative bg element */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="container mx-auto px-6 md:px-12" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="order-2 lg:order-1"
          >
            <motion.div variants={itemVariants} className="flex items-center gap-4 mb-6">
              <div className="h-px w-12 bg-secondary" />
              <h3 className="text-secondary font-bold uppercase tracking-widest text-sm">About Us</h3>
            </motion.div>
            
            <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
              We Worked To Provide The <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Best</span>
            </motion.h2>
            
            <motion.p variants={itemVariants} className="text-lg text-white/70 font-light leading-relaxed mb-8">
              MK Japan has achieved the milestone of dealing in 100+ countries and producing high-quality automobile exports. From Karachi to the rest of the world, we ensure that every vehicle meets our rigorous standards of excellence.
            </motion.p>
            
            <motion.div variants={itemVariants} className="bg-card border border-white/5 p-8 rounded-sm">
              <h4 className="text-white font-bold mb-6 text-xl">Top Sales Destinations</h4>
              <div className="space-y-6">
                {[
                  { country: "Pakistan", percentage: 95 },
                  { country: "UAE", percentage: 80 },
                  { country: "Kenya", percentage: 65 },
                  { country: "UK", percentage: 50 }
                ].map((item, i) => (
                  <div key={item.country} className="relative">
                    <div className="flex justify-between text-sm font-bold text-white mb-2 uppercase tracking-wider">
                      <span>{i+1}. {item.country}</span>
                      <span className="text-secondary">{item.percentage}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${item.percentage}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.5 + (i * 0.1) }}
                        className="h-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-transparent blur-2xl transform translate-x-4 translate-y-4" />
            <div className="relative aspect-[4/5] md:aspect-square overflow-hidden rounded-sm border border-white/10 group">
              <img 
                src={aboutImg} 
                alt="MK Japan Team at Port" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-background/80 backdrop-blur-md border border-white/10 p-6 rounded-sm">
                <p className="text-white font-medium text-lg">"Excellence is not an act, but a habit in our daily exports."</p>
                <p className="text-secondary text-sm font-bold uppercase tracking-wider mt-4">— CEO, MK Japan</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
