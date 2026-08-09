import React from 'react';
import { Instagram, Mail } from 'lucide-react';
import { WhatsAppIcon } from './Navbar';

interface FooterProps {
  onOpenContactModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenContactModal }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden font-sans">
      {/* Glow Backdrop */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-white font-mono font-extrabold text-sm group-hover:border-blue-500 group-hover:text-blue-400 transition-all">
                {"{}"}
              </div>
              <span className="text-xl font-black tracking-wider text-white">
                API<span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">X</span>CODE
              </span>
            </a>

            <p className="text-sm text-slate-400 max-w-sm leading-relaxed font-medium">
              We are The Engineers who build modern, fast & responsive websites using React, Java and the MERN Stack. From idea to online – we build, deploy & grow your business!
            </p>

            {/* Sleek Modern Monochrome Social Icons */}
            <div className="pt-2 flex items-center gap-3">
              <a
                href="https://instagram.com/apixcode"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram Profile"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-300 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <Instagram className="w-4 h-4 stroke-[2]" />
              </a>
              <a
                href="mailto:apixcodesolutions@gmail.com"
                aria-label="Email Us"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-300 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 stroke-[2]" />
              </a>
              <a
                href="https://wa.me/918825662501"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp Contact"
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 hover:border-blue-500 text-slate-300 hover:text-white flex items-center justify-center transition-all shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column 1: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400 font-medium">
              <li><a href="#services" className="hover:text-white transition-colors">Custom Web Development</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Website Redesign</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">React & MERN Apps</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">API Development</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Domain & Hosting</a></li>
            </ul>
          </div>

          {/* Quick Links Column 2: Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">Company</h4>
            <ul className="space-y-2 text-sm text-slate-400 font-medium">
              <li><a href="#why-us" className="hover:text-white transition-colors">Why Choose Us</a></li>
              <li><a href="#projects" className="hover:text-white transition-colors">Featured Work</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Our Process</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Client Reviews</a></li>
              <li><a href="https://forms.google.com" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition-colors text-left font-bold text-blue-400">Get Started</a></li>
            </ul>
          </div>

          {/* Column 3: Modern Monochrome REACH US AT */}
          <div className="space-y-3">
            <h4 className="text-xs font-black text-white uppercase tracking-wider">REACH US AT :</h4>
            <ul className="space-y-3 text-sm text-slate-300 font-bold font-sans">
              <li className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:border-blue-500 group-hover:text-white transition-all shrink-0">
                  <Mail className="w-3.5 h-3.5 stroke-[2]" />
                </div>
                <a href="mailto:apixcodesolutions@gmail.com" className="hover:text-white transition-colors text-xs font-mono break-all">apixcodesolutions@gmail.com</a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:border-blue-500 group-hover:text-white transition-all shrink-0">
                  <Instagram className="w-3.5 h-3.5 stroke-[2]" />
                </div>
                <a href="https://instagram.com/apixcode" target="_blank" rel="noreferrer" className="hover:text-white transition-colors text-xs font-mono">@apixcode</a>
              </li>
              <li className="flex items-center gap-3 group">
                <div className="w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 group-hover:border-blue-500 group-hover:text-white transition-all shrink-0">
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </div>
                <a href="https://wa.me/918825662501" target="_blank" rel="noreferrer" className="hover:text-white transition-colors text-xs font-mono">+91 8825662501</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} APIXCODE Web Development Services. Fast Delivery • Clean Code • 100% Satisfaction.</p>
          <div className="flex items-center gap-6 font-medium">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
