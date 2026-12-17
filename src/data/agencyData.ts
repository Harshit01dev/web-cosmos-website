export type DisciplineId = 'branding' | 'web-app' | 'marketing' | 'video';

export type ServiceChipName =
  | 'Branding & Design'
  | 'Website & App Dev'
  | 'Digital Marketing'
  | 'Content & Video Editing'
  | 'Other';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  discipline: DisciplineId;
  serviceChip: ServiceChipName;
  eyebrow: string;
  summary: string;
  image: string;
  imageAlt: string;
  featuredOnHome: boolean;
  homeColumn?: 'left' | 'right';
  timeline: string;
  deliverables: string[];
  challenge: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  publicUrl?: string;
}

export interface ServiceDiscipline {
  id: DisciplineId;
  name: string;
  chipName: ServiceChipName;
  icon: string;
  subtitle: string;
  deliverables: string[];
}

export interface ClientReview {
  id: string;
  author: string;
  badge: string;
  date: string;
  quote: string;
  avatar?: string;
  rating: number;
}

export interface StudioPrinciple {
  icon: string;
  title: string;
  description: string;
}

export interface AgencyFaqItem {
  id: string;
  question: string;
  answer: string;
  topic: string;
}

export interface ServicePillarDetail {
  id: DisciplineId;
  name: string;
  chipName: ServiceChipName;
  shortTag: string;
  summaryAnswer: string;
  idealFor: string;
  typicalSprint: string;
  capabilities: string[];
}

export const BRAND_ASSETS = {
  logo: '/images/logo.png',
  showreelLandscape: '/images/showreel-landscape.jpg',
  showreelPortrait: '/images/showreel-portrait.jpg',
  studioTeam: '/images/studio-team.jpg',
};

export const SHOWREEL_MEDIA = {
  landscapeYoutubeUrl: 'https://youtu.be/Mg0oC12fEtE?si=CjhA8HRN3M5B6Vs7',
  landscapeEmbedUrl:
    'https://www.youtube.com/embed/Mg0oC12fEtE?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1',
  portraitYoutubeUrl: 'https://youtube.com/shorts/ucJkdhGnIIA?si=zDkncEq6Cuy-Icur',
  portraitEmbedUrl:
    'https://www.youtube.com/embed/ucJkdhGnIIA?autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1',
};

