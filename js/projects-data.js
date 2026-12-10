/* ==========================================================================
   Portfolio v2 — project & profile content
   Single source of truth for project.html, projects.html and the home page.
   Schema: see docs/REDESIGN_PLAN.md §3. Facts: §4.
   Image paths are URL-encoded (spaces -> %20) so they work in both
   <img src> and CSS url().
   ========================================================================== */

window.PROJECTS = [

  // TODO(sujal): confirm Cashly features, stack, Play Store link
  {
    slug: 'cashly',
    name: 'Cashly',
    tagline: 'A calm, simple way to see where your money goes.',
    kind: 'Own product',
    client: null,
    status: 'live',
    statusLabel: 'Live on Play Store',
    year: '2026',
    role: 'Founder · Design & Engineering',
    platforms: ['Android'],
    categories: ['mobile'],
    color: '#1F3D2B',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 1,
    metrics: [
      { value: 100, suffix: '+', label: 'Downloads on Play Store' }
    ],
    summary: 'Cashly is my own personal money app for Android. It helps people track their spending, set simple budgets and understand their habits — without the clutter of a banking app. It is live on the Play Store and has crossed 100 downloads.',
    problem: 'Most money apps feel heavy. They ask for too much, show too many numbers and make a simple question — "where did my money go this month?" — hard to answer. Many people give up after a few days.',
    solution: 'I designed Cashly around one idea: adding an expense should take seconds, and the answer should be clear at a glance. Clean categories, simple budgets and easy-to-read insights keep the app light, so people keep using it.',
    features: [
      { title: 'Quick expense entry', text: 'Log spending in a few taps, with a category and a short note.' },
      { title: 'Simple budgets', text: 'Set a monthly limit and see how much is left before you overspend.' },
      { title: 'Clear insights', text: 'Easy charts show where your money goes by category and by month.' },
      { title: 'Calm, focused design', text: 'A clean interface with only what you need — nothing to distract you.' }
    ],
    stack: ['Flutter', 'Firebase'],
    process: [
      { step: 'Idea', text: 'Started from my own need for a simple, honest money tracker.' },
      { step: 'Design', text: 'Kept the flows short: add, review, adjust — and removed everything else.' },
      { step: 'Build', text: 'Built the Android app and tested it with real daily use.' },
      { step: 'Launch', text: 'Published it on the Play Store for anyone to use.' }
    ],
    outcome: 'Cashly is live on the Play Store with 100+ downloads. It is a small product, but it is fully mine — from the first sketch to the store listing — and it taught me how to ship, listen to users and keep improving.',
    gallery: [],
    cover: null,
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/dev?id=7016254060856930064' }
    ],
    testimonial: null
  },

  {
    slug: 'whatsapp-crm',
    name: 'WhatsApp CRM',
    tagline: 'One shared WhatsApp inbox, pipeline and automation hub for small teams.',
    kind: 'Own product',
    client: null,
    status: 'live',
    statusLabel: 'Live · Used by paying clients',
    year: '2026',
    role: 'Product owner · Full-stack engineering',
    platforms: ['Web'],
    categories: ['web', 'automation', 'ai'],
    color: '#0E4A43',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 2,
    metrics: [
      { value: 2, suffix: '', label: 'Paying clients using it today' }
    ],
    summary: 'A complete CRM that runs on the official WhatsApp Business API. A whole team can work from one number: chat with customers, track deals, send broadcasts and automate replies. It is built on an open-source foundation and extended by me, then set up and deployed for clients — two businesses pay for it and use it every day.',
    problem: 'Small businesses sell and support customers on WhatsApp, but they do it from one phone. Chats get lost, nobody knows who replied, follow-ups are missed, and there is no record of which customer is at which stage.',
    solution: 'I took a solid open-source WhatsApp CRM foundation (MIT licensed) and shaped it into a product I can deploy for clients. Each business gets its own space with a shared inbox, contacts, sales pipelines, broadcasts, no-code automations and an AI reply assistant — plus features I added for real client needs, such as caller reports that show each caller\'s calls, reached contacts, completed and paid leads, day by day.',
    features: [
      { title: 'Shared team inbox', text: 'Many agents work one WhatsApp number, with assignment, status and internal notes on every chat.' },
      { title: 'Contacts & sales pipelines', text: 'Tags, custom fields and CSV import, plus Kanban pipelines with deals linked to conversations.' },
      { title: 'Broadcasts', text: 'Send Meta-approved templates to many customers, with delivery and read tracking.' },
      { title: 'No-code automations', text: 'A visual builder for flows triggered by messages, keywords, new contacts or a schedule.' },
      { title: 'AI reply assistant', text: 'AI-drafted replies and an optional auto-reply bot that answers from the business\'s own knowledge base.' },
      { title: 'Caller reports', text: 'Per-caller performance — calls made, reached, completed, paid and still open — tracked day by day.' },
      { title: 'Roles & real-time dashboard', text: 'Owner, admin, agent and viewer roles, with live response times, volume and pipeline value.' },
      { title: 'Public API & MCP server', text: 'A REST API with scoped keys and an MCP server, so other tools and AI assistants can work with the CRM.' }
    ],
    stack: ['Next.js 16', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'pgvector', 'WhatsApp Cloud API', 'Tailwind CSS', 'shadcn/ui', 'React Flow', 'Recharts', 'Vitest', 'Docker', 'MCP'],
    process: [
      { step: 'Choose the base', text: 'Picked a well-built, MIT-licensed WhatsApp CRM instead of starting from zero, so clients get a stable core fast.' },
      { step: 'Extend', text: 'Added what clients actually asked for — like caller reports and reminder policies — on top of the core.' },
      { step: 'Deploy', text: 'Set up each client with their own WhatsApp Business number, database and domain.' },
      { step: 'Support', text: 'Keep it updated, fix issues quickly and add features as the clients grow.' }
    ],
    outcome: 'The CRM is live and two paying clients run their daily WhatsApp sales and support on it. It turned a scattered phone-based process into one shared, trackable system — and it is now a product I can set up for new businesses quickly.',
    gallery: [],
    cover: null,
    links: [
      { label: 'Live app', url: 'https://whatsapp-crm-delta-three.vercel.app' }
    ],
    testimonial: null
  },

  {
    slug: 'ratnagreen',
    name: 'Ratnagreen Techno Services',
    tagline: 'A complete digital system for an organic waste management company.',
    kind: 'Client project',
    client: 'Ratnagreen Techno Services',
    status: 'live',
    statusLabel: 'Live · App, website & admin hub',
    year: '2026',
    role: 'Lead developer · App, backend, web & automation',
    platforms: ['Android', 'Web', 'WhatsApp'],
    categories: ['mobile', 'web', 'automation'],
    color: '#4A5126',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 3,
    metrics: [
      { value: 4, suffix: '', label: 'Connected products' }
    ],
    summary: 'Ratnagreen builds compost units and biogas plants. I built their full digital system: a Flutter business app, a WhatsApp backend with automated flows, a public website and an admin control hub. Orders, billing, production and customer follow-ups now run in one place.',
    problem: 'The team handled orders, bills, production tasks and customer follow-ups across paper, phone calls and separate chats. Information was hard to find, follow-ups for biogas and compost units were easy to miss, and customers had no simple way to reach the team.',
    solution: 'I built one connected ecosystem. The business app covers orders, PDF invoices, production tasks, purchase bills, salary records and follow-ups for every installed unit. A Node.js backend on Google Cloud Run connects WhatsApp to MongoDB and n8n flows, so customer messages and reminders are handled automatically. A fast, modern website brings in new leads, and an admin hub ties everything together.',
    features: [
      { title: 'Orders & billing', text: 'Create orders, generate PDF invoices and keep a full bill history.' },
      { title: 'Production tasks', text: 'Assign and track production work so the team always knows what is next.' },
      { title: 'Biogas & compost follow-ups', text: 'A timeline of service visits for every installed unit, so no customer is forgotten.' },
      { title: 'Accounts in one place', text: 'Purchase bills, salary records and admin tasks, with clear charts.' },
      { title: 'Customer chat & voice', text: 'In-app chat with voice notes and speech-to-text for quick updates from the field.' },
      { title: 'WhatsApp automation', text: 'A Node.js backend on Cloud Run with MongoDB and n8n flows for messages, reminders and scheduling.' },
      { title: 'Always up to date', text: 'Push notifications and over-the-air updates (Shorebird / FireOTA) without waiting for store reviews.' },
      { title: 'Website & admin hub', text: 'A React website with smooth GSAP motion, and an admin hub to manage the whole system.' }
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'MongoDB', 'Google Cloud Run', 'WhatsApp API', 'n8n', 'Shorebird', 'React', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'GSAP'],
    process: [
      { step: 'Understand', text: 'Sat with the team to map how orders, production and follow-ups really worked day to day.' },
      { step: 'Build the core', text: 'Shipped the business app first, so the team could move off paper quickly.' },
      { step: 'Automate', text: 'Connected WhatsApp, MongoDB and n8n so messages and reminders run on their own.' },
      { step: 'Grow', text: 'Launched the website and admin hub, then redesigned the app for version 2.' }
    ],
    outcome: 'Ratnagreen now runs its daily work — from a new order to the last service visit — on one system. Customer service moved to WhatsApp with automated flows, and the team gets updates on their phones instantly. The business app is live on the Play Store at version 2.0.7.',
    gallery: [
      'images/projects/ratnagreen/site-1.jpg',
      'images/projects/ratnagreen/site-2.jpg',
      'images/projects/ratnagreen/site-3.jpg',
      'images/projects/ratnagreen/play-store.jpg',
      'images/projects/ratnagreen/n8n-1.jpg',
      'images/projects/ratnagreen/n8n-2.jpg'
    ],
    cover: 'images/projects/ratnagreen/cover.jpg',
    links: [
      { label: 'Website', url: 'https://www.ratnagreen.in' },
      { label: 'Admin hub', url: 'https://admin.ratnagreen.in' },
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.ratnagreen.business' }
    ],
    testimonial: {
      quote: 'Sujal digitized our organic waste management with incredible efficiency. His integration of WhatsApp API and automated workflows completely transformed how we handle customer service.',
      name: 'Manish Apte',
      role: 'Ratnagreen Techno Services',
      photo: 'images/testimonials/manish_apte.jpg'
    }
  },

  {
    slug: 'springone',
    name: 'SpringOne',
    tagline: 'A growth and patient-relationship platform for a modern clinic.',
    kind: 'Client project',
    client: 'Spring Clinic',
    status: 'live',
    statusLabel: 'Live',
    year: '2026',
    role: 'Full-stack engineering · Product design',
    platforms: ['Web'],
    categories: ['web', 'automation', 'ai'],
    color: '#1F4A6E',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 4,
    metrics: [
      { value: 11, suffix: '', label: 'Modules in one platform' }
    ],
    summary: 'SpringOne is a private platform built for Spring Clinic. It keeps patient records, runs follow-ups and campaigns, collects feedback and Google reviews, and helps the clinic plan its social media — all from one calm dashboard.',
    problem: 'The clinic was growing, but its patient relationships lived in registers and phone contacts. Follow-ups depended on memory, happy patients rarely left reviews, and marketing tasks like posters and social posts took time away from patient care.',
    solution: 'I built one web platform around the clinic\'s daily work. Staff add patients, and follow-ups are scheduled automatically. After a visit, patients scan a QR code to share feedback and are guided to leave a Google review. Campaigns and WhatsApp messages reach the right patients, while a poster generator, social planner and AI assistant save hours of marketing work.',
    features: [
      { title: 'Patient records', text: 'A clean, searchable record for every patient, with visit history and notes.' },
      { title: 'Automated follow-ups', text: 'Follow-up reminders are created on time, so no patient is forgotten after treatment.' },
      { title: 'Feedback & Google reviews', text: 'Patients scan a QR code to share feedback, and happy patients are guided to Google reviews.' },
      { title: 'Campaigns & WhatsApp', text: 'Plan campaigns and message the right group of patients on WhatsApp.' },
      { title: 'Social planner & posters', text: 'Plan social media posts and create clinic posters in minutes.' },
      { title: 'AI assistant', text: 'A built-in assistant that helps staff write messages and find answers quickly.' },
      { title: 'Analytics dashboard', text: 'Clear charts on patients, follow-ups and feedback, plus a full database view.' }
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Tailwind CSS', 'Radix / shadcn', 'Firebase', 'Firestore', 'Node.js', 'Framer Motion', 'Recharts'],
    process: [
      { step: 'Listen', text: 'Learned how the clinic team handles patients from first visit to follow-up.' },
      { step: 'Design', text: 'Designed a calm, clinical interface that is easy to use between appointments.' },
      { step: 'Build', text: 'Built the platform module by module, starting with patients and follow-ups.' },
      { step: 'Launch', text: 'Deployed it for the clinic and kept refining it from the team\'s feedback.' }
    ],
    outcome: 'Spring Clinic now manages patients, follow-ups, reviews and marketing from one platform. Work that used to live in registers and phones is organised, automatic and easy to measure.',
    gallery: [],
    cover: null,
    links: [
      { label: 'Live platform', url: 'https://spring-clinic.vercel.app' }
    ],
    testimonial: null
  },

  {
    slug: 'weora',
    name: 'Weora',
    tagline: 'Better meals. Better everyday.',
    kind: 'Client project',
    client: 'Weora Meals',
    status: 'building',
    statusLabel: 'In progress · Waitlist open',
    year: '2026',
    role: 'Design & full-stack engineering',
    platforms: ['Web'],
    categories: ['web'],
    color: '#A64B30',
    textOnColor: '#FBF6EE',
    featured: true,
    order: 5,
    metrics: [
      { value: 3, suffix: '', label: 'Diet choices — Veg, Non-Veg, Jain' }
    ],
    summary: 'Weora is a premium, home-style meal service for working professionals in Hinjawadi, Pune. I designed and built its launch website and a founding-member waitlist that learns what each person wants to eat. The project is still in progress.',
    problem: 'Working professionals in Hinjawadi want food that tastes like home, but most options are either unhealthy or inconsistent. Before launching, Weora needed a website that builds trust and a way to understand real demand.',
    solution: 'I built a warm, premium landing site in Weora\'s own palette — ivory, evergreen and terracotta — with smooth scrolling and gentle motion. A multi-step waitlist asks about diet, how often people want meals and their budget, and sends every sign-up straight to the team by email.',
    features: [
      { title: 'Premium landing site', text: 'A calm, story-led page with smooth scrolling and soft, scroll-driven animations.' },
      { title: 'Founding-member waitlist', text: 'A friendly, multi-step questionnaire instead of a long, boring form.' },
      { title: 'Meal preferences', text: 'Collects diet type (Veg, Non-Veg, Jain), meal frequency and budget.' },
      { title: 'Instant email alerts', text: 'Server functions send each sign-up to the team by email with Nodemailer.' },
      { title: 'Validated forms', text: 'React Hook Form and Zod keep every answer clean and complete.' },
      { title: 'Smart navigation', text: 'The header hides as you scroll down and returns as soon as you scroll up.' }
    ],
    stack: ['TanStack Start', 'React', 'Vite', 'Tailwind CSS v4', 'Framer Motion', 'Lenis', 'React Hook Form', 'Zod', 'Nodemailer'],
    process: [
      { step: 'Brand', text: 'Built the look around Weora\'s ivory, evergreen and terracotta palette.' },
      { step: 'Story', text: 'Wrote the page to speak to busy professionals who miss home food.' },
      { step: 'Waitlist', text: 'Designed a short, step-by-step questionnaire to learn real demand.' },
      { step: 'Next', text: 'The full meal service is still being built, step by step.' }
    ],
    outcome: 'The website and waitlist are live and collecting founding members. Every answer helps Weora plan its menu, pricing and delivery before the first meal goes out. Work on the full service continues.',
    gallery: [
      'images/projects/weora/1.jpg',
      'images/projects/weora/2.jpg'
    ],
    cover: 'images/projects/weora/cover.jpg',
    links: [
      { label: 'Live site', url: 'https://www.weora.in' }
    ],
    testimonial: null
  },

  // TODO(sujal): add Delegra description
  {
    slug: 'delegra',
    name: 'Delegra',
    tagline: 'A small idea, in early exploration.',
    kind: 'Own product',
    client: null,
    status: 'concept',
    statusLabel: 'Concept · Early exploration',
    year: '2026',
    role: 'Founder · Concept & design',
    platforms: ['To be decided'],
    categories: ['web'],
    color: '#2C2638',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 6,
    metrics: [],
    summary: 'Delegra is an early-stage idea I am exploring. It is still small and still taking shape — details are coming soon.',
    problem: 'Every product starts with a question worth answering. For Delegra, I am still shaping that question and testing whether it matters to real people.',
    solution: 'Right now the work is research, sketches and small experiments. I will share more once the idea is clear and tested.',
    features: [
      { title: 'Early research', text: 'Talking to people and checking whether the problem is real.' },
      { title: 'Sketches', text: 'Rough flows and screens to test the idea quickly.' },
      { title: 'Small experiments', text: 'Tiny prototypes to learn before building anything big.' },
      { title: 'More soon', text: 'Details will be added here as the idea grows.' }
    ],
    stack: [],
    process: [
      { step: 'Explore', text: 'Understand the problem and the people who have it.' },
      { step: 'Sketch', text: 'Turn the idea into simple flows and screens.' },
      { step: 'Test', text: 'Try small prototypes and decide what to build next.' }
    ],
    outcome: 'Delegra is still a concept. This page will grow as the idea does.',
    gallery: [],
    cover: null,
    links: [],
    testimonial: null
  },

  {
    slug: 'flowlink',
    name: 'FlowLink',
    tagline: 'Two connected apps linking local shops, wholesalers and customers.',
    kind: 'Academic',
    client: null,
    status: 'live',
    statusLabel: 'Final-year major project',
    year: '2026',
    role: 'Lead developer · Mobile, backend & AI',
    platforms: ['Android'],
    categories: ['mobile', 'ai'],
    color: '#1A2140',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 7,
    metrics: [
      { value: 2, suffix: '', label: 'Connected apps' }
    ],
    summary: 'FlowLink is my final-year major project: a dual-app ecosystem that connects customers, retailers and wholesalers. The Customer app is for shopping, short product videos and cab or auto bookings. The Partner app gives shops and drivers the tools to run their business, with AI analytics built in.',
    problem: 'Local retailers struggle to compete with big online stores. They have no simple way to show products, take orders, manage stock or understand their sales — and customers have no single app for their local shops and rides.',
    solution: 'I built two Flutter apps that share one real-time backend. Customers browse many categories, discover products through Shorts-style videos and book rides with live map tracking. Partners manage inventory and orders, scan bills with on-device OCR, get Gemini-powered business insights and export their data to Excel or CSV.',
    features: [
      { title: 'Customer & Partner apps', text: 'Two apps with role-based access, built on one shared real-time system.' },
      { title: 'Shorts-style discovery', text: 'Customers find products through short, swipeable videos.' },
      { title: 'Cab & auto bookings', text: 'Book rides with live tracking on Google Maps, and a ride dashboard for drivers.' },
      { title: 'Real-time updates', text: 'Socket.io keeps orders, rides and stock in sync instantly.' },
      { title: 'AI business analytics', text: 'Gemini AI turns sales data into clear insights for shop owners.' },
      { title: 'OCR & data export', text: 'ML Kit reads text from bills, and partners can export reports to Excel or CSV.' },
      { title: 'Secure sign-in', text: 'JWT authentication with automated OTP and email flows built in n8n.' }
    ],
    stack: ['Flutter', 'Dart', 'Node.js', 'Socket.io', 'Firebase', 'JWT', 'Google Cloud', 'Google Maps', 'Gemini AI', 'ML Kit', 'Cloudinary', 'n8n'],
    process: [
      { step: 'Research', text: 'Studied how local retailers, wholesalers and customers buy and sell today.' },
      { step: 'Architecture', text: 'Designed two role-based apps on one shared, real-time backend.' },
      { step: 'Build', text: 'Built both apps feature by feature, with maps, media and AI integrated.' },
      { step: 'Test', text: 'Tested the full flow — order, delivery, ride and analytics — end to end.' }
    ],
    outcome: 'FlowLink brought together almost everything I had learned — mobile, real-time systems, maps, cloud and AI — in one reliable dual-app system. The team described it as seamless to work on, even with its complex, role-based architecture.',
    gallery: [],
    cover: 'images/projects/flowlink.jpg',
    links: [
      { label: 'GitHub', url: 'https://github.com/Sujal-85/Flowlink' }
    ],
    testimonial: {
      quote: 'Working with Sujal on the FlowLink ecosystem was seamless. His mastery of real-time tracking and role-based architectures made a complex dual-app system highly reliable.',
      name: 'Team Members',
      role: 'FlowLink Ecosystem',
      photo: 'images/testimonials/flowlink.png'
    }
  },

  {
    slug: 'prasanna-caterers',
    name: 'Prasanna Caterers',
    tagline: 'A mess app that turned daily paperwork into a few taps.',
    kind: 'Client project',
    client: 'Prasanna Caterers',
    status: 'live',
    statusLabel: 'Live on Play Store',
    year: '2025',
    role: 'Full-stack & Flutter engineering',
    platforms: ['Android', 'Web'],
    categories: ['mobile', 'web'],
    color: '#5B3A22',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 8,
    metrics: [
      { value: 60, suffix: '%+', label: 'Less manual work' }
    ],
    summary: 'A sponsored college project that became a real product. Students book meals, see their bills and pay by UPI from the app, while the mess team manages everything from a web admin panel.',
    problem: 'The mess tracked meal bookings and monthly bills by hand. It took hours every week, mistakes were common, and students had no clear view of what they owed.',
    solution: 'I built a Flutter app for students and a web admin panel for the mess team. Bookings, billing and payments are now automatic, and Cloud Functions handle the calculations in the background.',
    features: [
      { title: 'Meal booking', text: 'Students book or skip meals in advance from the app.' },
      { title: 'Automatic billing', text: 'Bills are calculated from real bookings — no more manual counting.' },
      { title: 'UPI payments', text: 'Students pay their dues directly with UPI.' },
      { title: 'Admin panel', text: 'A web dashboard for the mess team to manage menus, students and payments.' },
      { title: 'Cloud automation', text: 'Cloud Functions run the background work, so the team does not have to.' }
    ],
    stack: ['Flutter', 'Firebase', 'MongoDB', 'Cloud Functions'],
    process: [
      { step: 'Observe', text: 'Studied how the mess handled bookings and bills on paper.' },
      { step: 'Simplify', text: 'Turned the billing rules into a clear, automatic system.' },
      { step: 'Build', text: 'Built the student app and the admin panel side by side.' },
      { step: 'Launch', text: 'Published on the Play Store and moved the mess onto the new system.' }
    ],
    outcome: 'The mess cut its manual work by more than 60%. Students see clear bills and pay in seconds, and the team spends its time on food instead of paperwork.',
    gallery: [],
    cover: 'images/projects/prasanna.jpg',
    links: [
      { label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.finolex.mess' },
      { label: 'Admin panel', url: 'https://prasanna-caterers.vercel.app' }
    ],
    testimonial: {
      quote: 'The mess management app Sujal developed reduced our manual workload by over 60%. His ability to simplify complex billing and booking systems is truly impressive for an engineer.',
      name: 'Sandeep Tambe',
      role: 'Prasanna Caterers',
      photo: 'images/testimonials/sandeep_tambe.jpg'
    }
  },

  {
    slug: 'webtestpro',
    name: 'WebTestPro',
    tagline: 'AI-powered website testing that tells you exactly what to fix.',
    kind: 'Internship',
    client: 'WebTestPro',
    status: 'live',
    statusLabel: 'Live',
    year: '2025',
    role: 'Software Engineer Intern',
    platforms: ['Web'],
    categories: ['web', 'ai', 'automation'],
    color: '#2F3034',
    textOnColor: '#F2EFE9',
    featured: false,
    order: 9,
    metrics: [
      { value: 35, suffix: '%', label: 'Better mobile responsiveness' }
    ],
    summary: 'WebTestPro is an AI web-testing platform that checks a website for performance, SEO, accessibility and security issues. During my internship I worked on its interface and its automated testing pipeline.',
    problem: 'Testing a website properly takes many tools and a lot of time. Reports are long and technical, and teams often do not know what to fix first.',
    solution: 'The platform runs automated tests with Playwright and Python AI agents, then explains the results in plain language. I revamped the UI/UX, improved mobile responsiveness by 35% and automated Lighthouse checks.',
    features: [
      { title: 'AI test agents', text: 'Python AI agents explore a site and find real issues.' },
      { title: 'Browser automation', text: 'Playwright runs tests in real browsers.' },
      { title: 'Lighthouse automation', text: 'Performance, SEO and accessibility scores run automatically.' },
      { title: 'Clear reports', text: 'Results explain what is wrong and what to fix first.' },
      { title: 'Cloud-ready', text: 'Docker-based services that run on AWS and GCP, with n8n workflows.' }
    ],
    stack: ['Next.js', 'Python', 'AI agents', 'n8n', 'Playwright', 'Docker', 'AWS', 'GCP'],
    process: [
      { step: 'Audit', text: 'Reviewed the existing interface and found the biggest usability gaps.' },
      { step: 'Redesign', text: 'Revamped the UI/UX with a mobile-first approach.' },
      { step: 'Automate', text: 'Added automated Lighthouse checks to the testing pipeline.' }
    ],
    outcome: 'The product became easier to use on every screen, with 35% better mobile responsiveness and automated Lighthouse reporting — real work shipped to a live product during my internship.',
    gallery: [
      'images/projects/webtestpro/Screenshot%202026-04-07%20214634.png',
      'images/projects/webtestpro/Screenshot%202026-04-07%20214707.png',
      'images/projects/webtestpro/Screenshot%202026-04-07%20214737.png',
      'images/projects/webtestpro/Screenshot%202026-04-07%20214755.png'
    ],
    cover: 'images/projects/webtestpro/Screenshot%202026-04-07%20214628.png',
    links: [
      { label: 'Live site', url: 'https://webtestpro.vercel.app' }
    ],
    testimonial: null
  },

  {
    slug: 'amrapali',
    name: 'Amrapali Homestay',
    tagline: 'A premium brand website with WhatsApp bookings that run on their own.',
    kind: 'Client project',
    client: 'Amrapali Homestay',
    status: 'live',
    statusLabel: 'Live',
    year: '2026',
    role: 'Web design, development & automation',
    platforms: ['Web', 'WhatsApp'],
    categories: ['web', 'automation'],
    color: '#D9C9A6',
    textOnColor: '#16302F',
    featured: false,
    order: 10,
    metrics: [
      { value: 3, suffix: '', label: 'Automated flows — booking, payment, feedback' }
    ],
    summary: 'A brand website for Amrapali Homestay in Dapoli, plus a WhatsApp automation built in n8n that handles bookings, payments and guest feedback.',
    problem: 'The homestay managed every booking by phone and chat. Answering the same questions, confirming payments and asking for feedback took the owner\'s time every day.',
    solution: 'I designed a website that shows the homestay\'s premium, family-friendly character, and connected it to a WhatsApp flow in n8n. Guests can book, pay and share feedback in one conversation, with no manual follow-up.',
    features: [
      { title: 'Brand website', text: 'A modern site with photo galleries, a map and the homestay\'s story.' },
      { title: 'WhatsApp booking', text: 'Guests check and book their stay directly on WhatsApp.' },
      { title: 'Payment flow', text: 'Payment steps and confirmations are handled automatically.' },
      { title: 'Guest feedback', text: 'Feedback is collected after each stay without anyone having to ask.' }
    ],
    // TODO(sujal): confirm the Amrapali website stack (only n8n + WhatsApp are confirmed)
    stack: ['n8n', 'WhatsApp API', 'Responsive web design'],
    process: [
      { step: 'Brand', text: 'Captured the homestay\'s premium, family-friendly feel in the design.' },
      { step: 'Build', text: 'Built a fast website with galleries, location and contact options.' },
      { step: 'Automate', text: 'Designed the booking, payment and feedback flows in n8n.' }
    ],
    outcome: 'Amrapali Homestay now has a website that matches its premium vision, and bookings, payments and feedback run on WhatsApp without manual work.',
    gallery: [
      'images/projects/amrapali-static/Screenshot%202026-04-28%20235208.png',
      'images/projects/amrapali-static/Screenshot%202026-04-28%20235226.png',
      'images/projects/amrapali-static/Screenshot%202026-04-28%20235245.png',
      'images/projects/n8n/amrapali.png'
    ],
    cover: 'images/projects/amrapali-static/Screenshot%202026-04-28%20235136.png',
    links: [
      { label: 'Live site', url: 'https://www.amrapalihomestay.in' }
    ],
    testimonial: {
      quote: 'Sujal delivered a stunning brand website that perfectly captured our premium vision. His technical expertise paired with an eye for modern UI design made him our top choice.',
      name: 'Dr. Prashant Paranjape',
      role: 'Amrapali Homestay',
      photo: 'images/testimonials/prashant_paranjape.png'
    }
  }
];

window.PROFILE = {
  name: 'Sujal Khedekar',
  firstName: 'Sujal',
  lastName: 'Khedekar',
  title: 'Full Stack Developer, Flutter Engineer & Automation builder',
  lead: 'I design & engineer products — apps, CRMs and automations — for real businesses.',
  roles: ['Flutter apps', 'Web platforms', 'WhatsApp automation', 'AI agents'],
  location: 'Ratnagiri, Maharashtra, India',
  locationShort: 'Ratnagiri, IN',
  timezone: 'Asia/Kolkata',
  available: true,
  email: 'khedekarsujay720@gmail.com',
  phone: '+91 9359742537',
  portrait: 'images/bg_1.png',
  resume: 'Sujal_Resume.pdf',
  socials: [
    { label: 'GitHub', url: 'https://github.com/Sujal-85' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sujal-khedekar/' },
    { label: 'Play Store', url: 'https://play.google.com/store/apps/dev?id=7016254060856930064' },
    { label: 'WhatsApp', url: 'https://wa.me/919359742537' }
  ],

  education: [
    { period: '2022 — 2026', title: 'B.E. Information Technology', place: 'Finolex Academy of Management and Technology', detail: 'CGPA 9.3' },
    { period: 'HSC', title: 'Higher Secondary Certificate', place: 'DBJ College, Chiplun', detail: '85.5%' },
    { period: 'SSC', title: 'Secondary School Certificate', place: 'Paranjape Motiwale Highschool', detail: '94.2% · School rank 1' }
  ],

  experience: [
    {
      period: 'Dec 2025 — Present',
      role: 'Full Stack Developer Intern',
      company: 'Aivalytics',
      location: 'Remote',
      impact: 'Building scalable modules and AI/ML API integrations, with 40% faster deployments.'
    },
    {
      period: 'Apr 2025 — Sep 2025',
      role: 'Software Engineer Intern',
      company: 'WebTestPro',
      location: '',
      impact: 'Revamped the UI/UX, improved mobile responsiveness by 35% and automated Lighthouse checks.'
    },
    {
      period: 'Jun 2024',
      role: 'Web Developer Intern',
      company: 'Gadre Infotech',
      location: '',
      impact: 'Worked in a team of 6, cut server load time by 25% and shipped 10+ features.'
    }
  ],

  services: [
    {
      title: 'Full-stack web',
      text: 'Fast, reliable web platforms and dashboards, from the database to the last pixel. Built to grow with the business.',
      tags: ['Next.js', 'MERN', 'TanStack', 'TypeScript', 'Supabase']
    },
    {
      title: 'Flutter apps',
      text: 'Polished Android and iOS apps from one codebase, published on the store and updated over the air.',
      tags: ['Flutter', 'Dart', 'Firebase', 'Play Store']
    },
    {
      title: 'WhatsApp & n8n automation',
      text: 'Bookings, reminders, follow-ups and customer replies that run on their own on WhatsApp. Less manual work, faster service.',
      tags: ['WhatsApp API', 'n8n', 'Webhooks', 'CRM']
    },
    {
      title: 'AI integrations & agents',
      text: 'Useful AI inside real products — reply assistants, knowledge bases, analytics and testing agents.',
      tags: ['Gemini', 'OpenAI', 'RAG', 'MCP', 'Python']
    },
    {
      title: 'Cloud & DevOps',
      text: 'Secure, low-maintenance deployments with containers and managed cloud services.',
      tags: ['GCP', 'AWS', 'Docker', 'Cloud Run', 'CI/CD']
    },
    {
      title: 'Product UI/UX',
      text: 'Clear, calm interfaces designed around how people actually work — from first sketch to final screen.',
      tags: ['Figma', 'Design systems', 'Prototyping', 'Responsive']
    }
  ],

  stack: ['Flutter', 'Dart', 'React', 'Next.js', 'TanStack', 'TypeScript', 'Node.js', 'Express', 'Python', 'Flask', 'Firebase', 'Supabase', 'MongoDB', 'MySQL', 'PostgreSQL', 'n8n', 'Docker', 'GCP', 'AWS', 'Git', 'Figma'],

  stats: [
    { value: 10, suffix: '+', label: 'Shipped projects' },
    { value: 5, suffix: '', label: 'Client businesses' },
    { value: 3, suffix: '', label: 'Internships' },
    { value: 100, suffix: '+', label: 'App downloads (Cashly)' },
    { value: 9.3, suffix: '', label: 'CGPA', decimals: 1 }
  ],

  testimonials: [
    {
      quote: 'Sujal digitized our organic waste management with incredible efficiency. His integration of WhatsApp API and automated workflows completely transformed how we handle customer service.',
      name: 'Manish Apte',
      role: 'Ratnagreen Techno Services',
      project: 'ratnagreen',
      photo: 'images/testimonials/manish_apte.jpg'
    },
    {
      quote: 'The mess management app Sujal developed reduced our manual workload by over 60%. His ability to simplify complex billing and booking systems is truly impressive for an engineer.',
      name: 'Sandeep Tambe',
      role: 'Prasanna Caterers',
      project: 'prasanna-caterers',
      photo: 'images/testimonials/sandeep_tambe.jpg'
    },
    {
      quote: 'Sujal delivered a stunning brand website that perfectly captured our premium vision. His technical expertise paired with an eye for modern UI design made him our top choice.',
      name: 'Dr. Prashant Paranjape',
      role: 'Amrapali Homestay',
      project: 'amrapali',
      photo: 'images/testimonials/prashant_paranjape.png'
    },
    {
      quote: 'Working with Sujal on the FlowLink ecosystem was seamless. His mastery of real-time tracking and role-based architectures made a complex dual-app system highly reliable.',
      name: 'Team Members',
      role: 'FlowLink Ecosystem',
      project: 'flowlink',
      photo: 'images/testimonials/flowlink.png'
    }
  ]
};
