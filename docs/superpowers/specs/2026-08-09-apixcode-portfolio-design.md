# ApiXcode Portfolio Website Design Specification

## Overview
A modern, responsive portfolio website for **ApiXcode**, a software and web development company. The application is built with React, Vite, Tailwind CSS, and Lucide React icons, featuring a premium light theme inspired by Stripe, Vercel, Linear, and Framer.

## Key Design Principles
- **Theme Palette**:
  - Background Base: `#F8FAFB` / `#F1F5F9`
  - Cards & Glass: Translucent white (`bg-white/80 backdrop-blur-md`) with soft slate borders (`border-slate-200/80`)
  - Primary Accent: Deep Blue (`#2563EB`) & Indigo (`#4F46E5`)
  - Secondary Accent: Sky Cyan (`#06B6D4`)
  - Typography: Dark Slate (`#0F172A`) titles and Slate (`#475569`) subtext
- **Layout Architecture**: Bento Grid system for services and value propositions.
- **Interactivity**: Dynamic IDE Code Showcase, interactive project filtering and modals, auto-sliding testimonials, copy-to-clipboard toast notifications, responsive mobile drawer.

## Component Breakdown

### 1. Header & Navigation (`Navbar.tsx`)
- Sticky glassmorphic navbar with blur backdrop.
- Logo badge for ApiXcode with gradient mark.
- Navigation links (`Services`, `Tech Stack`, `Value`, `Projects`, `Process`, `Testimonials`).
- Action CTAs: `Schedule Call` and `Get Started`.
- Mobile responsive hamburger menu drawer.

### 2. Hero Section (`HeroSection.tsx` & `CodeUIEditor.tsx`)
- Headline: "We Build Scalable Digital Products".
- Animated pill tag: "Next-Gen SaaS & Web Agency".
- Subtext: "We craft high-performance web applications, enterprise SaaS platforms, and high-concurrency APIs engineered for scale and speed."
- CTAs: "Get Started" (opens contact modal) & "View Work" (scrolls to projects).
- Right visual: Interactive IDE Code Showcase with tab switching (`WebEngine.tsx`, `SaaSBackend.ts`, `CloudAPI.py`), simulated API execution, live latency readout, and floating performance badges (100 Lighthouse score).

### 3. Bento Grid Services (`BentoServices.tsx`)
- Responsive Bento layout with 5 service cards:
  1. **Web Development**: Next.js & React web applications with responsive preview widget.
  2. **SaaS Development**: Scalable multi-tenant platforms, auth, and analytics dashboard preview.
  3. **API & Backend Systems**: RESTful & GraphQL microservices, database schemas.
  4. **UI/UX Design**: Figma design systems, wireframes, and design components.
  5. **Cloud & Deployment**: AWS/Vercel DevOps, CI/CD pipelines, Docker containerization.
- Hover lift animations and subtle glowing blue-cyan borders.

### 4. Tech Stack Showcase (`TechStackMarquee.tsx`)
- Infinite dual-line scrolling marquee with hover pause effect.
- Badges: React, Next.js, Node.js, TypeScript, Python, Tailwind CSS, PostgreSQL, MongoDB, AWS, Docker, GraphQL, Redis, Vercel.

### 5. Feature & Value Bento (`ValueBento.tsx`)
- Four key value cards:
  - **Fast Performance**: Sub-second load times & live benchmark widget.
  - **Clean Code**: Modular, maintainable architecture and unit test coverage.
  - **Scalable Architecture**: Microservices ready for high throughput.
  - **Security Focused**: Encryption, OAuth2/JWT, and OWASP compliance.

### 6. Projects Showcase & Details Modal (`ProjectsShowcase.tsx` & `ProjectModal.tsx`)
- Category filter buttons: `All`, `SaaS Apps`, `Dashboards`, `Mobile & Web`.
- Featured Project Cards:
  - *FinPulse*: Next-Gen Financial Analytics SaaS Platform
  - *CloudPulse*: AI-Powered Infrastructure Monitoring Suite
  - *OmniCommerce*: Enterprise Headless E-Commerce Engine
  - *HealthSync*: Telehealth Mobile & Web App
- Detailed popup modal showing project specs, key metrics, and technology pills.

### 7. Process Timeline (`ProcessTimeline.tsx`)
- Minimal 4-step linear timeline:
  `01. Discovery & Strategy` → `02. UI/UX & Architecture` → `03. Agile Development` → `04. Launch & Optimization`.

### 8. Testimonials Carousel (`TestimonialsCarousel.tsx`)
- Card carousel featuring client reviews, founder titles, company logos, and 5-star ratings.
- Automatic sliding with pause on hover and dot navigation controls.

### 9. CTA Section & Contact Modal (`CTASection.tsx` & `ContactModal.tsx`)
- Soft gradient callout container: "Let's Build Something Great Together".
- Buttons: "Book a Consultation", "Chat on WhatsApp", and "Send Email" (with toast notification).
- Interactive Quote/Contact form modal with form validation and success message.

### 10. Footer (`Footer.tsx`)
- Multi-column layout with brand description, navigation quick links, contact info (Email, WhatsApp, Location), social links, and copyright notice.

## Verification Plan
- Build and launch via Vite dev server.
- Verify zero console errors, responsive layout across viewport sizes (mobile, tablet, desktop).
- Test interactive tabs, modals, copy toast, filtering, and animations.