export const TRUST_PARTNERS = [
  'VeloPay',
  'Northstar Labs',
  'Kinetix AI',
  'Aura Commerce',
  'Meridian Health',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'velopay',
    slug: 'velopay-treasury',
    title: 'VeloPay Treasury',
    client: 'VeloPay Inc.',
    discipline: 'web-app',
    serviceChip: 'Website & App Dev',
    eyebrow: 'WEBSITE & APP DEV • +64% DEMO BOOKINGS',
    summary:
      'Re-architected the marketing site and treasury onboarding flow ahead of their Series A announcement.',
    image: '/images/case-velopay.jpg',
    imageAlt: 'VeloPay Treasury web and mobile platform',
    featuredOnHome: true,
    homeColumn: 'left',
    timeline: '5 weeks',
    deliverables: [
      'Next.js Marketing Architecture',
      'Treasury Onboarding Web App',
      'Design Token System',
      'Interactive ROI Calculator',
    ],
    challenge:
      'Enterprise CFO buyers struggled to evaluate VeloPay multi-currency treasury controls before booking a sales call, creating drop-off prior to Series A.',
    outcome:
      'We rebuilt the core marketing site and interactive product tour on a modular Next.js architecture, streamlining qualification into a three-step onboarding flow.',
    metrics: [
      { label: 'Demo bookings', value: '+64%' },
      { label: 'Time to launch', value: '5 wks' },
      { label: 'Lighthouse score', value: '99/100' },
    ],
  },
  {
    id: 'northstar',
    slug: 'northstar-labs',
    title: 'Northstar Labs',
    client: 'Northstar Labs',
    discipline: 'branding',
    serviceChip: 'Branding & Design',
    eyebrow: 'BRANDING & DESIGN • ENTERPRISE REBRAND',
    summary:
      'Unified brand identity, component library, and enterprise sales collateral for a B2B cloud infrastructure leader.',
    image: '/images/case-northstar.jpg',
    imageAlt: 'Northstar Labs brand identity and design system',
    featuredOnHome: true,
    homeColumn: 'right',
    timeline: '6 weeks',
    deliverables: [
      'Brand Strategy & Positioning',
      'Visual Identity & Typography',
      'Multi-Product Figma Library',
      'Series B Investor Deck System',
    ],
    challenge:
      'Three acquired cloud tools operated under fragmented logos, inconsistent documentation UI, and disconnected enterprise pitch materials.',
    outcome:
      'We unified the suite under one architectural design system, delivering production-ready tokens and a reusable Series B executive deck ahead of roadshow.',
    metrics: [
      { label: 'Component parity', value: '100%' },
      { label: 'Design velocity', value: '2.6x' },
      { label: 'Series B closed', value: '$28M' },
    ],
  },
  {
    id: 'aura',
    slug: 'aura-commerce',
    title: 'Aura Commerce',
    client: 'Aura Commerce',
    discipline: 'marketing',
    serviceChip: 'Digital Marketing',
    eyebrow: 'DIGITAL MARKETING • 3.4X PAID ROAS',
    summary:
      'Full-funnel search, paid social, and landing page experimentation scaling quarterly revenue past $4.2M.',
    image: '/images/case-aura.jpg',
    imageAlt: 'Aura Commerce performance marketing dashboard',
    featuredOnHome: true,
    homeColumn: 'left',
    timeline: '12-week sprint',
    deliverables: [
      'Paid Search & Meta Acquisition',
      'Landing Page CRO Matrix',
      'Lifecycle Retention Flows',
      'Attribution Dashboard',
    ],
    challenge:
      'Rising acquisition costs across paid social eroded unit economics while generic product pages failed to convert high-intent search clicks.',
    outcome:
      'Pairing weekly creative sprints with modular CRO landing pages lifted conversion rates across top SKUs and restored profitable scale.',
    metrics: [
      { label: 'Blended paid ROAS', value: '3.4x' },
      { label: 'Quarterly revenue', value: '$4.2M' },
      { label: 'Checkout lift', value: '+38%' },
    ],
  },
  {
    id: 'kinetix',
    slug: 'kinetix-ai',
    title: 'Kinetix AI',
    client: 'Kinetix AI',
    discipline: 'video',
    serviceChip: 'Content & Video Editing',
    eyebrow: 'CONTENT & VIDEO • 1.8M LAUNCH VIEWS',
    summary:
      'Produced the keynote product film, 12 modular social cutdowns, and interactive UI motion explainers.',
    image: '/images/case-kinetix.jpg',
    imageAlt: 'Kinetix AI video editing and launch film production',
    featuredOnHome: true,
    homeColumn: 'right',
    timeline: '4 weeks',
    deliverables: [
      '90s Keynote Launch Film',
      '12 Vertical Social Reels',
      'UI Motion Explainers',
      'Launch Copywriting',
    ],
    challenge:
      'Kinetix needed to communicate complex real-time inference workflows to developer buyers and founders in under 90 seconds on launch day.',
    outcome:
      'We scripted, directed, and edited a precision motion-led launch suite engineered for both keynote stage playback and high-retention vertical feeds.',
    metrics: [
      { label: 'Launch views', value: '1.8M' },
      { label: 'Creative lift', value: '3.0x' },
      { label: 'Assets shipped', value: '16 films' },
    ],
  },
  {
    id: 'meridian',
    slug: 'meridian-health',
    title: 'Meridian Health',
    client: 'Meridian Health Clinics',
    discipline: 'web-app',
    serviceChip: 'Website & App Dev',
    eyebrow: 'WEBSITE & APP DEV • +42% BOOKINGS',
    summary:
      'Cross-platform patient intake web app and accessible clinical portal for 18 regional clinics.',
    image: '/images/showreel-landscape.jpg',
    imageAlt: 'Meridian Health patient portal',
    featuredOnHome: false,
    timeline: '8 weeks',
    deliverables: [
      'WCAG AA Patient Portal',
      'Multi-Clinic Scheduling Engine',
      'Digital Intake Forms',
      'Performance Optimization',
    ],
    challenge:
      'Paper-heavy intake and slow mobile scheduling led to high appointment no-shows across 18 regional clinical locations.',
    outcome:
      'Designed and shipped a fast, accessible patient booking and digital triage portal that integrates cleanly with clinic scheduling operations.',
    metrics: [
      { label: 'Online bookings', value: '+42%' },
      { label: 'Regional clinics', value: '18' },
      { label: 'Intake time', value: '-55%' },
    ],
  },
  {
    id: 'solstice',
    slug: 'solstice-collective',
    title: 'Solstice Collective',
    client: 'Solstice Studio',
    discipline: 'branding',
    serviceChip: 'Branding & Design',
    eyebrow: 'BRANDING & DESIGN • VISUAL SYSTEM',
    summary:
      'Editorial positioning, typography system, and modular web presence launched in four weeks.',
    image: '/images/studio-team.jpg',
    imageAlt: 'Solstice Studio brand sprint',
    featuredOnHome: false,
    timeline: '4 weeks',
    deliverables: [
      'Editorial Brand Positioning',
      'Typography & Grid Rules',
      'Modular Web Flagship',
      'Launch Social Kit',
    ],
    challenge:
      'An architecture and interiors collective needed an elevated editorial identity and portfolio flagship in time for their flagship exhibition.',
    outcome:
      'Delivered a sharp typographic identity and fast-loading digital showcase built around hairline architectural grids.',
    metrics: [
      { label: 'Sprint duration', value: '4 wks' },
      { label: 'Press inquiries', value: '+78%' },
      { label: 'Bounce reduction', value: '-31%' },
    ],
  },
];

