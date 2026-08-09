import React from 'react';
import {
  Code2,
  RefreshCw,
  Atom,
  Server,
  Layers,
  Globe,
  ShoppingCart,
  UploadCloud,
  Layout,
  Headphones,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

interface BentoServicesProps {
  onOpenContactModal: () => void;
}

export const BentoServices: React.FC<BentoServicesProps> = ({ onOpenContactModal }) => {
  const servicesList = [
    {
      title: 'Custom Website Development',
      description: 'Bespoke, tailored web applications engineered from scratch to meet your exact business needs.',
      icon: Code2,
    },
    {
      title: 'Website Redesign',
      description: 'Revamp legacy websites into modern, sleek, fast, and high-converting modern platforms.',
      icon: RefreshCw,
    },
    {
      title: 'React Website Development',
      description: 'Single-page applications and dynamic interactive interfaces powered by React and modern hooks.',
      icon: Atom,
    },
    {
      title: 'API Development',
      description: 'Robust, secure RESTful & GraphQL microservices and database integration for mobile & web backends.',
      icon: Server,
    },
    {
      title: 'MERN Stack Applications',
      description: 'Full-stack development utilizing MongoDB, Express.js, React, and Node.js for ultimate scalability.',
      icon: Layers,
    },
    {
      title: 'Domain & Hosting',
      description: 'Domain registration, DNS setup, SSL certificates, and high-speed hosting configuration.',
      icon: Globe,
    },
    {
      title: 'E-Commerce Solutions',
      description: 'Online store development, shopping carts, secure payment gateways (Stripe/PayPal), and inventory systems.',
      icon: ShoppingCart,
    },
    {
      title: 'Website Deployment',
      description: 'Seamless cloud deployment to AWS, Vercel, Netlify, or VPS with automated CI/CD pipelines.',
      icon: UploadCloud,
    },
    {
      title: 'Landing Page Design',
      description: 'High-converting, pixel-perfect, mobile-responsive landing pages optimized for marketing campaigns.',
      icon: Layout,
    },
    {
      title: 'Maintenance & Support',
      description: '24/7 technical assistance, security audits, bug fixes, performance tuning, and updates.',
      icon: Headphones,
    }
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-[#F8FAFB] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950 text-white text-xs font-bold shadow-sm">
            <Zap className="w-3.5 h-3.5 text-blue-400 fill-current" />
            <span>OUR CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight font-sans uppercase">
            OUR <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">SERVICES</span>
          </h2>
          <p className="text-base text-slate-600 leading-relaxed font-medium">
            From design to development, deployment and maintenance — we provide complete end-to-end web engineering solutions.
          </p>
        </div>

        {/* Bento Services Grid with Centered 10th Card */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {servicesList.map((service, idx) => {
            const IconComponent = service.icon;
            const isLastCard = idx === servicesList.length - 1;
            return (
              <div
                key={idx}
                onClick={onOpenContactModal}
                className={`glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col justify-between h-full min-h-[250px] group relative cursor-pointer border border-slate-200/90 shadow-sm ${
                  isLastCard ? 'lg:col-start-2' : ''
                }`}
              >
                <div className="space-y-3">
                  {/* Sleek Icon Container */}
                  <div className="w-12 h-12 rounded-2xl bg-slate-950 text-white flex items-center justify-center shadow-md shadow-slate-950/10 group-hover:bg-blue-600 group-hover:scale-105 transition-all duration-300">
                    <IconComponent className="w-6 h-6 stroke-[2]" />
                  </div>

                  <h3 className="text-base font-extrabold text-slate-900 uppercase tracking-wide">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {service.description}
                  </p>
                </div>

                {/* Footer Action */}
                <div className="pt-4 mt-6 border-t border-slate-200/80 flex items-center justify-between text-xs font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 bg-slate-950 text-white rounded-2xl p-5 sm:p-6 text-center shadow-xl border border-slate-800 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm font-extrabold tracking-wide">
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-blue-400 fill-current" />
            Fast Delivery
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center gap-2">
            <Code2 className="w-4 h-4 text-blue-400" />
            Clean Code
          </span>
          <span className="hidden sm:inline text-slate-700">•</span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400" />
            100% Satisfaction
          </span>
        </div>

      </div>
    </section>
  );
};
