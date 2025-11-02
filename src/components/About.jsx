import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Code2, Zap, Users, Award, Clock, Cpu, Database, Cloud } from 'lucide-react';

const About = () => {
  const { ref, isInView } = useScrollAnimation();

  const features = [
    {
      icon: Code2,
      title: "Clean Architecture",
      description: "Designing scalable, maintainable systems with modern development principles."
    },
    {
      icon: Cpu,
      title: "Performance",
      description: "Building efficient and high speed applications across platforms."
    },
    {
      icon: Database,
      title: "Data Science & Analysis",
      description: "Utilizing data driven insights, visualization, and analytics for smarter solutions."
    },
    {
      icon: Cloud,
      title: "UI/UX Design",
      description: "Creating intuitive interfaces that balance usability and visual appeal."
    }
  ];

  const stats = [
    { icon: Award, number: "6+", label: "Projects Completed" },
    { icon: Clock, number: "3+", label: "Years Experience" },
    { icon: Users, number: "4+", label: "Happy Clients" },
    { icon: Zap, number: "99%", label: "Success Rate" }
  ];

  return (
    <section id="about" className="py-20 px-4 relative overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            className="text-blue-600 font-semibold text-lg mb-2 block tracking-wide"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            ABOUT ME
          </motion.span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Building Digital <span className="text-gradient">Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate Software Engineer dedicated to crafting intelligent digital solutions through clean architecture, data driven design, and modern web technologies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Engineering Excellence
            </h3>
            <div className="space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>
               As a Full Stack Developer with over 3 years of experience, I specialize in building scalable, secure, and high-performance applications using MERN Stack, Flutter, PHP, and ASP.NET Core MVC. My experience ranges from enterprise systems to creative mobile and web applications, blending performance with engaging user experiences.
              </p>
              <p>
               I’m currently pursuing a Diploma in Software Engineering (6th semester) from Aptech Learning, certified as a Data Scientist from NED University, and training as a Certified Agentic & Robotic AI Engineer under the Governor of Pakistan’s Generative AI Initiative.
              </p>
              <p>
                When I’m not coding, I’m exploring machine learning models, experimenting with automation tools, and refining my approach to software design and intelligent systems.
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.05, y: -5 }}
                className="glass-card p-6 text-center hover-lift border border-gray-200"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
              >
                <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg flex items-center justify-center shadow-sm">
                  <stat.icon className="text-white" size={24} />
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <div className="text-gray-500 text-sm font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              whileHover={{ scale: 1.05, y: -8 }}
              className="glass-card p-6 hover-lift group border border-gray-200"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
            >
              <div className="w-14 h-14 mb-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center group-hover:shadow-lg transition-all duration-300 shadow-sm">
                <feature.icon className="text-white" size={28} />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-gray-600 leading-relaxed text-sm">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;