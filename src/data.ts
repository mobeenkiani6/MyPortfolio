// All site copy lives here. Sourced from the CV (Dec 2026) and the
// public READMEs on github.com/mobeenkiani6.

import lbfShot from './components/LBF.jpeg';
import travelShot from './components/p1.jpg';
import airplaneShot from './components/p2.jpg';
import subShot from './components/sub.jpeg';
import mediShot from './components/medi.jpeg';
import motoShot from './components/moto.jpeg';
import inventoryShot from './components/inventory.jpeg';

export const profile = {
  name: 'Muhammad Mobeen Zaheer',
  shortName: 'Mobeen Zaheer',
  role: 'Full stack developer',
  location: 'Islamabad, Pakistan',
  email: 'zaheerkiani47@gmail.com',
  github: 'https://github.com/mobeenkiani6',
  linkedin: 'https://www.linkedin.com/in/muhammad-mobeen-zaheer-kiani-7501a8266',
  resume: '/Mobeen-Zaheer-CV.pdf',
};

export type Category = 'AI systems' | 'Business systems' | 'Full stack' | 'Web apps';

export type Cover = 'pipeline' | 'kds' | 'checkout' | 'browser' | 'scraper';

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  points?: string[];
  stack: string[];
  category: Category;
  repo?: string;
  image?: string;
  cover?: Cover;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: 'eventsphere',
    title: 'EventSphere AI',
    tagline: 'Autonomous event discovery engine',
    description:
      'Six AI agents that read news sites and RSS feeds, pull out real-world events across sports, politics, technology and defence, and store them as clean, verified records.',
    points: [
      'LangGraph pipeline with agents for query planning, crawling, RSS parsing, LLM extraction, deduplication and persistence',
      'Two-phase run: instant RSS discovery first, deeper multi-threaded crawling second',
      'Key rotation with backoff and model failover across Groq and Tavily to survive rate limits and cut token spend',
      'React 18 dashboard for filtering, monitoring and run status',
    ],
    stack: ['Python', 'LangGraph', 'FastAPI', 'Groq Llama 3', 'Tavily', 'React 18', 'Tailwind'],
    category: 'AI systems',
    repo: 'https://github.com/mobeenkiani6/EventSphere-AI',
    cover: 'pipeline',
    featured: true,
  },
  {
    id: 'restaurant-pos',
    title: 'Restaurant POS',
    tagline: 'Dine-in, takeaway and delivery in one system',
    description:
      'Order management for restaurants with table control, a live kitchen display and a rider module that keeps kitchen, counter and delivery in sync.',
    points: [
      'Kitchen display system with real-time order updates and modification handling',
      'Rider assignment, tracking and status sync for deliveries',
      'Role-based REST APIs on Flask and FastAPI, PostgreSQL, fully containerised with Docker',
    ],
    stack: ['TypeScript', 'Python', 'Flask', 'FastAPI', 'PostgreSQL', 'Docker'],
    category: 'Business systems',
    cover: 'kds',
    featured: true,
  },
  {
    id: 'retail-pos',
    title: 'Retail Store POS',
    tagline: 'Checkout, stock and back office for retail',
    description:
      'A full point of sale for shops: barcode checkout, pack-size SKUs, per-SKU inventory with low-stock alerts, customer loyalty, reports and a separate admin panel per branch.',
    points: [
      'Fast product grid with barcode scanning, discounts, split payments, receipts and returns',
      'Inventory movements, adjustments and low-stock alerts per SKU',
      'Admin SPA for users, roles, suppliers and branch provisioning; optional Tauri desktop build',
    ],
    stack: ['React 19', 'TypeScript', 'Zustand', 'Flask', 'Socket.IO', 'PostgreSQL', 'Tauri'],
    category: 'Business systems',
    repo: 'https://github.com/mobeenkiani6/Retail_POS',
    cover: 'checkout',
    featured: true,
  },
  {
    id: 'lostbutfound',
    title: 'LostButFound',
    tagline: 'Campus lost and found with proof-based claims',
    description:
      'Students post lost or found items with photos and details; owners submit evidence and finders approve or reject each claim. Admins moderate everything.',
    points: [
      'Express and Node REST APIs for users, posts, claims and admin actions',
      'Image upload with structured metadata for category, location and date',
      'Claim verification flow with role-based access for students and admins',
    ],
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    category: 'Full stack',
    repo: 'https://github.com/mobeenkiani6/LostButFound',
    image: lbfShot,
    featured: true,
  },
  {
    id: 'small-web',
    title: 'Small Web',
    tagline: 'A browser for a tiny web of its own',
    description:
      'A seeded web of one-page sites in MongoDB and a Next.js browser to read them, with an address bar, back and forward with page restore, history, full-text search and publishing.',
    stack: ['Next.js', 'NestJS', 'MongoDB', 'TypeScript', 'Docker'],
    category: 'Web apps',
    repo: 'https://github.com/mobeenkiani6/small-web',
    cover: 'browser',
  },
  {
    id: 'screentask',
    title: 'ScreenTask',
    tagline: 'Hacker News scraper and live dashboard',
    description:
      'Scrapes the top Hacker News stories every ten minutes, stores them in SQLite and serves them to a Next.js dashboard that refreshes itself.',
    stack: ['Bun', 'Elysia', 'Cheerio', 'SQLite', 'Next.js 16'],
    category: 'Full stack',
    repo: 'https://github.com/mobeenkiani6/ScreenTask',
    cover: 'scraper',
  },
  {
    id: 'travel-craft',
    title: 'Travel Craft',
    tagline: 'AI trip planner with a travel chatbot',
    description:
      'Builds day-by-day itineraries with DeepSeek and Llama models, maps them with Mapbox and answers travel questions in a chat assistant.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Mapbox'],
    category: 'AI systems',
    repo: 'https://github.com/mobeenkiani6/Travel-Craft',
    image: travelShot,
  },
  {
    id: 'airplane',
    title: 'Airplane Management System',
    tagline: 'Flight booking for passengers, staff and admins',
    description:
      'Role-based flight booking: passengers book and view schedules, staff and admins manage flights and passenger records from their own panels.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    category: 'Business systems',
    repo: 'https://github.com/mobeenkiani6/Airplane-Management-System',
    image: airplaneShot,
  },
  {
    id: 'medi-bridge',
    title: 'Medi-Bridge',
    tagline: 'Emergency blood and medicine coordination',
    description:
      'Connects donors, hospitals and blood banks, tracks blood and medicine stock and broadcasts shortage alerts in real time.',
    stack: ['React', 'Node.js', 'Socket.io', 'MongoDB'],
    category: 'Full stack',
    image: mediShot,
  },
  {
    id: 'sub-tracker',
    title: 'SubTracker',
    tagline: 'Subscription spend dashboard',
    description:
      'Tracks recurring subscriptions, upcoming renewals and monthly spend, with charts and categories for a clear picture of where money goes.',
    stack: ['React', 'Node.js', 'Chart.js', 'MongoDB'],
    category: 'Web apps',
    repo: 'https://github.com/mobeenkiani6/Sub-Tracker',
    image: subShot,
  },
  {
    id: 'inventory',
    title: 'Inventory Management',
    tagline: 'Stock, sales and locations for small business',
    description:
      'A dashboard for tracking products, stock levels, sales and purchasing across locations in real time.',
    stack: ['React', 'Redux', 'Node.js', 'MongoDB', 'Material UI'],
    category: 'Business systems',
    repo: 'https://github.com/mobeenkiani6/Inventory-Management-System-React',
    image: inventoryShot,
  },
  {
    id: 'motohub',
    title: 'MotoHub',
    tagline: 'E-commerce for a bike showroom',
    description:
      'Full stack storefront where customers browse, buy and sell bikes and spare parts, with secure auth and an admin back end.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'Web apps',
    repo: 'https://github.com/mobeenkiani6/Bike-ShowRoom',
    image: motoShot,
  },
];

