import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ChevronDown, Github, Linkedin, Mail, Download, Code2, Cpu, Database, Link } from 'lucide-react';

const Hero = () => {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section id="home" className="mt-14  min-h-screen relative overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-slate-50/40">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
      <div className="absolute top-1/2 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-20 left-1/3 w-64 h-64 bg-slate-400/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>

      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(59, 130, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(59, 130, 246, 0.3) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              ref={ref}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="text-left"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Aliyan <span className="text-gradient">Khan</span>
              </motion.h1>

              <motion.div
                className="mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h2 className="text-2xl md:text-3xl text-gray-700 mb-4 font-light">
                  Data Scientist & 
                  <span className="text-blue-600 font-medium"> SOFTWARE ENGINEER</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  Building scalable, high-performance applications with modern technologies. 
                  Passionate about clean code, system design, and creating exceptional digital experiences.
                </p>
              </motion.div>

              {/* Stats */}
              <motion.div
                className="grid grid-cols-3 gap-6 mb-8 max-w-md"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                {[
                  { number: "3+", label: "Years Experience" },
                  { number: "6+", label: "Projects" },
                  { number: "4+", label: "Clients" }
                ].map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
                  </div>
                ))}
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 mb-8"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(59, 130, 246, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold flex items-center justify-center space-x-2 hover-lift shadow-lg"
                >
                 <a href='https://www.linkedin.com/in/aliyan-khan-431141308' >View my LinkedIn</a>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 glass-effect text-gray-700 rounded-lg font-semibold border border-gray-300 hover:border-blue-400 transition-all duration-300 flex items-center justify-center space-x-2 shadow-sm"
                >
                  <Github size={20} />
               <a href='https://github.com/AliyanKhan04' >Github</a>
                </motion.button>
              </motion.div>

         
            </motion.div>

            {/* Right Content - Tech Illustration */}
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.4 }}
              className="relative h-[500px] lg:h-[600px] flex items-center justify-center"
            >
              {/* Tech Stack Visualization */}
              <div className="relative w-full h-full max-w-md">
                {/* Central Code Icon */}
                <motion.div
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-2xl"
                  animate={{ rotate: [0, 5, 0, -5, 0] }}
                  transition={{ duration: 8, repeat: Infinity }}
                >
                  <Code2 className="text-white" size={48} />
                </motion.div>
                
                {/* Orbiting Elements */}
                <motion.div
                  className="absolute top-20 right-20 w-16 h-16 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center"
                  animate={{ 
                    rotate: [0, 360],
                    x: [0, 20, 0],
                    y: [0, -20, 0]
                  }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Cpu className="text-blue-600" size={24} />
                </motion.div>
                
                <motion.div
                  className="absolute bottom-32 left-20 w-14 h-14 bg-white rounded-lg shadow-lg border border-gray-200 flex items-center justify-center"
                  animate={{ 
                    rotate: [0, -360],
                    x: [0, -15, 0],
                    y: [0, 15, 0]
                  }}
                  transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                >
                  <Database className="text-blue-600" size={20} />
                </motion.div>

                {/* Floating Code Elements */}
                <motion.div
                  className="absolute top-10 left-10 bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-mono font-medium shadow-sm"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  {"<Code />"}
                </motion.div>
                
                <motion.div
                  className="absolute bottom-20 right-10 bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm font-mono font-medium shadow-sm"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 2 }}
                >
                  {"{ dev }"}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;