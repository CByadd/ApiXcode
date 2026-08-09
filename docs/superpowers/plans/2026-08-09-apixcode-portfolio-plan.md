# ApiXcode Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a highly professional, modern, responsive portfolio website for ApiXcode software & web development company using React, Vite, Tailwind CSS, and Lucide icons.

**Architecture:** A modular React single-page application using Tailwind CSS for responsive styling, custom glassmorphic utilities, Lucide React icons, and custom interactive widgets (IDE Code editor preview, Bento grid service cards, infinite tech marquee, category project filter & modals, testimonials slider, contact toast & modal).

**Tech Stack:** React 18, Vite, Tailwind CSS, PostCSS, Autoprefixer, Lucide React, clsx, tailwind-merge.

## Global Constraints
- Target directory: `x:\StackXX\ApiXcode\ApiXcode Portfolio`
- Light theme background: `#F8FAFB` / `#F1F5F9`
- Primary accents: Indigo (`#4F46E5`), Deep Blue (`#2563EB`), Sky Cyan (`#06B6D4`)
- Typography: Inter / Plus Jakarta Sans sans-serif
- Responsive design for Mobile, Tablet, and Desktop break points (`sm:`, `md:`, `lg:`, `xl:`)

---

### Task 1: Scaffold Vite + React Project with Tailwind CSS & Lucide Icons

**Files:**
- Create: `package.json`, `vite.config.ts`, `tailwind.config.js`, `postcss.config.js`, `index.html`, `src/main.tsx`, `src/index.css`

**Interfaces:**
- Consumes: Node.js & npm packages.
- Produces: Runnable Vite React project with Tailwind CSS setup.

- [ ] **Step 1: Create package.json with dependencies**

Create `package.json` with React, Vite, Tailwind CSS, Autoprefixer, PostCSS, Lucide React, clsx, and tailwind-merge.

- [ ] **Step 2: Configure Vite, Tailwind CSS, and PostCSS**

Create `vite.config.ts`, `tailwind.config.js`, and `postcss.config.js` configuring custom theme colors (`slate-50`, `blue-600`, `indigo-600`, `cyan-500`), glassmorphic backdrop-blur utilities, custom animations, and keyframes.

- [ ] **Step 3: Create HTML entry point & index.css**

Create `index.html` with proper title "ApiXcode | Next-Gen Software & Web Development Agency" and Google Fonts (Inter, Plus Jakarta Sans). Create `src/index.css` with `@tailwind base; @tailwind components; @tailwind utilities;` and custom smooth scrolling & glass utility classes.

- [ ] **Step 4: Verify build setup**

Run `npm install` and verify Vite dependencies install cleanly.

---

### Task 2: Design System & Root Layout Setup (`Navbar.tsx` & `Footer.tsx`)

**Files:**
- Create: `src/components/Navbar.tsx`, `src/components/Footer.tsx`, `src/App.tsx`

**Interfaces:**
- Consumes: Tailwind styles & Lucide React icons (`Code2`, `Menu`, `X`, `ArrowRight`, `Github`, `Linkedin`, `Twitter`, `Mail`, `Phone`, `MessageSquare`).
- Produces: Navigation header, smooth anchor link scrolling, mobile drawer, and footer component.

- [ ] **Step 1: Build `Navbar.tsx`**

Create sticky glassmorphic navigation header with ApiXcode logo, navigation links (`Services`, `Tech Stack`, `Why Us`, `Projects`, `Process`, `Testimonials`), action buttons ("Get Started", "Schedule Call"), and mobile responsive toggle drawer.

- [ ] **Step 2: Build `Footer.tsx`**

Create clean multi-column footer with brand summary, quick links, contact info (Email, WhatsApp, Location), social icons, and copyright details.

- [ ] **Step 3: Update `App.tsx` shell**

Assemble `Navbar`, layout wrapper, and `Footer` in `src/App.tsx`.

---

### Task 3: Hero Section & Interactive Code Editor (`HeroSection.tsx` & `CodeUIEditor.tsx`)

**Files:**
- Create: `src/components/HeroSection.tsx`, `src/components/CodeUIEditor.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Lucide React icons (`Play`, `Terminal`, `CheckCircle2`, `Zap`, `Sparkles`, `ArrowRight`).
- Produces: Animated Hero layout with interactive IDE Code Editor mockup with active snippet state and simulated API response generator.

- [ ] **Step 1: Create `CodeUIEditor.tsx`**

Build an IDE window mockup with tab switching (`WebEngine.tsx`, `SaaSBackend.ts`, `CloudAPI.py`), line numbers, syntax highlighting, active "Run API Request" button that triggers simulated dynamic execution, and floating glassmorphic performance badges.

- [ ] **Step 2: Create `HeroSection.tsx`**

Build hero section with bold headline "We Build Scalable Digital Products", agency pill tag, service subtext, CTAs ("Get Started", "View Work"), client trust stats, and right side IDE showcase.

- [ ] **Step 3: Wire Hero into `App.tsx`**

Import and place `HeroSection` into `App.tsx`.

---

### Task 4: Bento Grid Services Section (`BentoServices.tsx`)

**Files:**
- Create: `src/components/BentoServices.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Lucide icons (`Globe`, `Layout`, `Server`, `Figma`, `Cloud`, `ArrowUpRight`).
- Produces: Asymmetric 5-card Bento Grid layout for Services with interactive micro-previews.

- [ ] **Step 1: Create `BentoServices.tsx`**

