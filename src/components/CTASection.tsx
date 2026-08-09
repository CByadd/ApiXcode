import React from 'react';
import { ArrowRight, Mail, Instagram, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './Navbar';

interface CTASectionProps {
  onOpenContactModal: () => void;
  onShowToast: (msg: string) => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenContactModal, onShowToast }) => {
  const handleCopyEmail = () => {
    navigator.clipboard.writeText('apixcodesolutions@gmail.com');
    onShowToast('Email copied to clipboard: apixcodesolutions@gmail.com');
  };

  return (
    <section className="py-20 md:py-24 bg-[#F8FAFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main CTA Panel */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden border border-slate-800">
          
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-blue-400 text-xs font-bold shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>START YOUR PROJECT</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight font-sans uppercase">
                Let’s Build Something Great <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">TOGETHER!</span>
              </h2>

              <p className="text-base text-slate-400 leading-relaxed max-w-xl font-medium">
                We are The Engineers who build modern, fast & responsive websites using React, Java and the MERN Stack. From idea to online – we build, deploy & grow your business!
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenContactModal}
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-extrabold shadow-lg shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition-all group"
                >
                  <span>Schedule Consultation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Right Panel: REACH US AT */}
            <div className="lg:col-span-5 bg-slate-900/90 rounded-2xl p-6 sm:p-8 border border-slate-800/90 shadow-xl space-y-6">
              
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                <span>REACH US AT :</span>
              </h3>

              <div className="space-y-4 text-sm font-sans font-bold">
                
                {/* Email Item */}
                <div
                  onClick={handleCopyEmail}
                  className="flex items-center gap-3.5 group cursor-pointer p-2.5 hover:bg-slate-800/80 rounded-xl transition-all border border-transparent hover:border-slate-700"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-200 group-hover:text-blue-400 group-hover:border-blue-500/50 shrink-0 transition-all">
                    <Mail className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-xs sm:text-sm font-mono tracking-tight break-all">
                    apixcodesolutions@gmail.com
                  </span>
                </div>

                {/* Instagram Item */}
                <a
                  href="https://instagram.com/apixcode"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 group p-2.5 hover:bg-slate-800/80 rounded-xl transition-all border border-transparent hover:border-slate-700"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-200 group-hover:text-blue-400 group-hover:border-blue-500/50 shrink-0 transition-all">
                    <Instagram className="w-4 h-4 stroke-[2]" />
                  </div>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-sm font-mono tracking-tight">
                    @apixcode
                  </span>
                </a>

                {/* WhatsApp Item */}
                <a
                  href="https://wa.me/918825662501"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 group p-2.5 hover:bg-slate-800/80 rounded-xl transition-all border border-transparent hover:border-slate-700"
                >
                  <div className="w-9 h-9 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-200 group-hover:text-blue-400 group-hover:border-blue-500/50 shrink-0 transition-all">
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <span className="text-slate-200 group-hover:text-white transition-colors text-sm font-mono tracking-tight">
                    +91 8825662501
                  </span>
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
