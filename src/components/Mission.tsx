import { Target, Users, Rocket, Sparkles } from 'lucide-react';

const Mission = () => {
  return (
    <section id="mission" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm">Our Purpose</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Mission & Vision
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Empowering the next generation of creators, innovators, and entrepreneurs to build meaningful digital presence
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-gradient-to-br from-blue-900/40 to-slate-800/40 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8 hover:transform hover:scale-105 transition-all">
            <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 leading-relaxed">
              To democratize digital marketing and brand building for students, creators, and startups by providing accessible, high-quality services and mentorship.
            </p>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/40 to-slate-800/40 backdrop-blur-sm border border-cyan-500/20 rounded-2xl p-8 hover:transform hover:scale-105 transition-all">
            <div className="bg-cyan-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Users className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-300 leading-relaxed">
              To become the go-to platform for emerging talent to transform their ideas into impactful digital brands that inspire and connect globally.
            </p>
          </div>

          <div className="bg-gradient-to-br from-violet-900/40 to-slate-800/40 backdrop-blur-sm border border-violet-500/20 rounded-2xl p-8 hover:transform hover:scale-105 transition-all">
            <div className="bg-violet-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Rocket className="w-8 h-8 text-violet-400" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">Our Values</h3>
            <p className="text-gray-300 leading-relaxed">
              Innovation, authenticity, collaboration, and continuous learning drive everything we do. We believe in failing forward and growing together.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 border border-blue-500/30 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Why Choose Fail2FWD Marketing?
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-4xl mx-auto">
            We're not just an agency—we're your growth partners. From college students building final year projects to creators scaling their YouTube channels, we understand your journey because we've been there.
          </p>
          <div className="grid md:grid-cols-4 gap-6 text-left">
            <div>
              <div className="text-2xl font-bold text-blue-400 mb-2">Student-Friendly</div>
              <p className="text-gray-400 text-sm">Affordable pricing tailored for students and startups</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-cyan-400 mb-2">Expert Guidance</div>
              <p className="text-gray-400 text-sm">Mentorship from experienced professionals</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-violet-400 mb-2">Real Results</div>
              <p className="text-gray-400 text-sm">Proven track record with 50+ successful projects</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-400 mb-2">End-to-End</div>
              <p className="text-gray-400 text-sm">Complete support from ideation to execution</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
