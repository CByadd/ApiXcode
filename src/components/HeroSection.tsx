import React from 'react';
import { ArrowRight, Sparkles, Code2, CheckCircle2, Zap, Rocket, Compass } from 'lucide-react';
import { CodeUIEditor } from './CodeUIEditor';
import { MatrixGridBackground } from './MatrixGridBackground';

interface HeroSectionProps {
  onOpenContactModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContactModal }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#F8FAFB]">
      
      {/* Interactive Futuristic Matrix Grid Background */}
      <MatrixGridBackground />

      {/* Background Soft Ambient Orbs */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-blue-700 text-xs font-bold shadow-xs backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>React, Java & MERN Stack Engineers</span>
            </div>

            {/* Display Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.15] font-sans uppercase">
              Professional <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 bg-clip-text text-transparent">Web Development</span> Services
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
              We are <strong className="text-slate-900 font-bold">The Engineers</strong> who build modern, fast & responsive websites using <span className="text-blue-600 font-bold">React</span>, <span className="text-indigo-600 font-bold">Java</span> and the <span className="text-cyan-600 font-bold">MERN Stack</span>. From idea to online – we build, deploy & grow your business!
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="https://forms.google.com"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 group"
              >
                <Rocket className="w-4 h-4 text-cyan-300" />
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-slate-700 bg-white/90 border border-slate-200/90 rounded-xl hover:bg-slate-50 transition-all shadow-sm backdrop-blur-md"
              >
                <Compass className="w-4 h-4 text-blue-600" />
                <span>Explore Services</span>
              </a>
            </div>

            {/* Guarantees Bar */}
            <div className="pt-5 border-t border-slate-200/60 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-bold text-slate-600">
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500 fill-current" />
                Fast Delivery
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-blue-600" />
                Clean Code
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                100% Satisfaction
              </span>
            </div>

          </div>

          {/* Right Hero Column */}
          <div className="lg:col-span-6">
            <CodeUIEditor />
          </div>

        </div>
      </div>
    </section>
  );
};