export const PAN_INDIA_HUBS: string[] = [
  'Lucknow (Studio HQ)',
  'Delhi NCR',
  'Mumbai',
  'Bengaluru',
  'Hyderabad',
  'Pune',
  'Ahmedabad',
  'Jaipur',
  'Chandigarh',
  'Kolkata',
  'Chennai',
  'Indore',
];

export const SERVICES: ServiceDiscipline[] = [
  {
    id: 'web-app',
    name: 'Website & App Development & Design',
    chipName: 'Website & App Dev',
    icon: 'code',
    subtitle:
      'Conversion-engineered websites, mobile app design & development, UI/UX prototyping, landing pages, and e-commerce builds.',
    deliverables: [
      'Website Design & Development',
      'Mobile App Design (UI/UX)',
      'iOS & Android App Development',
      'High-Converting Landing Pages',
      'E-commerce Websites',
      'React, Next.js & Full-Stack Apps',
      'Headless CMS & Core Web Vitals',
    ],
  },
  {
    id: 'marketing',
    name: 'Performance & Digital Marketing',
    chipName: 'Digital Marketing',
    icon: 'trending_up',
    subtitle:
      'ROI-focused performance marketing, Meta Ads, Google Ads, technical & local SEO, GEO (AI SEO), AEO, and social media marketing.',
    deliverables: [
      'Performance Marketing',
      'Meta Ads (Facebook & Instagram)',
      'Google Ads (Search & YouTube)',
      'SEO (Technical, Local & Pan-India)',
      'GEO (Generative Engine Optimization)',
      'AEO & AI Search Optimization',
      'Social Media Marketing (SMM)',
      'Conversion Rate Optimization (CRO)',
      'Google Business & Marketplace Listings',
    ],
  },
  {
    id: 'branding',
    name: 'Branding & Visual Design',
    chipName: 'Branding & Design',
    icon: 'palette',
    subtitle:
      'Strategic branding, logo design, graphic design, packaging design, merch design, and tactile UI/UX systems.',
    deliverables: [
      'Brand Identity & Positioning',
      'Logo Design',
      'Graphic Design',
      'Packaging Design',
      'Merch Design',
      'UI/UX Design & Systems',
      'Brand Guidelines & Pitch Decks',
    ],
  },
  {
    id: 'video',
    name: 'Video Editing & Motion Production',
    chipName: 'Content & Video Editing',
    icon: 'videocam',
    subtitle:
      'Retention-cut video editing, Instagram Reels, YouTube Shorts, motion graphics, promotional films, and product showcase videos.',
    deliverables: [
      'Commercial Video Editing',
      'Instagram Reels & YouTube Shorts',
      'Motion Graphics & UI Animations',
      'Promotional Videos',
      'Product Showcase Videos',
      'Performance Ad Creatives',
    ],
  },
];

