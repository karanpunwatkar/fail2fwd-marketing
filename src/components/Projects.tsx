import { Sparkles, Code, Cpu, Brain, Wifi } from 'lucide-react';

const projects = [
  { title: 'EduGrow', desc: 'AI-based YouTube optimization dashboard for educators', category: 'marketing' },
  { title: 'BrandSpark', desc: 'Logo and color palette generator for student startups', category: 'marketing' },
  { title: 'CampusConnect', desc: 'Networking platform for college communities and clubs', category: 'tech' },
  { title: 'ReelMaster', desc: 'Social media automation tool for creators and coaches', category: 'marketing' },
  { title: 'StudySync', desc: 'Peer-to-peer learning app built for final-year students', category: 'tech' },
  { title: 'CreatorAnalytics', desc: 'Dashboard for YouTube performance tracking and growth', category: 'marketing' },
  { title: 'PortfolioPro', desc: 'Personal portfolio builder for students and freelancers', category: 'tech' },
  { title: 'MarketMate', desc: 'AI-driven content planner for marketing campaigns', category: 'marketing' },
  { title: 'SmartWaste', desc: 'IoT smart bin system with sensors and NodeMCU alerts', category: 'iot' },
  { title: 'HealthTrack', desc: 'AI + IoT patient vitals monitoring with web dashboard', category: 'iot' },
  { title: 'VisionGuard', desc: 'AI-based CCTV analyzer for accident detection', category: 'ai' },
  { title: 'GreenEnergy Monitor', desc: 'Renewable energy tracking dashboard for campuses', category: 'iot' },
  { title: 'TrafficFlow AI', desc: 'ML model for traffic signal optimization', category: 'ai' },
  { title: 'Smart Attendance', desc: 'Face recognition attendance using Python and OpenCV', category: 'ai' },
  { title: 'MediConnect', desc: 'Telemedicine web app connecting doctors and patients', category: 'tech' },
  { title: 'RoboFarm', desc: 'IoT-powered automatic irrigation and soil monitoring', category: 'iot' }
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-24 bg-slate-900">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm">Our Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Showcase Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Student and client projects that demonstrate creativity, innovation, and real-world impact—built under Fail2FWD Group mentorship
          </p>
        </div>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          <span className="flex items-center space-x-2 bg-blue-500/20 border border-blue-500/30 rounded-full px-4 py-2">
            <Code className="w-4 h-4 text-blue-400" />
            <span className="text-blue-300 text-sm">Marketing Tools</span>
          </span>
          <span className="flex items-center space-x-2 bg-cyan-500/20 border border-cyan-500/30 rounded-full px-4 py-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-300 text-sm">Tech Platforms</span>
          </span>
          <span className="flex items-center space-x-2 bg-violet-500/20 border border-violet-500/30 rounded-full px-4 py-2">
            <Brain className="w-4 h-4 text-violet-400" />
            <span className="text-violet-300 text-sm">AI Solutions</span>
          </span>
          <span className="flex items-center space-x-2 bg-emerald-500/20 border border-emerald-500/30 rounded-full px-4 py-2">
            <Wifi className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-300 text-sm">IoT Systems</span>
          </span>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 hover:border-blue-500/50 hover:transform hover:scale-105 transition-all group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  project.category === 'marketing' ? 'bg-blue-500/20 text-blue-300' :
                  project.category === 'tech' ? 'bg-cyan-500/20 text-cyan-300' :
                  project.category === 'ai' ? 'bg-violet-500/20 text-violet-300' :
                  'bg-emerald-500/20 text-emerald-300'
                }`}>
                  {project.category}
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                {project.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-900/40 to-cyan-900/40 border border-blue-500/30 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            College Final Year Projects
          </h3>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            We guide college students in building their final year projects—from brainstorming to implementation and presentation. Get access to complete resources and mentorship.
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105"
          >
            Request Project Guidance
          </button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
