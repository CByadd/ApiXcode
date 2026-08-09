import React from 'react';

export const TechStackMarquee: React.FC = () => {
  const techRow1 = [
    { name: 'React', category: 'Frontend Engine' },
    { name: 'JavaScript (ES6+)', category: 'Core Language' },
    { name: 'Node.js', category: 'Backend Runtime' },
    { name: 'Express.js', category: 'REST API Framework' },
    { name: 'MongoDB', category: 'NoSQL Database' },
    { name: 'SpringBoot (Java)', category: 'Enterprise Backend' },
    { name: 'MySQL', category: 'Relational DB' },
  ];

  const techRow2 = [
    { name: 'MERN Stack', category: 'Fullstack Suite' },
    { name: 'HTML5 & CSS3', category: 'Web Standards' },
    { name: 'Tailwind CSS', category: 'Styling System' },
    { name: 'Domain & Hosting', category: 'Infrastructure' },
    { name: 'AWS & Vercel', category: 'Cloud Deployment' },
    { name: 'E-Commerce APIs', category: 'Payment Integration' },
  ];

  return (
    <section id="tech-stack" className="py-12 sm:py-16 bg-white border-y border-slate-200/80 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <p className="text-[11px] sm:text-xs font-black text-slate-500 uppercase tracking-widest">
          Powered By Modern Engineering Stack
        </p>
      </div>

      {/* Marquee Wrapper with Smooth Mask Gradient Fade on Edges */}
      <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
        
        {/* Row 1 Marquee */}
        <div className="flex overflow-hidden select-none group mb-3 sm:mb-4">
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4 animate-marquee group-hover:[animation-play-state:paused]">
            {[...techRow1, ...techRow1, ...techRow1].map((tech, idx) => (
              <div
                key={idx}
                className="shrink-0 flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-950 text-slate-100 border border-slate-800 shadow-sm whitespace-nowrap transition-all duration-200 hover:scale-105 hover:border-blue-500 hover:shadow-md cursor-pointer font-sans"
              >
                <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">{tech.name}</span>
                <span className="hidden sm:inline-block text-[10px] sm:text-xs font-medium text-slate-400 border-l border-slate-800 pl-2 sm:pl-3">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 Reverse Marquee */}
        <div className="flex overflow-hidden select-none group">
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-4 animate-marquee-reverse group-hover:[animation-play-state:paused]">
            {[...techRow2, ...techRow2, ...techRow2].map((tech, idx) => (
              <div
                key={idx}
                className="shrink-0 flex items-center gap-2 sm:gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-slate-100 text-slate-900 border border-slate-200/90 shadow-xs whitespace-nowrap transition-all duration-200 hover:scale-105 hover:border-blue-500 hover:shadow-md cursor-pointer font-sans"
              >
                <span className="w-2 h-2 rounded-full bg-slate-900 shrink-0" />
                <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wide">{tech.name}</span>
                <span className="hidden sm:inline-block text-[10px] sm:text-xs font-semibold text-slate-500 border-l border-slate-300 pl-2 sm:pl-3">
                  {tech.category}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
