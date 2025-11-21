import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-slate-900 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <img
              src="/images/Fail2FWD_Marketing_Logo-removebg-preview.png"
              alt="Fail2FWD Marketing"
              className="h-12 w-auto mb-4"
            />
            <p className="text-gray-400 max-w-md">
              Empowering creators, educators, and startups to build impactful digital brands through innovation and authentic storytelling.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="text-gray-400 hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-400 hover:text-white transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#mission" className="text-gray-400 hover:text-white transition-colors">
                  Mission
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Social Media Strategy</li>
              <li className="text-gray-400">Content Creation</li>
              <li className="text-gray-400">YouTube Growth</li>
              <li className="text-gray-400">Brand Design</li>
              <li className="text-gray-400">Web Development</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm mb-4 md:mb-0 flex items-center">
            © 2025 Fail2FWD Marketing. Built with <Heart className="w-4 h-4 mx-1 text-red-500" /> and Purpose
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
