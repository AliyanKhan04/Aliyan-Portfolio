import { Code2, Database, Cloud, Cpu, GitBranch, Server, Layout, Terminal, Zap, CpuIcon, Brain } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: "Frontend Development",
      icon: Layout,
      description: "Building responsive, performant user interfaces",
      skills: [
        { 
          name: "React & Next.js", 
          level: 95
        },
        { 
          name: "Javascript & TypeScript", 
          level: 90
          
        },
        { 
          name: "HTML & CSS", 
          level: 98
          
        },
        { 
          name: "Framer Motion & Tailwind CSS", 
          level: 92
          
        },
        { 
          name: "Bootstrap & JQuery", 
          level: 95
          
        }
      ]
    },
  {
  category: "Backend & Database",
  icon: Database,
  description: "Building secure, scalable, and efficient backend systems with strong data architecture and integration.",
  skills: [
    { 
      name: "ASP.NET Core MVC", 
      level: 90, 
    },
    { 
      name: "PHP (Laravel)", 
      level: 87, 
    },
    { 
      name: "Node.js", 
      level: 84, 
    },
    { 
      name: "MySQL & SQL Server", 
      level: 90, 
    },
    { 
      name: "Python (Data Analysis)", 
      level: 95, 
    }
  ]
},

    {
      category: "UI/UX & Data Science",
      icon: Brain,
      description: "Designing smart interfaces and data-driven solutions.",
      skills: [
    { 
      name: "Figma & Canva", 
      level: 92, 
    },
    { 
      name: "Firebase", 
      level: 84, 
    },
    { 
      name: "MongoDB", 
      level: 85, 
    },
    { 
      name: "NumPy, Pandas & Scikit-learn", 
      level: 83, 
    },
    { 
      name: "Matplotlib & Seaborn", 
      level: 80, 
    },
  ]
    }
  ];


  const overallStats = [
    { number: "6+", label: "Projects Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "26+", label: "Technologies" },
    { number: "99%", label: "Success Rate" }
  ];

  return (
    <section id="skills" className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50/30">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-400/5 rounded-full blur-3xl"></div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-20 text-blue-400/20">
        <CpuIcon size={40} />
      </div>
      <div className="absolute bottom-32 right-20 text-blue-400/20">
        <Server size={36} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium mb-4">
            <Zap size={16} />
            <span>Technical Stack</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications with cutting-edge technologies
          </p>
        </div>

        {/* Overall Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {overallStats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      

        {/* Main Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={category.category} className="group">
              {/* Category Header */}
              <div className="glass-card p-6 mb-6 text-center group-hover:shadow-xl transition-all duration-300 border border-gray-200 bg-white/80">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <category.icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {category.category}
                </h3>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="glass-card p-4 hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white/80 group-hover:border-blue-300">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors duration-300">
                          <span className="text-blue-600 font-semibold text-sm">{skill.level}%</span>
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900">{skill.name}</h4>
                        </div>
                      </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-sm transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Technology Stack Overview */}
        <div className="mt-16">
          <div className="glass-card p-8 border border-gray-200 bg-white/80">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technology Stack Overview</h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Frontend</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {skillCategories[0].skills.map(skill => (
                    <span key={skill.name} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-200">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Backend</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {skillCategories[1].skills.map(skill => (
                    <span key={skill.name} className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm font-medium border border-green-200">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">UI/UX & Data Science</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {skillCategories[2].skills.map(skill => (
                    <span key={skill.name} className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full text-sm font-medium border border-orange-200">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 border border-blue-200 bg-blue-50/50">
            <Zap className="text-blue-600" size={20} />
            <span className="text-gray-700 font-medium">
              Continuously learning and adapting to new technologies and best practices
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;