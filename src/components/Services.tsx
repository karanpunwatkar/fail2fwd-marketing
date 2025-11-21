import { Target, Image, TrendingUp, Palette, Globe, Lightbulb } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Social Media Setup & Strategy',
    description: 'Build your brand presence from scratch with comprehensive strategy.',
    ideal: 'Educators, Trainers, Coaches',
    color: 'from-blue-500/20 to-blue-600/20',
    iconBg: 'bg-blue-500/20',
    iconColor: 'text-blue-400'
  },
  {
    icon: Image,
    title: 'Content Creation',
    description: 'Reels, carousels, thumbnails, and graphics designed to grow your brand.',
    ideal: 'YouTubers, Content Creators',
    color: 'from-cyan-500/20 to-cyan-600/20',
    iconBg: 'bg-cyan-500/20',
    iconColor: 'text-cyan-400'
  },
  {
    icon: TrendingUp,
    title: 'YouTube Channel Growth',
    description: 'SEO optimization, titles, thumbnails, and content planning for growth.',
    ideal: 'Educators, Video Creators',
    color: 'from-violet-500/20 to-violet-600/20',
    iconBg: 'bg-violet-500/20',
    iconColor: 'text-violet-400'
  },
  {
    icon: Palette,
    title: 'Brand Design',
    description: 'Create a memorable visual identity with logos, colors, and guidelines.',
    ideal: 'Student Startups, Founders',
    color: 'from-pink-500/20 to-pink-600/20',
    iconBg: 'bg-pink-500/20',
    iconColor: 'text-pink-400'
  },
  {
    icon: Globe,
    title: 'Website & Landing Pages',
    description: 'Responsive, conversion-optimized websites built with modern tech.',
    ideal: 'Freelancers, Businesses',
    color: 'from-emerald-500/20 to-emerald-600/20',
    iconBg: 'bg-emerald-500/20',
    iconColor: 'text-emerald-400'
  },
  {
    icon: Lightbulb,
    title: 'Consulting & Audit',
    description: 'Personalized strategy sessions and comprehensive brand audits.',
    ideal: 'Anyone seeking growth',
    color: 'from-amber-500/20 to-amber-600/20',
    iconBg: 'bg-amber-500/20',
    iconColor: 'text-amber-400'
  }
];

const Services = () => {
  return (
    <section id="services" className="relative py-24 bg-slate-950">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Services
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive digital marketing solutions tailored for creators, educators, and startups
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`group bg-gradient-to-br ${service.color} backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-white/30 transition-all hover:transform hover:scale-105`}
              >
                <div className={`${service.iconBg} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  {service.description}
                </p>
                <div className="border-t border-white/10 pt-4">
                  <p className="text-sm text-gray-400">
                    <span className="font-semibold text-gray-300">Ideal for:</span> {service.ideal}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all transform hover:scale-105"
          >
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
