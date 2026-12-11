export const profile = {
  name: 'Dilip Santosh Dandi',
  shortName: 'Dilip Dandi',
  monogram: 'DD',
  role: 'Software Developer',
  headline: 'Frontend craft backed by Spring Boot & real product shipping.',
  location: 'Pune, Maharashtra',
  originFrom: 'Solapur',
  originTo: 'Pune',
  experienceYears: '1.5+',
  availability: 'Open to Software Developer & Frontend Developer roles',
  phone: '+91 7666833806',
  email: 'dilipdandi4@gmail.com',
  linkedinHandle: 'dilipdandi',
  linkedinUrl: 'https://www.linkedin.com/in/dilipdandi',
  summary:
    'Frontend-focused Software Developer with 1.5+ years of experience building responsive, SEO-friendly interfaces in React.js, Next.js, JavaScript (ES6+), and Tailwind CSS. I bridge clean UI engineering with Java Spring Boot REST APIs, role-based access control, form validation, and AWS S3 media pipelines—turning messy real-world requirements into maintainable code.',
  humanNote:
    'Outside of shipping React and Spring Boot features in Pune, I speak four languages (English, Hindi, Marathi, Telugu), debug stubborn form schemas until they behave, and care deeply about websites that feel crisp on both a desktop monitor and a mid-range phone.',
  languages: ['English', 'Hindi', 'Marathi', 'Telugu'],
};

export const experience = [
  {
    id: 'golden-leaves',
    role: 'Software Developer',
    company: 'Golden Leaves Technologies Pvt Ltd',
    location: 'Pune, Maharashtra',
    period: 'April 2025 – Present',
    status: 'Current Role',
    overview:
      'Shipping production client web applications end-to-end across React.js, Next.js, Tailwind CSS, and Java Spring Boot APIs.',
    highlights: [
      {
        tag: 'Performance & UI',
        text: 'Build and maintain responsive web applications for client projects using React.js, Next.js, and Tailwind CSS, applying code splitting and image optimization for faster page loads.',
      },
      {
        tag: 'API Integration',
        text: 'Integrate frontend modules with Java Spring Boot REST APIs and validate endpoints using Postman for secure, role-based data operations.',
      },
      {
        tag: 'Admin & AWS S3',
        text: 'Developed role-based admin modules for property, blog, and pillar-page CRUD management, storing and serving optimized media via AWS S3.',
      },
      {
        tag: 'Healthcare AI UI',
        text: 'Built frontend modules for an AI-powered hospital appointment booking system featuring reusable multi-role components, real-time slot availability, and booking confirmation.',
      },
      {
        tag: 'Bug & Validation Fix',
        text: 'Resolved critical vendor onboarding form bugs by fixing payload field mismatches and rewriting client-side validation logic from the ground up.',
      },
      {
        tag: 'Backend Contribution',
        text: 'Contributed Java Spring Boot backend API endpoints supporting core product features.',
      },
    ],
  },
];

export const projects = [
  {
    id: 'where-is-my-bus',
    index: '01',
    category: 'Real-Time Transit Web App',
    title: 'Where Is My Bus',
    subtitle: 'Live Bus Tracking Without Dedicated GPS Hardware',
    stack: ['React.js', 'Java', 'Spring Boot', 'REST APIs', 'Netlify'],
    architecture: ['Phone GPS / Cell Network', 'Spring Boot REST API', 'React Live Client'],
    summary:
      'A mobile-friendly transit tracking app that locates buses using a phone’s GPS or cell network—eliminating the need for expensive on-bus GPS hardware.',
    points: [
      'Built a React.js interface displaying live bus coordinates with mobile-first responsiveness.',
      'Developed Java Spring Boot REST endpoints to ingest and serve location updates reliably.',
      'Deployed the production client live on Netlify with clean cross-device usability.',
    ],
    impact: 'Zero dedicated hardware required',
  },
  {
    id: 'real-estate-platform',
    index: '02',
    category: 'Full-Stack CMS & Public Web',
    title: 'Real Estate Platform',
    subtitle: 'Public Showcase + Role-Based Admin Panel',
    stack: ['Next.js', 'Tailwind CSS', 'Spring Boot', 'AWS S3', 'SEO'],
    architecture: ['Next.js SSR/CSR', 'Spring Boot RBAC', 'AWS S3'],
    summary:
      'A dual-surface real estate platform pairing an SEO-optimized public property website with a multi-role admin panel for properties, blogs, and pillar pages.',
    points: [
      'Implemented separate role-based access levels for admins and content teams managing listings, blogs, and pillar pages.',
      'Optimized Core Web Vitals via route code splitting, Next.js image optimization, and AWS S3 asset delivery.',
      'Connected full CRUD workflows directly to Spring Boot APIs with structured form validation.',
    ],
    impact: 'Role-gated CRUD & fast S3 delivery',
  },
  {
    id: 'hospital-booking-ui',
    index: '03',
    category: 'Production Client System @ Golden Leaves',
    title: 'AI Hospital Appointment System',
    subtitle: 'Multi-Role Scheduling & Real-Time Slot Booking',
    stack: ['React.js', 'Next.js', 'Tailwind CSS', 'Spring Boot', 'Postman'],
    architecture: ['Role-Aware UI', 'Real-Time Slot API', 'Booking Confirmation'],
    summary:
      'Frontend modules crafted for an AI-powered hospital appointment platform, handling distinct patient, staff, and admin flows with real-time slot checks.',
    points: [
      'Engineered reusable UI components adapting across multiple user roles and permissions.',
      'Built real-time appointment slot availability views and instant booking confirmation states.',
      'Verified edge cases and API contracts with Postman against Spring Boot endpoints.',
    ],
    impact: 'Multi-role real-time booking flow',
  },
  {
    id: 'real-estate-single-page',
    index: '04',
    category: 'Interactive Landing Experience',
    title: 'Real Estate Single Page Site',
    subtitle: 'Animated Property Showcase & Inquiry Funnel',
    stack: ['Next.js', 'Tailwind CSS', 'UI Animations', 'Form Validation'],
    architecture: ['Single-Page Scroll', 'Interactive Carousel', 'Validated Lead Form'],
    summary:
      'A high-conversion single-page real estate showcase built with smooth UI motion, a responsive image carousel, and a validated working inquiry form.',
    points: [
      'Crafted a responsive property gallery carousel tuned for touch and desktop navigation.',
      'Added purposeful UI animations and a validated inquiry form wired for lead capture.',
    ],
    impact: 'Smooth UX & working inquiry flow',
  },
];