export const SERVICE_PILLARS_DETAIL: ServicePillarDetail[] = [
  {
    id: 'web-app',
    name: 'Website & Mobile App Development & Design',
    chipName: 'Website & App Dev',
    shortTag: 'WEB, MOBILE APPS & E-COMMERCE',
    summaryAnswer:
      'Web Cosmos designs and engineers custom responsive websites, high-converting landing pages, D2C e-commerce storefronts, and iOS/Android mobile applications built for fast load speed and Pan-India scale.',
    idealFor: 'D2C brands, SaaS startups, clinics, real estate & Pan-India service businesses',
    typicalSprint: '2–6 weeks per launch milestone',
    capabilities: [
      'Custom Website Design & Engineering',
      'High-Converting Landing Pages',
      'E-commerce Websites (Shopify, WooCommerce, Custom)',
      'Mobile App UI/UX Design',
      'Cross-Platform & Native Mobile App Development',
      'UI/UX Audits & Design Systems',
      'Core Web Vitals & Technical SEO Readiness',
    ],
  },
  {
    id: 'marketing',
    name: 'Performance Marketing, Meta/Google Ads, SEO, GEO & SMM',
    chipName: 'Digital Marketing',
    shortTag: 'PERFORMANCE ADS, SEO, GEO & SMM',
    summaryAnswer:
      'We run full-funnel acquisition uniting Meta Ads, Google Ads, social media marketing (SMM), local & Pan-India SEO, Answer Engine Optimization (AEO), and Generative Engine Optimization (GEO) with server-side conversion tracking.',
    idealFor: 'Lead-gen businesses, D2C brands, education, healthcare & SaaS teams scaling nationwide',
    typicalSprint: 'Weekly optimization & monthly growth sprints',
    capabilities: [
      'Meta Ads (Facebook & Instagram Prospecting + Retargeting)',
      'Google Ads (Search, Performance Max, Display & YouTube)',
      'Technical, On-Page & Pan-India Local SEO',
      'GEO (Generative Engine Optimization) & AIO Entity Setup',
      'AEO (Featured Snippets & Answer-Ready Architecture)',
      'Social Media Marketing (SMM) & Content Calendars',
      'Search Experience Optimization (SXO) & CRO',
    ],
  },
  {
    id: 'branding',
    name: 'Branding, Graphic, Logo, Packaging & Merch Design',
    chipName: 'Branding & Design',
    shortTag: 'BRANDING, PACKAGING & MERCH',
    summaryAnswer:
      'Our Lucknow design studio crafts distinctive brand identities, memorable logos, print-ready D2C packaging, custom apparel and merchandise graphics, and cohesive social media visual kits.',
    idealFor: 'Consumer D2C labels, FMCG, tech startups & rebranding founders across India',
    typicalSprint: '2–4 weeks for identity + packaging systems',
    capabilities: [
      'Brand Strategy & Naming Architecture',
      'Logo Design & Responsive Mark Systems',
      'Graphic Design (Digital & Print Collateral)',
      'Retail & D2C Packaging Design (Dielines & 3D Mockups)',
      'Custom Merch & Apparel Design',
      'Brand Books & Investor Pitch Decks',
    ],
  },
  {
    id: 'video',
    name: 'Video Editing, Reels, Shorts, Motion Graphics & Product Videos',
    chipName: 'Content & Video Editing',
    shortTag: 'REELS, SHORTS, MOTION & PROMOS',
    summaryAnswer:
      'From hook-driven Instagram Reels and YouTube Shorts to crisp UI motion graphics, brand promotional films, and studio product showcase videos, Web Cosmos edits video assets built to convert.',
    idealFor: 'Founders, D2C product launches, SaaS walkthroughs & paid social ad accounts',
    typicalSprint: '48–72 hr Reel/Short turnaround; 1–2 wks for flagship films',
    capabilities: [
      'Instagram Reels & YouTube Shorts Editing',
      'Promotional Brand & Launch Videos',
      'E-commerce & D2C Product Showcase Videos',
      '2D/3D Motion Graphics & Kinetic Typography',
      'SaaS Product Walkthrough & UI Motion Demos',
      'Performance Video Ad Hooks & Variations',
    ],
  },
];