Build 5 Bento cards:
1. Web Development (Featured large card with web UI preview widget)
2. SaaS Development (Card with analytics dashboard mini chart)
3. API & Backend Systems (Card with REST/GraphQL code tag pill)
4. UI/UX Design (Card with interactive color swatch & layout wireframe)
5. Cloud & Deployment (Card with AWS/Vercel server health readout)

- [ ] **Step 2: Wire BentoServices into `App.tsx`**

Import and add `BentoServices` to `App.tsx`.

---

### Task 5: Infinite Tech Stack Marquee (`TechStackMarquee.tsx`)

**Files:**
- Create: `src/components/TechStackMarquee.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Tech stack badge data & icons.
- Produces: Smooth infinite horizontal scrolling marquee with hover pause.

- [ ] **Step 1: Create `TechStackMarquee.tsx`**

Build continuous scrolling dual marquee featuring React, Next.js, Node.js, TypeScript, Python, Tailwind CSS, PostgreSQL, MongoDB, AWS, Docker, GraphQL, Redis, Vercel.

- [ ] **Step 2: Wire TechStackMarquee into `App.tsx`**

Import and add `TechStackMarquee` to `App.tsx`.

---

### Task 6: Feature & Value Bento Grid (`ValueBento.tsx`)

**Files:**
- Create: `src/components/ValueBento.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Value metrics data & Lucide icons (`Zap`, `Code`, `Cpu`, `ShieldCheck`).
- Produces: 4 Bento Cards showcasing company strengths (Performance, Clean Code, Scalable Architecture, Security).

- [ ] **Step 1: Create `ValueBento.tsx`**

Build 4 value proposition cards with live interactive sub-components (interactive benchmark counter, code quality metric widget, node connection map, security status badge).

- [ ] **Step 2: Wire ValueBento into `App.tsx`**

Import and add `ValueBento` to `App.tsx`.

---

### Task 7: Interactive Projects Showcase & Details Modal (`ProjectsShowcase.tsx` & `ProjectModal.tsx`)

**Files:**
- Create: `src/components/ProjectsShowcase.tsx`, `src/components/ProjectModal.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Project data array (FinPulse, CloudPulse, OmniCommerce, HealthSync).
- Produces: Category filter tabs, project cards with hover zoom & overlay, and detail popup modal.

- [ ] **Step 1: Create `ProjectModal.tsx`**

Build popup modal displaying selected project details, client problem statement, tech stack badges, key performance results, and view live demo button.

- [ ] **Step 2: Create `ProjectsShowcase.tsx`**

Build category filter (`All`, `SaaS`, `Dashboard`, `Mobile App`), project card grid, hover overlays, and modal state trigger.

- [ ] **Step 3: Wire ProjectsShowcase into `App.tsx`**

Import and add `ProjectsShowcase` to `App.tsx`.

---

### Task 8: Process Timeline & Testimonials Carousel (`ProcessTimeline.tsx` & `TestimonialsCarousel.tsx`)

**Files:**
- Create: `src/components/ProcessTimeline.tsx`, `src/components/TestimonialsCarousel.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Testimonial reviews data & Lucide icons (`Star`, `ChevronLeft`, `ChevronRight`, `Quote`).
- Produces: 4-step minimal timeline UI and auto-sliding client review carousel.

- [ ] **Step 1: Create `ProcessTimeline.tsx`**

Build step-by-step workflow (01 Discovery, 02 UI/UX, 03 Agile Dev, 04 Launch) with active progress indicators.

- [ ] **Step 2: Create `TestimonialsCarousel.tsx`**

Build auto-sliding testimonial card slider with avatar, verified badge, company name, star rating, dot indicators, and play/pause on hover.

- [ ] **Step 3: Wire components into `App.tsx`**

Import and add `ProcessTimeline` and `TestimonialsCarousel` to `App.tsx`.

---

### Task 9: CTA Section & Contact Quote Modal (`CTASection.tsx`, `ContactModal.tsx`, `Toast.tsx`)

**Files:**
- Create: `src/components/CTASection.tsx`, `src/components/ContactModal.tsx`, `src/components/Toast.tsx`
- Modify: `src/App.tsx`

**Interfaces:**
- Consumes: Toast state & modal state handlers.
- Produces: Call-to-action banner, direct WhatsApp button, copy email action with toast notification, and quote inquiry modal form.

- [ ] **Step 1: Create `Toast.tsx`**

Build fixed bottom-right floating toast notification component for user feedback ("Email copied to clipboard!", "Inquiry sent successfully!").

- [ ] **Step 2: Create `ContactModal.tsx`**

Build contact form popup with inputs (Name, Email, Project Type, Budget Range, Project Details), validation, and submission feedback.

- [ ] **Step 3: Create `CTASection.tsx`**

Build main gradient CTA section with "Let's Build Something Great Together" headline, action buttons ("Get Started", "WhatsApp Us", "Copy Email"), and modal triggers.

- [ ] **Step 4: Wire CTASection into `App.tsx`**

Import and integrate CTASection, Toast, and ContactModal in `App.tsx`.

---

### Task 10: Verification, Build Audit & Responsive Testing

**Files:**
- Modify: `src/App.tsx`, `src/index.css`

**Interfaces:**
- Consumes: Built React application.
- Produces: Verified production build (`npm run build`), zero console warnings, clean mobile & desktop layout.

- [ ] **Step 1: Test dev server**

Launch `npm run dev` and verify all sections render smoothly, interactive tabs work, modals open/close, carousel slides, and toast displays.

- [ ] **Step 2: Run production build check**

Execute `npm run build` to verify TypeScript types and Tailwind CSS output compile with zero errors.
