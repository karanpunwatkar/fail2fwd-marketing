import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="relative py-24 bg-slate-950">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to transform your digital presence? Reach out and let's create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-br from-blue-900/40 to-slate-800/40 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Get in Touch</h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500/20 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Email</div>
                    <div className="text-gray-300">support@fail2fwd.in</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-cyan-500/20 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Phone</div>
                    <div className="text-gray-300">+91 9518583770</div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-violet-500/20 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <div className="font-semibold text-white mb-1">Location</div>
                    <div className="text-gray-300">Pune, India</div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="text-sm text-gray-400 mb-4">Follow us on social media</div>
                <div className="flex space-x-4">
                  <a href="https://www.linkedin.com/company/fail2fwd" className="bg-slate-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <span className="text-white text-sm">in</span>
                  </a>
                  <a href="https://www.youtube.com/@Fail2FWDMarketing" className="bg-slate-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <span className="text-white text-sm">Yt</span>
                  </a>
                  <a href="https://www.fail2fwd.com/" className="bg-slate-700 hover:bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors">
                    <span className="text-white text-sm">FWD</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* UPDATED FORM - WORKS WITH WEB3FORMS */}
          <div>
            <form
              action="https://api.web3forms.com/submit"
              method="POST"
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8"
            >
              <input type="hidden" name="access_key" value="5bba4359-c723-4554-b815-85c286e089e1" />

              <div className="mb-6">
                <label htmlFor="name" className="block text-white font-semibold mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="email" className="block text-white font-semibold mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="fail2fwd@gmail.com"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="message" className="block text-white font-semibold mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={6}
                  className="w-full bg-slate-900/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 flex items-center justify-center space-x-2"
              >
                <span>Send Message</span>
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