export const AGENCY_FAQS: AgencyFaqItem[] = [
  {
    id: 'lucknow-pan-india',
    topic: 'LOCATION & COVERAGE',
    question:
      'Where is Web Cosmos located, and do you work with clients outside Lucknow?',
    answer:
      'Web Cosmos is headquartered in Vrindavan Colony, Lucknow, Uttar Pradesh (226002), and serves clients across all of India—including Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Ahmedabad, Jaipur, Chandigarh, Kolkata, and Chennai—alongside global remote teams through async sprints and weekly video reviews.',
  },
  {
    id: 'full-service-scope',
    topic: 'SERVICES OVERVIEW',
    question:
      'What digital services does Web Cosmos provide under one roof?',
    answer:
      'Web Cosmos delivers four integrated service pillars: (1) Website & mobile app design and development (custom websites, UI/UX, high-converting landing pages, and e-commerce builds); (2) Branding, logo design, graphic design, packaging design, and merch design; (3) Performance marketing including Meta Ads, Google Ads, SEO, GEO, AEO, SXO, and social media marketing (SMM); and (4) Video editing for Reels, YouTube Shorts, motion graphics, promotional films, and product showcase videos.',
  },
  {
    id: 'seo-aeo-geo-aio-sxo',
    topic: 'SEARCH & AI VISIBILITY',
    question:
      'How do SEO, AEO, GEO, AIO, and SXO work together for Indian brands?',
    answer:
      'Traditional SEO ranks your pages on Google Search and Maps; AEO structures concise Q&A and FAQ schema for Featured Snippets and People Also Ask; GEO and AIO optimize entity authority, schema.org graphs, and llms.txt files so AI assistants like ChatGPT, Perplexity, and Gemini cite your brand accurately; and SXO aligns page speed, messaging, and UX so organic visitors convert into qualified leads.',
  },
  {
    id: 'landing-ecommerce',
    topic: 'WEB & E-COMMERCE',
    question:
      'Do you build custom e-commerce websites and high-converting landing pages for Pan-India D2C brands?',
    answer:
      'Yes. We design and engineer mobile-first e-commerce storefronts (Shopify, WooCommerce, and custom React/Next.js stacks) and dedicated campaign landing pages wired to UPI/payment gateways, analytics pixels, fast CDN caching, and checkout conversion tracking.',
  },
  {
    id: 'branding-packaging-merch',
    topic: 'BRANDING & PACKAGING',
    question:
      'Can Web Cosmos handle logo design, retail packaging, and merchandise design together?',
    answer:
      'Yes. Our branding team creates cohesive brand guidelines, scalable logo marks, print-ready packaging dielines with realistic mockups, and custom merchandise graphics (apparel, kits, labels, and promotional print) so online visuals and physical unboxing feel unified.',
  },
  {
    id: 'performance-ads',
    topic: 'PERFORMANCE MARKETING',
    question:
      'How do you manage Meta Ads, Google Ads, and Social Media Marketing (SMM) for Pan-India campaigns?',
    answer:
      'We pair audience research and city- or Pan-India geo-targeting with clean conversion tracking across Meta Ads (Facebook and Instagram) and Google Ads (Search, Performance Max, Shopping, and YouTube). Creative variations, landing pages, and SMM content calendars are iterated weekly based on qualified lead cost and ROAS.',
  },
  {
    id: 'video-reels-motion',
    topic: 'VIDEO & MOTION',
    question:
      'What video editing and motion graphics formats can I book with Web Cosmos?',
    answer:
      'You can book vertical Instagram Reels and YouTube Shorts with pacing and kinetic captions, promotional brand commercials, crisp e-commerce product showcase videos, and UI motion graphics or explainer animations for websites, social ads, and launch campaigns.',
  },
  {
    id: 'timeline-onboarding',
    topic: 'PROCESS & SLA',
    question:
      'How quickly can a project start, and what does onboarding look like?',
    answer:
      'Submit a brief via our contact form or WhatsApp and a senior partner responds within 24 hours (Mon–Fri) with a clear scope, sprint timeline, and milestone plan. Landing pages and packaging sprints typically kick off within 3 business days under NDA on request.',
  },
];