export const education = [
  {
    level: 'MCA',
    degree: 'Master of Computer Applications',
    institution: 'Dr. J. J. Magdum College of Engineering, Jaysingpur',
    year: '2024',
    score: '63.67%',
    note: 'Postgraduate specialization in software engineering, web architecture, and database systems.',
  },
  {
    level: 'BCA',
    degree: 'Bachelor of Computer Applications',
    institution: 'Mangalvedhekar Institute of Management, Solapur',
    year: '2022',
    score: '76.77%',
    note: 'Undergraduate foundation in programming, data structures, and application development.',
  },
  {
    level: 'HSC',
    degree: 'Higher Secondary Certificate (12th)',
    institution: 'Kuchan Junior College, Solapur',
    year: '2019',
    score: '43.85%',
    note: 'Higher secondary studies in Solapur prior to pursuing computer applications.',
  },
  {
    level: 'SSC',
    degree: 'Secondary School Certificate (10th)',
    institution: 'Shri Nilkantheshwar Prashala, Solapur',
    year: '2017',
    score: '53.40%',
    note: 'Secondary schooling foundation in Solapur.',
  },
];

export const skillGroups = [
  {
    id: 'frontend',
    label: '01 / Frontend Craft',
    title: 'Interfaces & State',
    description:
      'Component systems, SSR/CSR routing, accessible form schemas, and fluid motion.',
    items: [
      'React.js',
      'Next.js',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Redux',
      'Context API',
      'Material UI',
      'Shadcn UI',
      'Bootstrap',
    ],
  },
  {
    id: 'backend',
    label: '02 / Backend & Data',
    title: 'APIs, Storage & CMS',
    description:
      'Designing and integrating predictable REST contracts, relational models, and caching.',
    items: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Redis', 'Strapi CMS'],
  },
  {
    id: 'tools',
    label: '03 / Cloud & Workflow',
    title: 'Shipping & Tooling',
    description:
      'Versioned collaboration, API verification, object storage, and agile delivery.',
    items: ['Git', 'GitHub', 'Postman', 'AWS S3', 'Docker (basic)', 'Agile / Scrum'],
  },
  {
    id: 'concepts',
    label: '04 / Engineering Core',
    title: 'Architecture & Quality',
    description:
      'The invisible details that separate fragile demos from production software.',
    items: [
      'Responsive Design',
      'Single Page Applications',
      'Code Splitting',
      'Performance Optimization',
      'SEO',
      'Form Validation',
      'Role-Based Access',
      'Cross-Browser Compatibility',
    ],
  },
];

export const certifications = [
  {
    title: 'Complete JavaScript Course',
    issuer: 'Jonas Schmedtmann · Udemy',
    focus: 'Deep ES6+, async JS, closures, and browser architecture',
  },
  {
    title: 'React.js: Complete Guide for Frontend Web Development',
    issuer: 'Udemy',
    focus: 'Hooks, state patterns, routing, and scalable SPA design',
  },
  {
    title: 'Java Mastery Intermediate',
    issuer: 'Udemy',
    focus: 'Object-oriented Java, collections, and backend readiness',
  },
  {
    title: 'JavaScript with HTML5 & CSS3',
    issuer: 'Udemy',
    focus: 'Semantic web markup, responsive layouts, and DOM craft',
  },
];