export const categories: ('All' | Category)[] = ['All', 'AI systems', 'Business systems', 'Full stack', 'Web apps'];

export const stats = [
  { value: 3, suffix: '+', label: 'years building for clients' },
  { value: projects.length, suffix: '', label: 'projects shipped' },
  { value: 6, suffix: '', label: 'agents in my largest AI pipeline' },
  { value: 2, suffix: '', label: 'POS systems built end to end' },
];

export const services = [
  {
    title: 'AI agents and automation',
    body: 'Multi-agent pipelines that search, extract, clean and store data for you. LangGraph, FastAPI, Groq and structured LLM output, with the retries and rate-limit handling production needs.',
    tags: ['LangGraph', 'FastAPI', 'LLM extraction'],
  },
  {
    title: 'Full stack web apps',
    body: 'From database schema to the last hover state. Next.js or React in front, Node, Express or FastAPI behind, with auth and roles done properly.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'PostgreSQL'],
  },
  {
    title: 'POS and business systems',
    body: 'Point of sale, inventory, booking and order management that staff can run all day without thinking about it.',
    tags: ['Real-time', 'RBAC', 'Docker'],
  },
  {
    title: 'Dashboards and admin panels',
    body: 'Clear, fast interfaces for monitoring and managing data, with filters, charts and live updates.',
    tags: ['React', 'Charts', 'WebSockets'],
  },
];

