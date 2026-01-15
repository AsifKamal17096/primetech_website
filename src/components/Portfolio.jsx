import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ZoomIn, X } from 'lucide-react';

const categories = [
  "All", 
  "Logo Designing", 
  "Web Designing", 
  "Video Animation", 
  "Branding",
  "Digital Marketing",
  "Intro/Outro",
  "Animated Overlay",
  "Banner Designing",
  "Static Overlay"
];

const projects = [
  {
    id: 1,
    title: "Neon Cyber Logo",
    category: "Logo Designing",
    image: "https://images.unsplash.com/photo-1626785774573-4b7993143a26?q=80&w=2070&auto=format&fit=crop",
    description: "Futuristic brand identity for a tech startup."
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    category: "Web Designing",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=2064&auto=format&fit=crop",
    description: "Modern shopping experience with dark mode UI."
  },
  {
    id: 3,
    title: "Product Launch Teaser",
    category: "Video Animation",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop",
    description: "3D animated promotional video for new gadget."
  },
  {
    id: 4,
    title: "Minimalist Brand Kit",
    category: "Branding",
    image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop",
    description: "Clean and cohesive stationery design."
  },
  {
    id: 5,
    title: "Social Media Growth",
    category: "Digital Marketing",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    description: "Data-driven campaign yielding 200% ROI."
  },
  {
    id: 6,
    title: "Gaming Intro Sequence",
    category: "Intro/Outro",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop",
    description: "High-energy intro for a gaming channel."
  },
  {
    id: 7,
    title: "Stream Overlay Pack",
    category: "Animated Overlay",
    image: "https://images.unsplash.com/photo-1560252829-804f1aedf1be?q=80&w=2070&auto=format&fit=crop",
    description: "Dynamic overlays for Twitch streamers."
  },
  {
    id: 8,
    title: "Seasonal Sale Banner",
    category: "Banner Designing",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1470&auto=format&fit=crop",
    description: "Eye-catching web banners for holiday sales."
  },
  {
    id: 9,
    title: "Corporate Stream HUD",
    category: "Static Overlay",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop",
    description: "Professional static overlay for webinars."
  },
  {
    id: 10,
    title: "Tech Portfolio Site",
    category: "Web Designing",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=2055&auto=format&fit=crop",
    description: "Responsive portfolio for a software engineer."
  }
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Our Creative Portfolio
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            A showcase of our best work across branding, web design, and animation.
          </motion.p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-primary text-black' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layoutId={`card-${project.id}`}
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(project)}
                className="group relative overflow-hidden rounded-xl bg-secondary/50 border border-white/5 cursor-pointer"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <motion.img 
                    layoutId={`image-${project.id}`}
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Overlay Content */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary text-sm font-medium mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {project.category}
                  </span>
                  <motion.h3 layoutId={`title-${project.id}`} className="text-xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {project.title}
                  </motion.h3>
                  <p className="text-gray-300 text-sm mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex gap-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                    <button className="bg-white/10 hover:bg-primary hover:text-black text-white p-2 rounded-full transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </button>
                    <button className="bg-white/10 hover:bg-primary hover:text-black text-white p-2 rounded-full transition-colors">
                      <ZoomIn className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500">No projects found in this category.</p>
          </div>
        )}

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10" 
              style={{ pointerEvents: 'auto' }}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              />
              
              <motion.div
                layoutId={`card-${selectedProject.id}`}
                className="bg-secondary w-full max-w-5xl rounded-2xl overflow-hidden relative z-10 shadow-2xl border border-white/10 flex flex-col md:flex-row max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 bg-black/50 p-2 rounded-full text-white hover:bg-primary hover:text-black transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>

                <div className="md:w-2/3 h-64 md:h-auto relative bg-black">
                  <motion.img
                    layoutId={`image-${selectedProject.id}`}
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    crossOrigin="anonymous"
                    className="w-full h-full object-contain md:object-cover"
                  />
                </div>

                <div className="md:w-1/3 p-8 flex flex-col bg-darker h-auto overflow-y-auto">
                  <motion.span 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-primary font-medium tracking-wider text-sm uppercase mb-2"
                  >
                    {selectedProject.category}
                  </motion.span>
                  
                  <motion.h3 
                    layoutId={`title-${selectedProject.id}`}
                    className="text-3xl font-bold text-white mb-4"
                  >
                    {selectedProject.title}
                  </motion.h3>
                  
                  <motion.p 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-gray-400 leading-relaxed mb-8"
                  >
                    {selectedProject.description}
                    <br /><br />
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  </motion.p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;