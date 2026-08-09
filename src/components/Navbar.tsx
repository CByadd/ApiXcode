import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles, Layers, Cpu, ShieldCheck, Briefcase, Workflow, MessageSquareQuote } from 'lucide-react';

interface NavbarProps {
  onOpenContactModal: () => void;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

export const Navbar: React.FC<NavbarProps> = ({ onOpenContactModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services', icon: Layers },
    { name: 'Tech Stack', href: '#tech-stack', icon: Cpu },
    { name: 'Why Us', href: '#why-us', icon: ShieldCheck },
    { name: 'Projects', href: '#projects', icon: Briefcase },
    { name: 'Process', href: '#process', icon: Workflow },
    { name: 'Testimonials', href: '#testimonials', icon: MessageSquareQuote },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm shadow-slate-900/5 py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-white border border-slate-800 flex items-center justify-center font-mono font-extrabold text-lg shadow-md shadow-slate-950/10 group-hover:bg-blue-600 group-hover:border-blue-500 transition-all duration-300">
              {"{}"}
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-wider text-slate-900 flex items-center font-sans">
                API<span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">X</span>CODE
              </span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest -mt-1">
                Web Development Services
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1.5 rounded-full border border-slate-200/80 shadow-inner">
            {navLinks.map((link) => {
              const IconComp = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all duration-200 whitespace-nowrap"
                >
                  <IconComp className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            
            {/* WhatsApp Button */}
            <a
              href="https://wa.me/918825662501"
              target="_blank"
              rel="noreferrer"
              title="Chat on WhatsApp"
              className="inline-flex items-center gap-2 h-10 px-5 text-xs font-extrabold text-slate-900 bg-slate-100 hover:bg-slate-200/90 border border-slate-200/90 rounded-full transition-all duration-200 shadow-xs hover:border-blue-500 hover:text-blue-600 shrink-0 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-slate-800 shrink-0" />
              <span>WhatsApp Us</span>
            </a>

            {/* Get Started Button -> Google Form */}
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 text-xs font-extrabold text-white bg-slate-950 hover:bg-blue-600 border border-slate-800 rounded-full transition-all duration-200 shadow-md shadow-slate-950/10 group shrink-0 whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-400 group-hover:text-white transition-colors shrink-0" />
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-slate-700 hover:text-blue-600 rounded-lg hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl">
          <nav className="flex flex-col gap-2 mb-4">
            {navLinks.map((link) => {
              const IconComp = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2.5 text-sm font-bold text-slate-700 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors"
                >
                  <IconComp className="w-4 h-4 text-slate-700" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </nav>
          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
            <a
              href="https://wa.me/918825662501"
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 px-5 text-sm font-extrabold text-slate-900 bg-slate-100 rounded-full text-center flex items-center justify-center gap-2 border border-slate-200"
            >
              <WhatsAppIcon className="w-4 h-4 text-slate-800" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href="https://forms.google.com"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-2.5 px-5 text-sm font-bold text-white bg-slate-950 hover:bg-blue-600 rounded-full text-center shadow-md flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>Get Started</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
