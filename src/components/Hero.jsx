import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Code, Globe, Smartphone, Zap, MousePointer } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-dark">
      {/* Dynamic Background Gradients */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[128px] pointer-events-none opacity-60" 
      />
      <motion.div 
        style={{ y: y2 }}
        className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[128px] pointer-events-none opacity-60" 
      />
      
      {/* Animated Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 py-2 px-4 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium backdrop-blur-sm animate-pulse-slow">
            <Zap className="w-4 h-4 fill-primary" />
            Creative Digital Agency
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight leading-[1.1]"
        >
          We Craft Digital <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-green-400 to-emerald-500 animate-gradient-x">
            Experiences
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          Prime Tech is your partner in creative excellence. We bring ideas to life through stunning visuals, 
          interactive websites, and captivating animations.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a 
            href="#portfolio"
            className="bg-primary text-black px-10 py-5 rounded-full font-bold text-lg hover:bg-green-400 hover:shadow-[0_0_20px_rgba(0,255,0,0.4)] transition-all flex items-center gap-3 group"
          >
            View Our Portfolio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact"
            className="px-10 py-5 rounded-full border border-white/10 text-white font-bold text-lg hover:bg-white/5 hover:border-primary/50 transition-all"
          >
            Start A Project
          </a>
        </motion.div>

        {/* Floating Icons Animation */}
        <div className="mt-24 flex justify-center gap-12 md:gap-24">
           <FloatingIcon delay={0} icon={<Code className="w-10 h-10" />} />
           <FloatingIcon delay={1} icon={<Globe className="w-10 h-10" />} />
           <FloatingIcon delay={2} icon={<Smartphone className="w-10 h-10" />} />
           <FloatingIcon delay={1.5} icon={<MousePointer className="w-10 h-10" />} />
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

const FloatingIcon = ({ icon, delay }) => (
  <motion.div 
    animate={{ 
      y: [0, -15, 0],
      opacity: [0.3, 1, 0.3],
      filter: ["blur(2px)", "blur(0px)", "blur(2px)"]
    }} 
    transition={{ 
      duration: 4, 
      repeat: Infinity, 
      ease: "easeInOut", 
      delay: delay 
    }}
    className="text-primary/50"
  >
    {icon}
  </motion.div>
);

export default Hero;