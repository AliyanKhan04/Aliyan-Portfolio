import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Loading from './components/Loading';
import './styles/globals.css';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <ErrorBoundary>
      <div className="App">
        <AnimatePresence>
          <Navigation />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Contact />
          </main>
          
          {/* Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="py-8 px-4 text-center border-t border-gray-200 bg-white"
          >
            <div className="max-w-7xl mx-auto">
              <p className="text-gray-600">
                © 2025 Aliyan Khan. All rights reserved.
              </p>
            </div>
          </motion.footer>
        </AnimatePresence>
      </div>
    </ErrorBoundary>
  );
}

export default App;