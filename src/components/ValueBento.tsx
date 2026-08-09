import React from 'react';
import { Monitor, Layers, Globe, Rocket, Code2, Clock, Tag, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ValueBento: React.FC = () => {
  const pillars = [
    {
      title: 'MODERN & RESPONSIVE',
      description: 'Pixel-perfect, mobile-friendly websites that look great on every device.',
      icon: Monitor,
    },
    {
      title: 'MERN STACK EXPERTS',
      description: 'We use MongoDB, Express.js, React & Node.js to build powerful and scalable web applications.',
      icon: Layers,
    },
    {
      title: 'DOMAIN & HOSTING',
      description: 'We register domains and host your website for a smooth online experience.',
      icon: Globe,
    },
    {
      title: 'FULL SOLUTION',
      description: 'From design to development, deployment and maintenance we handle everything.',
      icon: Rocket,
    }
  ];

  const bottomBadges = [
    { name: 'CLEAN & OPTIMIZED CODE', icon: Code2 },
    { name: 'ON-TIME DELIVERY', icon: Clock },
    { name: 'AFFORDABLE PRICING', icon: Tag },
    { name: 'LONG TERM SUPPORT', icon: ShieldCheck }
  ];

  return (
    <section id="why-us" className="py-20 md:py-28 bg-[#F8FAFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-xs font-bold shadow-sm">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>EXCELLENCE GUARANTEED</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans uppercase">
            Built For <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Your Success</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            We combine technical excellence with affordable pricing and dedicated long-term support.
          </p>
        </div>

        {/* 4 Core Pillars with Min-Height & Zero Text Cutoff */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 items-stretch">
          {pillars.map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={idx}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full min-h-[240px] group border border-slate-200/90 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 text-white flex items-center justify-center shadow-md group-hover:bg-blue-600 group-hover:scale-105 transition-all duration-300">
                    <IconComp className="w-6 h-6 stroke-[2]" />
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium pb-2">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom 4 Responsive Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {bottomBadges.map((badge, idx) => {
            const BadgeIcon = badge.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950 text-white rounded-2xl p-4 sm:p-4.5 flex items-center gap-3.5 border border-slate-800 shadow-lg hover:border-blue-500/60 transition-colors min-h-[64px]"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 text-blue-400 flex items-center justify-center shrink-0">
                  <BadgeIcon className="w-4 h-4" />
                </div>
                <span className="text-xs font-black tracking-wider uppercase leading-snug">
                  {badge.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