export const CORE_VALUES: StudioPrinciple[] = [
  {
    icon: 'lightbulb',
    title: 'Clarity Over Complexity',
    description:
      'Every deliverable has a clear owner, timeline, and measurable business goal—no bloated decks or filler.',
  },
  {
    icon: 'layers',
    title: 'Craft Across Every Touchpoint',
    description:
      'Whether it is a 15-second social reel or a full-stack web app, visual polish and performance move together.',
  },
  {
    icon: 'handshake',
    title: 'Outcome Ownership',
    description:
      'We measure our work by pipeline, conversion lift, and launch velocity—not just design files.',
  },
];

export const WHY_CHOOSE_US: StudioPrinciple[] = [
  {
    icon: 'groups',
    title: 'All 4 Disciplines Under One Roof',
    description:
      'Your brand designer, full-stack engineer, growth marketer, and video editor work in one unified Slack channel.',
  },
  {
    icon: 'speed',
    title: 'Senior-Led Sprint Cadence',
    description:
      'Weekly live demos, async Loom walkthroughs, and predictable 2-week shipping cycles from day one.',
  },
  {
    icon: 'analytics',
    title: 'Transparent Scope & Reporting',
    description:
      'Fixed-scope project milestones or flexible retainers with live attribution and velocity dashboards.',
  },
];

export const CONTACT_EMAIL = 'contact@webcosmos.co.in';

export const GMB_PROFILE = {
  name: 'Web Cosmos',
  rating: '5.0',
  ratingValue: 5.0,
  reviewCount: 9,
  shareUrl: 'https://share.google/BVj41tBfJ7LLY5PGI',
  mapsUrl:
    'https://www.google.com/maps/place/Web+Cosmos/data=!4m2!3m1!1s0x0:0x17379d23a09ab70c?sa=X&ved=1t:2428&ictx=111',
  reviewsUrl:
    'https://www.google.com/maps/place/Web+Cosmos/@26.7810444,80.9593503,17z/data=!4m8!3m7!1s0x399bfb0734126301:0x17379d23a09ab70c!8m2!3d26.7810444!4d80.9593503!9m1!1b1!16s%2Fg%2F11y3110lw9?entry=ttu',
  category: 'Internet marketing service',
  address:
    'Maheshwari Enclave, near Vrindavan 6 Post Office, Vrindavan Yojna-1, Gopeshkunj, Sector 6C, Vrindavan Colony, Lucknow, Uttar Pradesh 226002, India',
  phone: '070074 01458',
  whatsappUrl: 'https://wa.me/918604228870',
} as const;

