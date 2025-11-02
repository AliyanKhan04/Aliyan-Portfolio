import { Github, Star, Calendar, Users, Code2, FolderGit2, BookOpen, Zap, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Car Rental Platform",
      description: "Developed a full-stack car rental web platform using Next.js, Tailwind CSS, Framer Motion, and Sanity CMS. The application features dynamic vehicle listings, real-time availability, booking management, and a smooth, animated user experience. Integrated Sanity for content management and used API routes for server-side functionality.",
      technologies: ["Next.js", "Tailwind CSS", "Framer Motion", "Sanity CMS", "TypeScript", "MOCK APIs"],
      status: "Completed",
      teamSize: "Solo",
      year: "2024",
      featured: true,
      github: "https://github.com/AliyanKhan04",
      achievements: [
        "Built a modern, high-performance platform with optimized SSR (Server-Side Rendering) using Next.js.",
        "Delivered a fluid, interactive UI with Framer Motion animations and Tailwind CSS styling.",
        "Integrated Sanity CMS for dynamic content updates and seamless data handling.",
        "Achieved mobile-first responsive design ensuring fast load times across all devices."
      ]
    },
    {
      id: 2,
      title: "Fitness Tracker Website",
      description: "Developed a MERN Stack-based fitness tracking platform that allows users to monitor workouts, set goals, and visualize progress through interactive dashboards. Integrated JWT authentication, RESTful APIs, and MongoDB Atlas for secure data management. The app features activity logging, calorie tracking, and a responsive, engaging user interface.",
      technologies: ["MongoDB ", "Express.js", "Node.js", "JWT", "Tailwind CSS", "Chart.js", "React"],
      status: "In Progress",
      teamSize: "Team (3)",
      year: "2025",
      featured: true,
      github: "https://github.com/AliyanKhan04",
      achievements: [
        "Implemented real-time progress tracking and personalized workout analytics.",
        "Designed a responsive, modern UI using React and Tailwind CSS.",
        "Ensured secure user authentication and seamless data synchronization across devices."
      ]
    },
   {
  id: 3,
  title: "Weather Data Science Platform",
  description: "Developed a full-stack data science web application for real-time weather analytics and predictive modeling. Integrated live weather APIs for fetching location-based data, enabled CSV file uploads for custom datasets, and implemented model training to generate forecasts and visual insights.",
  technologies: [
    "React",
    "Flask",
    "Python (Pandas, NumPy, Scikit-learn)",
    "MongoDB",
    "OpenWeather API",
    "Chart.js"
  ],
  status: "Completed",
  teamSize: "Solo",
  year: "2024",
  featured: true,
  github: "https://github.com/AliyanKhan04",
  achievements: [
    "Enabled real-time weather tracking and historical data visualization",
    "Implemented CSV upload and automated model training for user datasets",
    "Optimized data processing pipeline, reducing computation time by 40%",
    "Built interactive dashboards for temperature, humidity, and trend analysis"
  ]
},

