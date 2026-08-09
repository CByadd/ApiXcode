import React from 'react';
import { Compass, PenTool, Code2, Rocket, ArrowRight } from 'lucide-react';

export const ProcessTimeline: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We analyze your business goals, target audience, technical requirements, and define a clear project roadmap.',
      icon: Compass,
      color: 'text-blue-600 bg-blue-50 border-blue-200'
    },
    {
      number: '02',
      title: 'UI/UX & Architecture',
      description: 'We create high-fidelity Figma prototypes, establish design tokens, and architect scalable database schemas.',
      icon: PenTool,
      color: 'text-indigo-600 bg-indigo-50 border-indigo-200'
    },
    {
      number: '03',
      title: 'Agile Development',
      description: 'We write clean, tested code in rapid sprint cycles with continuous demo check-ins and automated QA testing.',
      icon: Code2,
      color: 'text-cyan-600 bg-cyan-50 border-cyan-200'
    },
    {
      number: '04',
      title: 'Launch & Scaling',
      description: 'We deploy to global cloud infrastructure (AWS/Vercel), perform security audits, and provide ongoing optimization.',
      icon: Rocket,
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200'
    }
  ];

  return (
    <section id="process" className="py-20 md:py-28 bg-[#F8FAFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold">
            <Rocket className="w-3.5 h-3.5 text-blue-600" />
            <span>Structured Development Workflow</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            How We Bring Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Vision To Life</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            A transparent, agile development process engineered for speed, quality assurance, and predictable delivery.
          </p>
        </div>

        {/* 4 Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-xs font-extrabold font-mono text-slate-400 uppercase tracking-wider">
                      STEP {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-2xl border ${step.color} flex items-center justify-center shadow-xs`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/60 mt-6 flex items-center justify-between text-xs font-semibold text-blue-600">
                  <span>Milestone Delivery</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
