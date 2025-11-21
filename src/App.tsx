import { useState, useEffect } from 'react';
import { Menu, X, ExternalLink } from 'lucide-react';
import Hero from './components/Hero';
import Services from './components/Services';
import Mission from './components/Mission';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4">
              <img
                src="/images/Fail2FWD_Marketing_Logo-removebg-preview.png"
                alt="Fail2FWD Marketing"
                className="h-12 w-auto"
              />
              <div className="hidden lg:block h-8 w-px bg-gray-600"></div>
              <a
                href="https://www.fail2fwd.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:flex items-center space-x-1 text-gray-400 hover:text-white transition-colors text-sm"
              >
                <span>Part of Fail2FWD Group</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('mission')}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Mission
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-gray-300 hover:text-white transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition-colors"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 backdrop-blur-lg">
            <div className="px-4 pt-2 pb-6 space-y-3">
              <a
                href="https://www.fail2fwd.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-gray-400 hover:text-white py-2 transition-colors border-b border-gray-700 mb-3"
              >
                <span>Visit Fail2FWD Group</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-gray-300 hover:text-white py-2 transition-colors"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('mission')}
                className="block w-full text-left text-gray-300 hover:text-white py-2 transition-colors"
              >
                Mission
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="block w-full text-left text-gray-300 hover:text-white py-2 transition-colors"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="block w-full text-left text-gray-300 hover:text-white py-2 transition-colors"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition-colors mt-4"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <Hero />
      <Mission />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
