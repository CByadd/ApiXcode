import React, { useState } from 'react';
import { ExternalLink, Sparkles, LayoutGrid, Globe, Shield, ArrowRight } from 'lucide-react';
import { ProjectData, ProjectModal } from './ProjectModal';

interface ProjectsShowcaseProps {
  onOpenContactModal: () => void;
}

export const ProjectsShowcase: React.FC<ProjectsShowcaseProps> = ({ onOpenContactModal }) => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Web' | 'SaaS'>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);

  const filterOptions = [
    { label: 'All', icon: LayoutGrid },
    { label: 'Web', icon: Globe },
    { label: 'SaaS', icon: Shield },
  ] as const;

  const projects: ProjectData[] = [
    {
      id: 'auraluxe-fitness',
      title: 'Aura Luxe Fitness',
      subtitle: 'Ultra-Luxury Athletic Sanctuary & Performance Platform',
      category: 'Web',
      description: 'Bespoke fitness platform built for luxury athletic sanctuaries. Features interactive 3D body transformation sliders, functional BMI health diagnostics, filterable facility galleries, and VIP concierge booking.',
      fullDetails: 'Engineered and deployed by ApiXcode, Aura Luxe Fitness bridges science-backed human performance with luxury hospitality. Built with custom interactive before/after transformation sliders, filterable facility galleries, real-time BMI score calculations, animated stat counters, and sleek responsive dark-gold aesthetics.',
      metrics: [
        { label: 'Happy Members', value: '5,000+' },
        { label: 'Page Speed', value: '0.3s' },
        { label: 'Member Rating', value: '4.9 ★' }
      ],
      tags: ['HTML5 & CSS3', 'JavaScript', 'Responsive UI', 'Netlify', 'UI/UX Design'],
      gradient: 'from-amber-600 via-yellow-600 to-amber-800',
      liveUrl: 'https://apixcode-gym.netlify.app',
      imageUrl: 'https://res.cloudinary.com/dvmuf6jfj/image/upload/v1786272790/zjwzyqvhidrdwjhs2rsl.png'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 md:py-28 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Live Client Product</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans uppercase">
              Our Recent <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Digital Work</span>
            </h2>
            <p className="text-base text-slate-600 max-w-xl font-medium">
              Explore live applications and platforms built and deployed by the ApiXcode engineering team.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/90 max-w-full">
            {filterOptions.map((filter) => {
              const IconComponent = filter.icon;
              return (
                <button
                  key={filter.label}
                  onClick={() => setActiveFilter(filter.label)}
                  className={`flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-extrabold transition-all duration-200 ${
                    activeFilter === filter.label
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-1 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden cursor-pointer group flex flex-col lg:flex-row justify-between border border-slate-200/90 shadow-xl"
              onClick={() => setSelectedProject(project)}
            >
              {/* Banner / Visual Left */}
              <div className={`lg:w-5/12 h-64 lg:h-auto ${project.imageUrl ? 'bg-slate-950' : `bg-gradient-to-br ${project.gradient}`} p-8 flex flex-col justify-between relative overflow-hidden`}>
                {/* Image Overlay Preview */}
                {project.imageUrl && (
                  <div className="absolute inset-0 z-0 opacity-80 group-hover:opacity-90 transition-opacity duration-500">
                    <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/30" />
                  </div>
                )}

                {/* Glow & Accents */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none z-0" />

                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-2">
                    <span className="px-3.5 py-1 bg-black/40 backdrop-blur-md text-white text-xs font-black rounded-full border border-white/20 tracking-wide uppercase">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/30 backdrop-blur-md text-emerald-100 text-xs font-extrabold rounded-full border border-emerald-400/50 uppercase">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Live App
                    </span>
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="w-10 h-10 rounded-full bg-black/40 hover:bg-white backdrop-blur-md text-white hover:text-amber-700 flex items-center justify-center transition-all shadow-md"
                    title="Open Live Website"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="relative z-10 mt-8 lg:mt-0 drop-shadow-md">
                  <h3 className="text-3xl font-black text-white tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/90 font-medium mt-1">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              {/* Content Body Right */}
              <div className="lg:w-7/12 p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="text-base text-slate-600 leading-relaxed font-medium">
                    {project.description}
                  </p>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-3 gap-3 pt-2">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200/80 text-center">
                        <p className="text-xl font-black text-amber-600">{metric.value}</p>
                        <p className="text-[11px] text-slate-500 font-bold uppercase">{metric.label}</p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Tag Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-extrabold border border-slate-200/80">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs font-bold text-blue-600 group-hover:text-blue-700 flex items-center gap-1.5">
                    <span>View Case Study Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-slate-950 text-white rounded-xl text-xs font-extrabold hover:bg-slate-800 transition-colors shadow-sm"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5 text-amber-400" />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenContactModal={onOpenContactModal}
      />
    </section>
  );
};
