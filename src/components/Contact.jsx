import { Mail, Phone, MapPin, Send, MessageCircle, Calendar, Zap } from 'lucide-react';

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'ak7111395@gmail.com',
      href: 'mailto:ak7111395@gmail.com',
      description: 'Send me an email anytime'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '0334 1126486',
      href: '#',
      description: 'Mon - Fri, 9AM - 5PM PST'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Karachi, Pakistan',
      href: '#',
      description: 'Available for remote work worldwide'
    }
  ];

  const stats = [
    { number: '24h', label: 'Avg. Response Time' },
    { number: '6+', label: 'Projects Completed' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section id="contact" className="py-20 px-4 relative overflow-hidden bg-gradient-to-br from-white via-blue-50/30 to-slate-50/30">
      {/* Background Elements */}
      <div className="absolute top-10 left-10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-slate-400/5 rounded-full blur-3xl"></div>
      
      {/* Floating Icons */}
      <div className="absolute top-20 right-20 text-blue-400/20">
        <MessageCircle size={40} />
      </div>
      <div className="absolute bottom-32 left-20 text-blue-400/20">
        <Calendar size={36} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium mb-4">
            <Zap size={16} />
            <span>Let's Work Together</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ready to bring your ideas to life? Let's create something extraordinary together.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-16 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">{stat.number}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div>
            <div className="glass-card p-8 rounded-xl border border-gray-200 shadow-sm">
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Let's Start a Conversation
              </h3>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                I'm passionate about turning innovative ideas into reality. Whether you're a startup looking to build your MVP or an established business seeking digital transformation, I'd love to hear about your project.
              </p>
              
              <div className="space-y-6 mb-8">
                {contactInfo.map((info, index) => (
                  <a
                    key={info.label}
                    href={info.href}
                    className="flex items-center space-x-4 p-4 rounded-lg bg-white hover:bg-blue-50 transition-all duration-300 group cursor-pointer border border-gray-200 hover:border-blue-300 hover:shadow-md"
                  >
                    <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-sm">
                      <info.icon className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 text-lg">{info.label}</div>
                      <div className="text-gray-700 font-medium">{info.value}</div>
                      <div className="text-sm text-gray-500 mt-1">{info.description}</div>
                    </div>
                    <div className="text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Send size={20} />
                    </div>
                  </a>
                ))}
              </div>

              {/* Availability */}
              <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">Available for new projects</div>
                  <div className="text-sm text-gray-600">Currently accepting 2-3 projects for Q1 2024</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="glass-card p-8 rounded-xl border border-gray-200 shadow-sm relative overflow-hidden">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Send a Message</h3>
              <p className="text-gray-600 mb-6">Tell me about your project and let's make it happen</p>

              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-sm"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-sm"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-700 font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 shadow-sm"
                    placeholder="Project Collaboration"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                    Your Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none shadow-sm"
                    placeholder="Tell me about your project goals, timeline, and budget..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-semibold shadow-lg hover:shadow-blue-600/25 transition-all duration-300 flex items-center justify-center space-x-3 hover:scale-105 active:scale-95"
                >
                  <Send size={20} />
                  <span>Send Message</span>
                  <Zap size={16} />
                </button>
              </form>

              {/* Background Pattern */}
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-blue-600/5 rounded-tl-full -z-10"></div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center space-x-2 glass-card px-6 py-3 border border-blue-200 bg-blue-50/50">
            <MessageCircle className="text-blue-600" size={20} />
            <span className="text-gray-700 font-medium">
              Typically respond within 2-4 hours during business days
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;