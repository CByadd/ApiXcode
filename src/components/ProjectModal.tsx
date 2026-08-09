import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  category: 'SaaS' | 'Dashboard' | 'Mobile App' | 'Web';
  description: string;
  fullDetails: string;
  metrics: { label: string; value: string }[];
  tags: string[];
  gradient: string;
  liveUrl: string;
  imageUrl?: string;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
  onOpenContactModal: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, onOpenContactModal }) => {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-2xl w-full border border-slate-200 shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Banner - Clean Dark Scrim over Preview Image */}
        <div className={`p-6 sm:p-8 min-h-[220px] sm:min-h-[260px] flex flex-col justify-between relative overflow-hidden text-white ${project.imageUrl ? 'bg-slate-950' : `bg-gradient-to-br ${project.gradient}`}`}>
          {project.imageUrl && (
            <div className="absolute inset-0 z-0">
              <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-black/30" />
            </div>
          )}

          <div className="flex items-center justify-between relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-bold border border-white/20">
              <span>{project.category}</span>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md transition-all border border-white/20"
              aria-label="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative z-10 mt-6 sm:mt-10">
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight mb-1 drop-shadow-sm">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium drop-shadow-sm max-w-lg">
              {project.subtitle}
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-slate-700 text-sm">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Project Overview</h4>
            <p className="leading-relaxed text-slate-600">
              {project.fullDetails}
            </p>
          </div>

          {/* Key Metrics */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Key Results & Metrics</h4>
            <div className="grid grid-cols-3 gap-3">
              {project.metrics.map((metric, idx) => (
                <div key={idx} className="bg-slate-50 p-3 rounded-2xl border border-slate-200/80 text-center">
                  <p className="text-lg font-extrabold text-blue-600">{metric.value}</p>
                  <p className="text-[11px] text-slate-500 font-medium">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack Pills */}
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold border border-slate-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer Actions */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200/80 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenContactModal();
            }}
            className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Build Similar Product
          </button>

          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl text-xs font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md shadow-blue-500/20"
          >
            <span>Visit Live Product</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </div>
  );
};