export const experience = [
  {
    role: 'Agentic AI Developer Intern',
    org: 'CENTECH NESCOM',
    place: 'Islamabad',
    period: 'Jul 2026 to Aug 2026',
    points: [
      'Built EventSphere AI, an autonomous multi-agent engine that finds and extracts real-world events from web and RSS sources.',
      'Wrote agents for search planning, source discovery, extraction, deduplication and persistence with LangGraph, FastAPI and Python.',
      'Applied LLM structured extraction for title, date, venue, category and subcategory from unstructured news.',
      'Shipped a real-time React 18 dashboard and cut cost, latency and rate-limit failures by optimising model and API usage.',
    ],
  },
  {
    role: 'Full Stack Developer',
    org: 'Freelance',
    place: 'Remote',
    period: 'Jan 2023 to now',
    points: [
      'Build full stack web applications with Next.js, React, Node.js and MongoDB.',
      'Developed an AI trip planner with a chatbot and maps integration.',
      'Implement secure role-based authentication and access control.',
      'Integrate third-party APIs and keep apps fast, responsive and cross-browser.',
    ],
  },
  {
    role: 'Front-End Developer',
    org: 'Freelance',
    place: 'Remote',
    period: 'Sep 2023 to now',
    points: [
      'Design responsive interfaces with HTML, CSS, JavaScript and React.',
      'Build reusable components and interactive layouts.',
      'Turn client requirements into clean, usable designs and refine them with clients until they ship.',
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: 'Front end', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Back end', items: ['Node.js', 'Express', 'NestJS', 'FastAPI', 'Flask', 'Bun'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'SQL', 'SQLite'] },
  { group: 'AI', items: ['LangGraph', 'Groq', 'Tavily', 'LLM extraction', 'Cursor', 'Claude Code'] },
  { group: 'Tools', items: ['Docker', 'Git', 'GitHub', 'Postman'] },
  { group: 'Languages', items: ['JavaScript', 'TypeScript', 'Python', 'C++'] },
];

export const marquee = [
  'React', 'Next.js', 'TypeScript', 'Node.js', 'FastAPI', 'LangGraph', 'PostgreSQL', 'MongoDB',
  'Docker', 'Tailwind CSS', 'Flask', 'NestJS', 'Socket.IO', 'Groq',
];

export const education = [
  { school: 'Institute of Space Technology, Islamabad', detail: 'Bachelor of Computer Science', period: 'Sep 2023 to now' },
  { school: 'Punjab College of Science and Technology', detail: 'Intermediate, Computer Science', period: 'Dec 2021 to May 2023' },
  { school: 'Army Public School (APSACS) Pothwar', detail: 'Matric, Science', period: 'Jan 2020 to Dec 2021' },
];

export const spoken = ['English (fluent)', 'Urdu (native)', 'Potohari (fluent)'];
