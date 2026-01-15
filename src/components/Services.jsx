import React from 'react';
import { motion } from 'framer-motion';
import { 
  PenTool, 
  Laptop, 
  Film, 
  Target, 
  TrendingUp, 
  PlayCircle, 
  Layers, 
  Image, 
  Frame, 
  MoreHorizontal 
} from 'lucide-react';

const services = [
  {
    icon: <PenTool className="w-8 h-8" />,
    title: "Logo Designing",
    description: "Crafting unique and memorable logos that define your brand's identity."
  },
  {
    icon: <Laptop className="w-8 h-8" />,
    title: "Web Designing",
    description: "Building responsive, user-friendly websites that convert visitors into customers."
  },
  {
    icon: <Film className="w-8 h-8" />,
    title: "Video Animation",
    description: "Engaging animated videos to tell your story and promote your services."
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: "Branding",
    description: "Developing comprehensive brand strategies that resonate with your audience."
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "Digital Marketing",
    description: "Driving growth with data-driven marketing campaigns across digital channels."
  },
  {
    icon: <PlayCircle className="w-8 h-8" />,
    title: "Intro/Outro",
    description: "Professional video intros and outros to give your content a polished look."
  },
  {
    icon: <Layers className="w-8 h-8" />,
    title: "Animated Overlay",
    description: "Dynamic overlays for streams and videos to enhance viewer engagement."
  },
  {
    icon: <Image className="w-8 h-8" />,
    title: "Banner Designing",
    description: "Eye-catching banners for your website, social media, and advertising needs."
  },
  {
    icon: <Frame className="w-8 h-8" />,
    title: "Static Overlay",
    description: "Custom static overlays to maintain a consistent brand image."
  },
  {
    icon: <MoreHorizontal className="w-8 h-8" />,
    title: "And Much More",
    description: "We offer a wide range of design services to meet all your creative needs."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            What We Offer
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            We provide a comprehensive range of software services to help your business thrive in the digital age.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="bg-white/5 border border-white/5 p-8 rounded-2xl hover:border-primary/50 hover:bg-white/10 transition-all duration-300 group cursor-default"
            >
              <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;