{
  id: 4,
  title: "Currency Converter App",
  description: "Built a cross-platform currency converter application using Flutter with real-time exchange rate integration. Designed a sleek and responsive UI with dynamic animations and implemented API-based data fetching for accurate, up-to-date conversions.",
  technologies: ["Flutter", "Dart", "REST API", "Firebase", "Provider", "Figma"],
  status: "Completed",
  teamSize: "Solo",
  year: "2024",
  featured: false,
  github: "https://github.com/AliyanKhan04",
  achievements: [
    "Integrated real-time exchange rate APIs with 99% data accuracy",
    "Implemented clean, responsive UI with Flutter animations",
    "Optimized API calls, reducing load time by 45%",
    "Achieved seamless performance across Android and iOS platforms"
  ]
},

 {
  id: 5,
  title: "Intelligent PDF Summarizer (RAG-based LLM App)",
  description: "Developed an AI-powered PDF summarization platform using LangChain and Retrieval-Augmented Generation (RAG) architecture. The system processes uploaded PDFs, extracts key information, and generates concise summaries using large language models integrated with vector databases.",
  technologies: ["Python", "LangChain", "OpenAI API", "ChromaDB", "Streamlit", "FastAPI"],
  status: "In Progress",
  teamSize: "Solo",
  year: "2024",
  featured: true,
  github: "https://github.com/AliyanKhan04",
  achievements: [
    "Implemented RAG pipeline for context-aware and accurate summarization",
    "Integrated LangChain with vector database for efficient information retrieval",
    "Built a Streamlit-based user interface for PDF upload and real-time AI responses",
    "Optimized model inference, reducing response time by 35%"
  ]
},

    {
      id: 6,
      title: "Portfolio Website",
      description: "Designed and developed a modern portfolio website with responsive design, smooth animations, and contact form integration. Focused on performance optimization and SEO best practices.",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "EmailJS", "Vite"],
      status: "Completed",
      teamSize: "Solo",
      year: "2025",
      featured: false,
      github: "https://github.com/AliyanKhan04",
      achievements: [
        "Achieved perfect Lighthouse score (100) for performance",
        "Reduced bundle size by 60% through code splitting",
        "Implemented SEO optimization increasing organic traffic by 200%"
      ]
    }
  ];

  const projectStats = [
    { number: "6+", label: "Projects Completed" },
    { number: "26+", label: "Technologies" },
    { number: "3", label: "Team Projects" },
    { number: "100%", label: "Code Quality" }
  ];

  const ProjectItem = ({ project, index }) => (
    <div key={project.id} className="group">
      <div className="glass-card p-8 border border-gray-200 bg-white/80 hover:shadow-xl transition-all duration-500 hover:border-blue-300 mb-8 last:mb-0">
        {/* Project Header */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-3">
              <h3 className="text-2xl font-bold text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-blue-700 group-hover:bg-clip-text transition-all duration-300">
                {project.title}
              </h3>
              <div className="flex items-center gap-2">
                {project.featured && (
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-blue-600 to-blue-700 px-3 py-1 rounded-full">
                    <Star size={14} className="text-yellow-300 fill-current" />
                    <span className="text-white text-sm font-medium">Featured</span>
                  </div>
                )}
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                  project.status === "Completed" 
                    ? "bg-green-100 text-green-700 border border-green-200"
                    : "bg-blue-100 text-blue-700 border border-blue-200"
                }`}>
                  {project.status}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
              <div className="flex items-center gap-2">
                <Calendar size={16} />
                <span>{project.year}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} />
                <span>{project.teamSize}</span>
              </div>
              <a 
                href={project.github}
                className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
              >
                <Github size={16} />
                <span>View Code</span>
              </a>
            </div>
          </div>
        </div>

        {/* Project Description */}
        <p className="text-gray-700 leading-relaxed mb-6 text-lg">
          {project.description}
        </p>

        {/* Key Achievements */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Zap size={16} className="text-blue-600" />
            Key Achievements
          </h4>
          <ul className="space-y-2">
            {project.achievements.map((achievement, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-600">
                <ArrowRight size={16} className="text-blue-600 mt-1 flex-shrink-0" />
                <span>{achievement}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div>
          <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, techIndex) => (
              <span
                key={`${project.id}-${tech}-${techIndex}`}
                className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200 hover:border-blue-300 transition-all duration-300 hover:shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Hover Border Effect */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-blue-700 opacity-0 group-hover:opacity-5 transition-opacity duration-500 -z-10"></div>
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50/30">
      {/* Background Elements */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-400/5 rounded-full blur-3xl"></div>

      {/* Floating Icons */}
      <div className="absolute top-20 left-20 text-blue-400/20">
        <FolderGit2 size={40} />
      </div>
      <div className="absolute bottom-32 right-20 text-blue-400/20">
        <Code2 size={36} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium mb-4">
            <Zap size={16} />
            <span>Project Portfolio</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Project <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Detailed overview of my technical projects showcasing problem-solving abilities, technical expertise, and measurable achievements
          </p>
        </div>

        {/* Project Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {projectStats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Projects List */}
        <div className="space-y-8">
          {projects.map((project, index) => (
            <ProjectItem key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 border border-gray-200 bg-white/80">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-sm">
              <Github className="text-white" size={32} />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Explore Detailed Code
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Each project includes comprehensive documentation, clean architecture, and detailed commit history. Visit my GitHub to explore the codebase, implementation details, and development process.
            </p>
            <a
              href="https://github.com/AliyanKhan04"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-600/25 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <Github size={20} />
              <span>View GitHub Profile</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 border border-blue-200 bg-blue-50/50">
            <BookOpen className="text-blue-600" size={20} />
            <span className="text-gray-700 font-medium">
              All projects include comprehensive documentation, testing, and deployment scripts
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;