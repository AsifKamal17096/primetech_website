import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-darker relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-black to-transparent z-10" />
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="space-y-4 mt-8">
              <img 
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop" 
                alt="Office" 
                crossOrigin="anonymous"
                className="rounded-2xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop" 
                alt="Team" 
                crossOrigin="anonymous"
                className="rounded-2xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=2070&auto=format&fit=crop" 
                alt="Meeting" 
                crossOrigin="anonymous"
                className="rounded-2xl w-full h-64 object-cover hover:scale-105 transition-transform duration-500"
              />
              <img 
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop" 
                alt="Working" 
                crossOrigin="anonymous"
                className="rounded-2xl w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Who We Are
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Prime Tech is a collective of visionary designers, developers, and strategists. 
              We don't just build websites; we craft digital experiences that leave a lasting impression. 
              Our mission is to help brands navigate the digital landscape with confidence and creativity.
            </p>

            <div className="space-y-6">
              {[
                { icon: <Zap className="w-6 h-6" />, title: "Fast Execution", desc: "We deliver quality results with speed and precision." },
                { icon: <Target className="w-6 h-6" />, title: "Strategic Approach", desc: "Every design decision is backed by data and strategy." },
                { icon: <Users className="w-6 h-6" />, title: "Client-Centric", desc: "Your vision is our priority. We work alongside you." }
              ].map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg h-fit text-primary">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;