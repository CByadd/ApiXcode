import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials = [
    {
      id: 1,
      name: 'Alex Vance',
      role: 'CTO at FinPulse Inc.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: 'ApiXcode transformed our legacy monolithic backend into a high-concurrency cloud architecture. Our API latency dropped from 350ms to under 15ms. Absolutely world-class team!',
      company: 'FinPulse SaaS'
    },
    {
      id: 2,
      name: 'Sarah Lin',
      role: 'Head of Product at OmniCommerce',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: 'The team delivered our headless Next.js web application 2 weeks ahead of schedule. Core Web Vitals scores hit 99/100 across the board, driving a 42% lift in conversion rates.',
      company: 'OmniCommerce'
    },
    {
      id: 3,
      name: 'Marcus Brody',
      role: 'Founder at CloudPulse',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      rating: 5,
      content: 'ApiXcode engineered our real-time monitoring suite with incredible code quality. Their communication, sprint transparency, and security standards are unmatched.',
      company: 'CloudPulse AI'
    }
  ];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white border-t border-slate-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 text-blue-600 fill-current" />
            <span>Trusted By Tech Leaders</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-sans">
            What Our Clients <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Say About Us</span>
          </h2>
          <p className="text-base text-slate-600">
            Read how we help founders, CTOs, and product managers ship industry-defining software.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="glass-card rounded-3xl p-8 sm:p-12 shadow-xl relative overflow-hidden border border-slate-200/90">
            
            {/* Quote Icon */}
            <div className="absolute top-6 right-8 text-slate-100 pointer-events-none">
              <Quote className="w-20 h-20 fill-current" />
            </div>

            <div className="relative z-10 space-y-6">
              
              {/* Star Rating */}
              <div className="flex text-amber-400 gap-1">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-lg sm:text-xl font-medium text-slate-800 leading-relaxed italic">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author Details */}
              <div className="flex items-center justify-between pt-6 border-t border-slate-200/70">
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[currentIndex].avatar}
                    alt={testimonials[currentIndex].name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  <div>
                    <h4 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                      {testimonials[currentIndex].name}
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    </h4>
                    <p className="text-xs text-slate-500">{testimonials[currentIndex].role}</p>
                  </div>
                </div>

                <span className="hidden sm:inline-block px-3.5 py-1.5 bg-blue-50 text-blue-700 font-semibold text-xs rounded-full border border-blue-200">
                  {testimonials[currentIndex].company}
                </span>
              </div>

            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 max-w-xs mx-auto">
            <button
              onClick={() => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-all shadow-sm"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-blue-600' : 'w-2.5 bg-slate-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentIndex((prev) => (prev + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full bg-white border border-slate-200 hover:border-blue-500 text-slate-700 hover:text-blue-600 flex items-center justify-center transition-all shadow-sm"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