export const REVIEWS: ClientReview[] = [
  {
    id: 'harshita-singh',
    author: 'Harshita Singh',
    badge: 'Google Review • 5 reviews',
    date: 'a year ago',
    quote:
      'I had an excellent experience working with WEB COSMOS. The team was super chill—professional yet friendly and easy to work with. I needed a website along with backend support for my business, and they handled everything like true pros. Highly recommend them for anyone looking for a reliable and approachable tech partner!',
    avatar:
      'https://lh3.googleusercontent.com/a/ACg8ocJrGOOvoaOGJ_3fHzzfKXWhMFRKibXchrccocy7rPYAUzKoPiM=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'billu-sirohi',
    author: 'billu sirohi',
    badge: 'Google Review • 4 reviews',
    date: 'a year ago',
    quote:
      'My project was delivered before time and folks at Web Cosmos were very helpful in their after sales support as well. Overall a very positive experience.',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXre4qaPQWMtLEebOsvcG26IAmaqkSxTTxKNW5Zz-DFWw-lfAES=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'rajiv-rai',
    author: 'Rajiv Rai',
    badge: 'Google Review • 2 reviews',
    date: 'a year ago',
    quote:
      'I recently worked with WEB COSMOS for my website and some IT support, and honestly — these guys are amazing! Super friendly, always ready to help, and they actually listen to what you need.',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjUye4UI5wrlS1jpYI6dZd6VA9A5rmqgjVT7Su9dsWzYlsYjnY-5qA=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'sarthak-gupta',
    author: 'Sarthak Gupta',
    badge: 'Local Guide • 22 reviews',
    date: 'a year ago',
    quote:
      'Recently I have taken the service from the web Cosmos they are truly amazing and superb they made my work easier and reliable if these guys were not there I never would done my work like this 💗',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXflTIa_uuy1HoF2LCEnb-i1dPwcyuaCERWcBYqRoQMoJrkyEtP=s64-c-rp-mo-ba12-br100',
    rating: 5,
  },
  {
    id: 'hardik-dabral',
    author: 'Hardik Dabral',
    badge: 'Google Review • 4 reviews',
    date: 'a year ago',
    quote:
      'The guys at Web Cosmos delivered on their promise my graphics turned out exactly how I wanted them to be, services are 100% worth the price.',
    avatar:
      'https://lh3.googleusercontent.com/a/ACg8ocLEffX5-15NLe7rGiKFn2amkaa7rBFwSl1royCzDRqx7XVd0g=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'harshit-gururani',
    author: 'harshit gururani',
    badge: 'Google Review • 2 reviews',
    date: 'a year ago',
    quote:
      'Web Cosmos has truly been a lifesaver for me and my business thankyou for helping me get my business online in such short notice.',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjXRt4qgWismIqje8X_wsC75pj9Xg6zUjl0tuwSZwryCFkLr9z9i=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'er-ram',
    author: 'Er. Ram',
    badge: 'Google Review • 4 reviews',
    date: 'a year ago',
    quote: 'Good Services very supportive professionals and given the work on time',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjVPfbwOrhoG_hc1Haub1jWtyhi21A2aOUjr2f110uYLtkptlGkRYQ=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'anurag-kumar',
    author: 'anurag kumar',
    badge: 'Google Review • 3 reviews',
    date: 'a year ago',
    quote: 'Nice services by web cosmos',
    avatar:
      'https://lh3.googleusercontent.com/a/ACg8ocJl4EBhFN1_HFWmLfqzG2a3bde_6mFYiHHJWUiNO41w4TS2nQ=s64-c-rp-mo-br100',
    rating: 5,
  },
  {
    id: 'fentmaxxer',
    author: 'Fentmaxxer',
    badge: 'Google Review • 2 reviews',
    date: '2 years ago',
    quote: '💯💯',
    avatar:
      'https://lh3.googleusercontent.com/a-/ALV-UjX8YMOGP8Ggto1pH6hNM8ssJBGI9Hp2yjSkD_3QxBI1OgOIn58P=s64-c-rp-mo-br100',
    rating: 5,
  },
];

export const PORTFOLIO_FILTERS: { id: 'all' | DisciplineId; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'branding', label: 'Branding & Design' },
  { id: 'web-app', label: 'Website & App Dev' },
  { id: 'marketing', label: 'Digital Marketing' },
  { id: 'video', label: 'Content & Video' },
];

export const INQUIRY_CHIPS: ServiceChipName[] = [
  'Branding & Design',
  'Website & App Dev',
  'Digital Marketing',
  'Content & Video Editing',
  'Other',
];

export const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/web-cosmo',
    external: true,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/webcosmos.co.in?jplx=MXFveHZvZ2duZzVlcQ==',
    external: true,
  },
  {
    label: 'X',
    href: 'https://x.com/webcosmos_co_in',
    external: true,
  },
  {
    label: 'YouTube',
    href: 'https://youtube.com/@webcosmos?si=1qcnzGxBEZgfgTl0',
    external: true,
  },
  {
    label: 'Google Business',
    href: GMB_PROFILE.shareUrl,
    external: true,
  },
];
