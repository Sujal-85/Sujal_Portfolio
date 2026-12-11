/* ==========================================================================
   Portfolio v2 — project & profile content
   Single source of truth for project.html, projects.html and the home page.
   Schema: see docs/REDESIGN_PLAN.md §3. Facts: §4.
   Image paths are URL-encoded (spaces -> %20) so they work in both
   <img src> and CSS url().
   ========================================================================== */

window.PROJECTS = [

  {
    slug: 'fireota',
    name: 'FireOTA',
    logo: 'images/projects/fireota/logo.png',
    tagline: 'Ship React Native & Flutter updates in minutes, not app-store weeks.',
    kind: 'Own product',
    client: 'Creoai.ai',
    status: 'live',
    statusLabel: 'Live · npm & pub.dev packages',
    year: '2026',
    role: 'Founder · Product & Engineering',
    platforms: ['Web', 'Android', 'iOS'],
    categories: ['mobile', 'web', 'automation'],
    color: '#2A1A12',
    textOnColor: '#F7EFE6',
    featured: true,
    order: 1,
    metrics: [
      { value: 2100, suffix: '+', label: 'npm downloads · @fireota/cli (12 mo)' },
      { value: 2000, suffix: '+', label: 'npm downloads · React Native SDK (12 mo)' },
      { value: 600, suffix: '+', label: 'pub.dev downloads · Flutter SDK' },
      { value: 160, suffix: '/160', label: 'pub.dev points' }
    ],
    summary: 'FireOTA is my over-the-air update platform for React Native and Flutter apps. Teams ship JavaScript and Dart fixes straight to users without waiting for a store review — and every bundle is served from their own cloud storage, not mine.',
    problem: 'A one-line bug fix in a mobile app can take days to reach users because every change waits for an app-store review. Existing OTA services also hold your code on their servers and charge for storage and bandwidth.',
    solution: 'FireOTA keeps only the release metadata. Bundles go directly from CI to the team’s own bucket (Firebase, Cloudflare R2, AWS S3, GCS, Azure or MinIO), and the SDK downloads them from there, checks the SHA-256 and applies them on the next launch — with automatic rollback if anything crashes.',
    features: [
      { title: 'One-command publish', text: '`npx fireota publish` bundles Hermes bytecode and assets and uploads them to your bucket.' },
      { title: 'Staged rollouts', text: 'Deterministic per-device buckets: 10% → 25% → 50% → 100%, with no device ever flipping back.' },
      { title: '1-click rollback', text: 'Revert a channel atomically; devices that crash before start roll back automatically.' },
      { title: 'Your own storage', text: 'Firebase, Cloudflare R2, AWS S3, GCS, Azure Blob or MinIO — FireOTA never proxies downloads.' },
      { title: 'React Native & Flutter', text: 'An npm SDK for React Native and a pub.dev plugin with Dart code push on Android.' },
      { title: 'Teams & roles', text: 'Organizations, five roles and Postgres row-level security for every action.' },
      { title: 'CI/CD ready', text: 'Scoped API keys, a CLI for GitHub Actions, GitLab, Bitrise and Fastlane, and signed webhooks.' },
      { title: 'Audit & safety', text: 'Server-side checksums, runtime matching, audit logs and auto-pause on high failure rates.' }
    ],
    stack: ['TanStack Start', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'Firebase', 'Google Cloud', 'Kotlin', 'Swift', 'Dart', 'Node.js CLI', 'Tailwind CSS'],
    process: [
      { step: 'Problem', text: 'Felt the pain of waiting days on store reviews for small fixes.' },
      { step: 'Architecture', text: 'Split a metadata-only control plane from a customer-owned artifact plane.' },
      { step: 'SDKs', text: 'Built native SDKs for React Native and Flutter, plus a CI-ready CLI.' },
      { step: 'Launch', text: 'Published on npm and pub.dev and launched the dashboard at fireota.creoai.in.' }
    ],
    outcome: 'FireOTA is live with its dashboard, docs and open-source SDKs. The npm CLI and React Native SDK have passed 2,000 downloads each, and the Flutter plugin scores the full 160/160 pub.dev points.',
    gallery: ['images/projects/fireota/architecture.webp', 'images/projects/fireota/agents.jpg', 'images/projects/fireota/storage.jpg', 'images/projects/fireota/comparison.jpg', 'images/projects/fireota/docs.jpg'],
    cover: 'images/projects/fireota/cover.jpg',
    links: [
      { label: 'Visit FireOTA', url: 'https://fireota.creoai.in' },
      { label: 'npm · @fireota/cli', url: 'https://www.npmjs.com/package/@fireota/cli' },
      { label: 'npm · @fireota/react-native', url: 'https://www.npmjs.com/package/@fireota/react-native' },
      { label: 'pub.dev · fireota', url: 'https://pub.dev/packages/fireota' },
      { label: 'GitHub', url: 'https://github.com/Sujay-Dynamisch/FireOTA' }
    ],
    testimonial: null
  },

  {
    slug: 'cashly',
    logo: 'images/projects/cashly/logo.png',
    name: 'Cashly',
    tagline: 'An expense tracker for India that fills itself in.',
    kind: 'Own product',
    client: null,
    status: 'live',
    statusLabel: 'Live on Play Store · 100+ downloads',
    year: '2026',
    role: 'Founder · Design & Engineering',
    platforms: ['Android'],
    categories: ['mobile', 'ai'],
    color: '#1F3D2B',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 3,
    metrics: [
      { value: 100, suffix: '+', label: 'Downloads' },
      { value: 4.2, suffix: '★', label: 'Average rating', decimals: 1 },
      { value: 90, suffix: '', label: 'Monthly active devices' }
    ],
    summary: 'Cashly: Expense Tracker & UPI is my own Android app, live on the Play Store. It reads bank and UPI SMS on the phone and records every payment automatically, so people always know where their money goes — with no manual entry and no bank login.',
    problem: 'Most expense apps fail because people stop typing in their spending after a week. In India, almost every payment already creates a bank SMS, but that information just sits in the inbox.',
    solution: 'Cashly turns those SMS into clean transactions on the device itself. On top of that it adds live bank balances, budgets with alerts, autopay reminders, an AI receipt scanner and an AI assistant you can ask about your money.',
    features: [
      { title: 'Hands-free tracking', text: 'Detects UPI, card, NEFT, IMPS and ATM payments from bank SMS for all major Indian banks, with smart duplicate protection.' },
      { title: 'Live bank balances', text: 'The latest balance of each account, updated automatically from bank SMS.' },
      { title: 'AI receipt scanner', text: 'Scan a bill or PDF invoice — amount, shop and date are filled in using Gemini AI.' },
      { title: 'Ask about your money', text: 'An AI assistant that answers questions like “Where am I spending the most?”.' },
      { title: 'Budgets & alerts', text: 'Monthly and category budgets with alerts before you overspend.' },
      { title: 'Autopay reminders', text: 'Finds e-mandates, SIPs and NACH debits and reminds you before every debit.' },
      { title: 'Reports & export', text: 'Daily, weekly and monthly charts, with export to PDF or Excel.' },
      { title: 'Private by design', text: 'SMS are read only on the phone; app lock, cloud sync, and English, Hindi and Marathi.' }
    ],
    stack: ['Flutter', 'Dart', 'Firebase', 'Gemini AI', 'On-device SMS parsing'], // TODO(sujal): confirm stack
    process: [
      { step: 'Problem', text: 'Noticed that every payment already sends an SMS, but nobody uses that data.' },
      { step: 'Engine', text: 'Built a reliable SMS-to-transaction engine that works across many banks.' },
      { step: 'Intelligence', text: 'Added AI receipt scanning, insights and a money assistant.' },
      { step: 'Launch', text: 'Published on the Play Store and kept improving from real user feedback.' }
    ],
    outcome: 'Cashly is live on the Play Store with 100+ downloads, a 4.2★ average rating and about 90 monthly active devices — a real product used by real people every day.',
    gallery: ['images/projects/cashly/1.jpg', 'images/projects/cashly/2.jpg', 'images/projects/cashly/3.jpg', 'images/projects/cashly/4.jpg', 'images/projects/cashly/5.jpg', 'images/projects/cashly/6.jpg'],
    cover: 'images/projects/cashly/cover.jpg',
    links: [
      { label: 'Get it on Play Store', url: 'https://play.google.com/store/apps/details?id=com.dynamisch.expensetracker' }
    ],
    testimonial: null
  },

  {
    slug: 'whatsapp-crm',
    logo: 'images/projects/whatsapp-crm/logo.png',
    name: 'Flowza',
    tagline: 'Grow your business on WhatsApp, on autopilot.',
    kind: 'Own product',
    client: null,
    status: 'live',
    statusLabel: 'Live · 2 businesses onboard',
    year: '2026',
    role: 'Founder · Product & Engineering',
    platforms: ['Web', 'WhatsApp'],
    categories: ['web', 'automation', 'ai'],
    color: '#0E4A43',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 2,
    metrics: [
      { value: 2, suffix: '', label: 'Client businesses using it' },
      { value: 32, suffix: 'K+', label: 'Messages sent in 30 days (one client)' },
      { value: 4300, suffix: '+', label: 'Leads through one webinar funnel' },
      { value: 5.4, suffix: 'M', label: 'AI tokens used by auto-replies', decimals: 1 }
    ],
    summary: 'Flowza is my WhatsApp CRM, sold as a monthly plan to Indian businesses. It brings every customer chat into one team inbox and runs follow-ups, payment reminders, appointment updates and campaigns on autopilot. Two businesses currently use it.',
    problem: 'Small businesses in India sell on WhatsApp, but they do it by hand: one phone, copy-pasted messages, forgotten follow-ups and leads that go cold because nobody replied in time.',
    solution: 'I started from an open-source, MIT-licensed CRM foundation and turned it into a product: visual journeys, smart sending, failed-message recovery, a callback desk, custom roles, AI agents, a multilingual inbox and clear monthly pricing — all on the official WhatsApp Business API.',
    features: [
      { title: 'Shared team inbox', text: 'Every WhatsApp chat in one place, with assignment, presence, quick replies and media.' },
      { title: 'Journeys', text: 'Visual multi-step funnels with waits, branches, loops, HTTP and code steps — and conversion on every step.' },
      { title: 'Broadcasts', text: 'Template campaigns to segments, scheduled ahead, with delivery and reply tracking.' },
      { title: 'Failed-message recovery', text: 'See what Meta refused and why, then resend, schedule or send as text in one click.' },
      { title: 'AI agents', text: 'AI drafts and auto-replies with the business’s own OpenAI or Anthropic key, grounded in its knowledge base.' },
      { title: 'Callback desk', text: 'Leads who ask for a call land in a queue with reminders and “no answer” follow-ups.' },
      { title: 'Custom roles', text: 'None / View / Edit for 15 areas, enforced all the way down to the database.' },
      { title: 'API, webhooks & MCP', text: 'A public REST API, outbound webhooks and an MCP server to drive the CRM from AI tools.' }
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Supabase', 'PostgreSQL', 'pgvector', 'WhatsApp Cloud API', 'Tailwind CSS', 'React Flow', 'Docker', 'MCP'],
    process: [
      { step: 'Foundation', text: 'Chose a solid open-source CRM base instead of rebuilding the basics.' },
      { step: 'Product', text: 'Added journeys, smart sending, recovery, callback desk and custom roles for real sales teams.' },
      { step: 'Business', text: 'Branded it as Flowza with simple plans from ₹999 a month.' },
      { step: 'Clients', text: 'Onboarded two businesses and kept shipping features from their feedback.' }
    ],
    outcome: 'Flowza is live at flowza.creoai.in with two businesses running their WhatsApp sales on it. For one client alone it sent 32,000+ messages in 30 days and moved 4,300+ webinar leads through an automated funnel, with the AI agent handling replies around the clock. It is my own SaaS product — from code to pricing to onboarding.',
    gallery: ['images/projects/whatsapp-crm/funnel.jpg', 'images/projects/whatsapp-crm/journeys.jpg', 'images/projects/whatsapp-crm/ai-agents.jpg', 'images/projects/whatsapp-crm/inbox.jpg', 'images/projects/whatsapp-crm/cover.jpg', 'images/projects/whatsapp-crm/2.jpg'],
    cover: 'images/projects/whatsapp-crm/dashboard.jpg',
    links: [
      { label: 'Visit Flowza', url: 'https://flowza.creoai.in' }
    ],
    testimonial: null
  },

  {
    slug: 'ratnagreen',
    logo: 'images/projects/ratnagreen/logo.png',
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
    order: 5,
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
    logo: 'images/projects/springone/logo.png',
    name: 'SpringOne',
    tagline: 'Smart patient care for skin & hair clinics.',
    kind: 'Client project',
    client: 'Springs Skin and Cosmetology Laser Clinic',
    status: 'building',
    statusLabel: 'Closed testing on Play Store',
    year: '2026',
    role: 'Full-stack & mobile engineering',
    platforms: ['Android', 'Web'],
    categories: ['mobile', 'web', 'automation', 'ai'],
    color: '#1F4A6E',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 6,
    metrics: [],
    summary: 'SpringOne is a clinic app built for Springs Skin and Cosmetology Laser Clinic (Spring Clinic). Patients, the doctor’s queue and WhatsApp follow-ups live in one simple app, backed by a web platform for campaigns, reviews and analytics. It is currently in closed testing on the Play Store.',
    problem: 'A busy skin and hair clinic was managing patients, waiting queues, treatment history and follow-ups across paper files, phones and WhatsApp. Important details like drug allergies were easy to miss.',
    solution: 'I built a mobile app for the front desk and doctor, plus a web platform for the clinic team. Every patient has a full history, the live queue is visible at a glance, and follow-ups, campaigns and review requests run automatically.',
    features: [
      { title: 'Live doctor queue', text: 'Patients waiting, in consultation and the longest wait — visible at once.' },
      { title: 'Full patient history', text: 'Visits, treatments, records and alerts such as drug allergies on one screen.' },
      { title: 'One-tap treatments', text: 'Every treatment (HydraFacial, laser hair reduction, PRP and more) is one tap away.' },
      { title: 'AI case-paper scan', text: 'Photograph a paper case sheet and AI fills in the form.' },
      { title: 'Daily numbers', text: 'New patients, waiting, average wait and done today, updated live.' },
      { title: 'WhatsApp follow-ups', text: 'Automated follow-ups, campaigns and reminders over WhatsApp.' },
      { title: 'Reviews via QR', text: 'Feedback and Google-review collection with a simple QR code.' },
      { title: 'Marketing tools', text: 'Social media planner, poster generator and analytics dashboard.' }
    ],
    stack: ['Flutter', 'TanStack Start', 'React', 'TypeScript', 'Firebase', 'Firestore', 'Node.js', 'Tailwind CSS', 'WhatsApp API'], // TODO(sujal): confirm the mobile stack
    process: [
      { step: 'Shadow', text: 'Watched how the front desk and doctor really work through a clinic day.' },
      { step: 'Design', text: 'Designed a calm, simple UI around the queue and the patient file.' },
      { step: 'Build', text: 'Built the mobile app and the web platform on one shared backend.' },
      { step: 'Test', text: 'Running closed testing with the clinic team before public launch.' }
    ],
    outcome: 'SpringOne is in closed testing on the Play Store, with the clinic team using it day to day. It replaces paper files and scattered chats with one place for every patient.',
    gallery: ['images/projects/springone/1.jpg', 'images/projects/springone/2.jpg', 'images/projects/springone/3.jpg', 'images/projects/springone/4.jpg'],
    cover: 'images/projects/springone/cover.jpg',
    links: [
      { label: 'Play Store (closed testing)', url: 'https://play.google.com/store/apps/details?id=com.springclinic.springone' }
    ],
    testimonial: {
      quote: 'SpringOne put our patient records, the doctor’s queue and WhatsApp follow-ups in one simple app. Our team uses it every day, and Sujal understood how a clinic actually runs.',
      name: 'Spring Clinic',
      role: 'Springs Skin & Cosmetology Laser Clinic',
      photo: 'images/testimonials/spring_clinic.jpg'
    }
  },

  {
    slug: 'weora',
    logo: 'images/projects/weora/logo.png',
    name: 'Weora',
    tagline: 'Nourishing your weekdays — home-style meals, delivered.',
    kind: 'Client project',
    client: 'Weora Meals',
    status: 'building',
    statusLabel: 'In progress · Ordering live',
    year: '2026',
    role: 'Product design & full-stack engineering',
    platforms: ['Web'],
    categories: ['web'],
    color: '#A64B30',
    textOnColor: '#FBF6EE',
    featured: true,
    order: 7,
    metrics: [
      { value: 22, suffix: '', label: 'Service days per plan' },
      { value: 4, suffix: '', label: 'Daily thali formats' },
      { value: 200, suffix: '', label: 'Founding member spots' }
    ],
    summary: 'Weora is a home-style meal subscription service for working professionals in Hinjawadi, Pune. I am building its full web platform: the brand site, daily menu, 22-day meal plans, ordering and a founding-member programme.',
    problem: 'People who move to Hinjawadi for work have long days and late evenings. Cooking becomes one more thing to worry about, and outside food is rarely healthy or consistent.',
    solution: 'A warm, premium web experience that makes subscribing easy: see today’s meal, compare plans, choose veg, mixed or non-veg, pick lunch, dinner or both, and order — with referrals and a Founding 200 membership built in.',
    features: [
      { title: 'Today’s meal', text: 'The day’s home-style thali with what is inside and the price.' },
      { title: '22-day plans', text: 'Green Everyday, Balanced Choice and Protein Everyday plans with GST-inclusive pricing.' },
      { title: 'Four thali formats', text: 'Standard Veg, Egg, Double Egg and Chicken, packed in 5-compartment eco containers.' },
      { title: 'Founding 200', text: 'The first 200 members get a P-series member ID and a year of free delivery.' },
      { title: 'Refer & earn', text: 'Friends who subscribe with your code — you both get a meal.' },
      { title: 'Location & slots', text: 'Delivery across Hinjawadi Phase 1 & 2 with fixed lunch and dinner windows.' },
      { title: 'Orders', text: 'Login, plan selection and order tracking from one account.' }
    ],
    stack: ['React', 'TypeScript', 'TanStack', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Lenis', 'React Hook Form', 'Zod', 'Firebase Hosting', 'Nodemailer'],
    process: [
      { step: 'Brand', text: 'Shaped a warm brand palette — ivory, evergreen and saffron — that feels like home.' },
      { step: 'Waitlist', text: 'Launched a landing page and founding-member waitlist to test demand.' },
      { step: 'Platform', text: 'Built menus, plans, referrals and ordering on top of it.' },
      { step: 'Launch', text: 'Finishing the last flows before the full launch.' }
    ],
    outcome: 'Weora’s platform is live with menus, plans and ordering, and the final pieces are in progress. It shows how I take a client from an idea and a waitlist to a working product.',
    gallery: ['images/projects/weora/1.jpg', 'images/projects/weora/2.jpg', 'images/projects/weora/3.jpg'],
    cover: 'images/projects/weora/cover.jpg',
    links: [
      { label: 'Visit Weora', url: 'https://weora-india.web.app' }
    ],
    testimonial: null
  },

  {
    // TODO(sujal): confirm CoachIQ description, features and stack (no repo available)
    slug: 'coachiq',
    name: 'CoachIQ',
    tagline: 'An AI coaching assistant, being proven at work.',
    kind: 'Work POC',
    client: 'Dynamisch LLP',
    status: 'building',
    statusLabel: 'Proof of concept · In progress',
    year: '2026',
    role: 'Junior Software Engineer · Proof of concept',
    platforms: ['Web'],
    categories: ['web', 'ai'],
    color: '#3A2E1F',
    textOnColor: '#F2EFE9',
    featured: false,
    order: 10,
    metrics: [],
    summary: 'CoachIQ is a proof of concept I am building at Dynamisch LLP, where I work as a Junior Software Engineer. The goal is to test whether an AI assistant can make coaching smarter and easier to scale before it becomes a full product.',
    problem: 'Coaching depends on time and attention, which are hard to scale. The team wanted to know quickly whether AI could help — without committing to a full build first.',
    solution: 'A focused proof of concept: a small, working version of the core idea that the team can try, measure and learn from. More details will be shared once the POC is complete.',
    features: [
      { title: 'Core AI flow', text: 'The main AI-assisted coaching flow, built end to end.' },
      { title: 'Fast iteration', text: 'Built to change quickly as the team gives feedback.' },
      { title: 'Measurable', text: 'Designed so the team can judge whether the idea works.' },
      { title: 'Ready to grow', text: 'Structured so it can become a full product if the POC succeeds.' }
    ],
    stack: ['AI APIs', 'Web'],
    process: [
      { step: 'Frame', text: 'Defined the question the POC needs to answer.' },
      { step: 'Build', text: 'Building the smallest version that proves the idea.' },
      { step: 'Evaluate', text: 'Testing it with the team and deciding the next step.' }
    ],
    outcome: 'Work in progress. This page will be updated once the proof of concept is complete.',
    gallery: [],
    cover: null,
    links: [],
    testimonial: null
  },

  {
    slug: 'delegra',
    name: 'Delegra',
    logo: 'images/projects/delegra/logo-dark.svg',
    tagline: 'Orchestrate every agent — on the AI plans you already have.',
    kind: 'Own product',
    client: null,
    status: 'live',
    statusLabel: 'Open source · Runs locally',
    year: '2026',
    role: 'Creator · Design & Engineering',
    platforms: ['Web'],
    categories: ['web', 'ai', 'automation'],
    color: '#1B1640',
    textOnColor: '#F2EFE9',
    featured: true,
    order: 4,
    metrics: [
      { value: 18, suffix: '', label: 'Ready-made specialist agents' },
      { value: 0, suffix: '', label: 'API keys needed' }
    ],
    summary: 'Delegra is a local web app that runs Claude Code and Antigravity agents across any project on your computer — using the AI plans you already pay for, with no API keys. You split work into steps and give each step to the cheapest agent that can do it well.',
    problem: 'Most coding work does not need the most expensive model, but switching models by hand is slow, and running agents through APIs means surprise bills and stored keys.',
    solution: 'Delegra drives the Claude Code and Antigravity CLIs that are already signed in on your machine. An n8n-style workflow editor routes each step to the right model and effort level — Haiku or Gemini Flash to research, Sonnet to build, Opus to review — and you watch it all happen live.',
    features: [
      { title: 'Workflow editor', text: 'An n8n-style canvas with Trigger, Claude agent, If, Merge and Sticky note nodes, each with its own model and file access.' },
      { title: 'Model router', text: 'Give every step the cheapest model and effort level that can do it well.' },
      { title: 'Agent library', text: '18 specialists — Tech Lead, Architect, QA, Security Reviewer, Debugger, DevOps and more.' },
      { title: 'Project chat', text: 'Chats are Claude Code sessions, so they continue in the terminal or IDE.' },
      { title: 'Tasks & executions', text: 'Live activity, changed files, tokens and duration, with Run, Stop and Re-run.' },
      { title: 'Access levels', text: 'Read only, Edit files or Full access per project — credentials are never stored.' },
      { title: 'Analytics', text: 'Token use by model, success rate and 7-day activity.' }
    ],
    stack: ['Next.js 16', 'React', 'TypeScript', 'Tailwind CSS 4', 'React Flow', 'shadcn/ui', 'Claude Code CLI', 'Antigravity CLI'],
    process: [
      { step: 'Idea', text: 'Wanted to use cheaper models for simple steps without juggling terminals.' },
      { step: 'Engine', text: 'Built a local runner that starts one CLI process per step with safe defaults.' },
      { step: 'Editor', text: 'Added an n8n-style canvas, agent library and live execution view.' },
      { step: 'Open source', text: 'Released it on GitHub with a step-by-step guide inside the app.' }
    ],
    outcome: 'Delegra runs entirely on your own machine and turns several AI subscriptions into one coordinated team of agents — token-lean by design.',
    gallery: ['images/projects/delegra/1.jpg', 'images/projects/delegra/2.jpg', 'images/projects/delegra/3.jpg'],
    cover: 'images/projects/delegra/cover.jpg',
    links: [
      { label: 'GitHub', url: 'https://github.com/Sujay-Dynamisch/Delegra' }
    ],
    testimonial: null
  },

  {
    slug: 'open-source',
    name: 'Open-source packages',
    tagline: 'Flutter & Dart packages on pub.dev, published by creoai.in.',
    kind: 'Open source',
    client: 'Creoai.ai',
    status: 'live',
    statusLabel: 'Live on pub.dev · 160/160 points',
    year: '2026',
    role: 'Author & maintainer',
    platforms: ['Android', 'iOS', 'Web', 'Desktop'],
    categories: ['mobile', 'ai'],
    color: '#14304A',
    textOnColor: '#F2EFE9',
    featured: false,
    order: 11,
    metrics: [
      { value: 3, suffix: '', label: 'Published packages' },
      { value: 160, suffix: '/160', label: 'pub.dev points each' },
      { value: 1200, suffix: '+', label: 'Downloads in 30 days' }
    ],
    summary: 'Three Flutter and Dart packages I publish on pub.dev under the verified creoai.in publisher. Each one scores the full 160/160 pub.dev points.',
    problem: 'Flutter developers keep rebuilding the same hard pieces — OTA updates, AI chat screens and good rules for AI coding agents.',
    solution: 'I package what I build into reusable, well-documented libraries with MIT licenses, so other developers can add these features in minutes.',
    features: [
      { title: 'fireota', text: 'Over-the-air updates for Flutter: Dart code push on Android, asset and config updates on Android and iOS, signed releases, staged rollouts and rollback.' },
      { title: 'omnichat_ui', text: 'A complete AI chat app in one Flutter widget — streaming, saved conversations and any provider (OpenAI, Anthropic, Gemini, Ollama).' },
      { title: 'flutter_agent_skills', text: 'Flutter-aware skills and project rules for AI coding agents like Claude Code and Codex, installed with one command.' },
      { title: 'Quality first', text: 'Full 160/160 pub.dev points, null-safe, Dart 3 and multi-platform.' }
    ],
    stack: ['Flutter', 'Dart', 'Kotlin', 'Swift', 'pub.dev'],
    process: [
      { step: 'Extract', text: 'Pulled reusable pieces out of real products.' },
      { step: 'Polish', text: 'Wrote docs, examples and tests to reach full pub.dev points.' },
      { step: 'Publish', text: 'Released under the verified creoai.in publisher with MIT licenses.' }
    ],
    outcome: 'Three packages live on pub.dev with 1,200+ downloads in the last 30 days and the maximum pub.dev score.',
    gallery: [],
    cover: 'images/projects/packages/cover.jpg',
    links: [
      { label: 'fireota', url: 'https://pub.dev/packages/fireota' },
      { label: 'omnichat_ui', url: 'https://pub.dev/packages/omnichat_ui' },
      { label: 'flutter_agent_skills', url: 'https://pub.dev/packages/flutter_agent_skills' }
    ],
    testimonial: null
  },

  {
    slug: 'prasanna-caterers',
    name: 'Prasanna Caterers',
    tagline: 'A mess app that turned daily paperwork into a few taps.',
    kind: 'Client project',
    client: 'Prasanna Caterers',
    status: 'archived',
    statusLabel: 'Retired from production',
    year: '2025',
    role: 'Full-stack & Flutter engineering',
    platforms: ['Android', 'Web'],
    categories: ['mobile', 'web'],
    color: '#5B3A22',
    textOnColor: '#F2EFE9',
    featured: false,
    order: 12,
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
      { step: 'Launch', text: 'Published on the Play Store and moved the mess onto the new system. The app has since been taken down from production.' }
    ],
    outcome: 'The mess cut its manual work by more than 60%. Students saw clear bills and paid in seconds. The app ran in production for the mess and has now been retired.',
    gallery: [],
    cover: 'images/projects/prasanna.jpg',
    links: [],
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
    kind: 'Academic',
    client: null,
    status: 'live',
    statusLabel: 'Live',
    year: '2025',
    role: 'College project · Full-stack & AI',
    platforms: ['Web'],
    categories: ['web', 'ai', 'automation'],
    color: '#2F3034',
    textOnColor: '#F2EFE9',
    featured: false,
    order: 13,
    metrics: [],
    summary: 'WebTestPro is an AI web-testing platform that checks a website for performance, SEO, accessibility and security issues. I built it as a college project — from the interface to the automated testing pipeline.',
    problem: 'Testing a website properly takes many tools and a lot of time. Reports are long and technical, and teams often do not know what to fix first.',
    solution: 'The platform runs automated tests with Playwright and Python AI agents, then explains the results in plain language. I designed a mobile-first UI and automated Lighthouse checks so every report is consistent.',
    features: [
      { title: 'AI test agents', text: 'Python AI agents explore a site and find real issues.' },
      { title: 'Browser automation', text: 'Playwright runs tests in real browsers.' },
      { title: 'Lighthouse automation', text: 'Performance, SEO and accessibility scores run automatically.' },
      { title: 'Clear reports', text: 'Results explain what is wrong and what to fix first.' },
      { title: 'Cloud-ready', text: 'Docker-based services deployed on Google Cloud (GCP), with n8n workflows.' }
    ],
    stack: ['Next.js', 'Python', 'AI agents', 'n8n', 'Playwright', 'Docker', 'GCP'],
    process: [
      { step: 'Idea', text: 'Set out to make website testing simple enough for anyone to act on.' },
      { step: 'Build', text: 'Built the Next.js app, Python AI agents and Playwright test runners.' },
      { step: 'Deploy', text: 'Containerised it with Docker and deployed on Google Cloud.' }
    ],
    outcome: 'A working AI testing platform, live on the web — and the project where I learned to combine AI agents, browser automation and cloud deployment in one product.',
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
    logo: 'images/projects/amrapali/logo.png',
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
    featured: true,
    order: 9,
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
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Framer Motion', 'i18next', 'n8n', 'WhatsApp API'],
    process: [
      { step: 'Brand', text: 'Captured the homestay\'s premium, family-friendly feel in the design.' },
      { step: 'Build', text: 'Built a fast website with galleries, location and contact options.' },
      { step: 'Automate', text: 'Designed the booking, payment and feedback flows in n8n.' }
    ],
    outcome: 'Amrapali Homestay now has a website that matches its premium vision, and bookings, payments and feedback run on WhatsApp without manual work.',
    gallery: [
      'images/projects/amrapali/2.jpg',
      'images/projects/amrapali/3.jpg',
      'images/projects/amrapali/4.jpg',
      'images/projects/n8n/amrapali.png'
    ],
    cover: 'images/projects/amrapali/cover.jpg',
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
  location: 'Thane, Maharashtra, India',
  locationShort: 'Thane, IN',
  timezone: 'Asia/Kolkata',
  available: true,
  email: 'khedekarsujay720@gmail.com',
  phone: '+91 9359742537',
  portrait: 'images/bg_1.png',
  resume: 'Sujal_Resume.pdf',
  socials: [
    { label: 'GitHub', url: 'https://github.com/Sujal-85' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/sujal-khedekar/' },
    { label: 'Play Store', url: 'https://play.google.com/store/apps/dev?id=9180043787061745803' },
    { label: 'WhatsApp', url: 'https://wa.me/919359742537' }
  ],

  education: [
    { period: '2022 — 2026', title: 'B.E. Information Technology', place: 'Finolex Academy of Management and Technology', detail: 'CGPA 9.40' },
    { period: 'HSC', title: 'Higher Secondary Certificate', place: 'DBJ College, Chiplun', detail: '85.5%' },
    { period: 'SSC', title: 'Secondary School Certificate', place: 'Paranjape Motiwale Highschool', detail: '94.2% · School rank 1' }
  ],

  experience: [
    { period: 'Jun 2026 — Present', role: 'Junior Software Engineer · React Native', company: 'Dynamisch LLP', location: 'Hinjawadi, Pune · On-site', impact: 'Building production mobile apps with React Native and Flutter — including the CoachIQ POC.' },
    { period: 'May 2026 — Present', role: 'Founder', company: 'Creoai.ai', location: 'Remote', impact: 'Running my own product studio — Flowza and apps and automations for client businesses.' },
    { period: 'Dec 2025 — Jun 2026', role: 'Full Stack Developer Intern', company: 'Aivalytics', location: 'Remote', impact: 'Building scalable modules and AI/ML API integrations, with 40% faster deployments.' },
    { period: 'Jun 2024', role: 'Web Developer Intern', company: 'Gadre Infotech', location: '', impact: 'Worked in a team of 6, cut server load time by 25% and shipped 10+ features.' }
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
    { value: 2, suffix: '', label: 'Companies' },
    { value: 600, suffix: '+', label: 'Flutter package downloads' },
    { value: 9.4, suffix: '', label: 'CGPA', decimals: 1 }
  ],

  testimonials: [
    {
      quote: 'Flowza now runs our whole WhatsApp follow-up — masterclass reminders, lead journeys and replies go out on their own. Sujal built exactly what our team needed and keeps improving it with us.',
      name: 'Swapnil Gautam',
      role: 'Transformation Coach · Flowza client',
      project: 'whatsapp-crm',
      photo: 'images/testimonials/swapnil_gautam.jpg'
    },
    {
      quote: 'Event enquiries on WhatsApp used to be chaos. With Flowza every lead lands in one inbox, gets tagged and is followed up automatically. Sujal understood our workflow and delivered fast.',
      name: 'Shamang Events LLP',
      role: 'Events company · Flowza client',
      project: 'whatsapp-crm',
      photo: 'images/testimonials/shamang_events.jpg',
      logo: true
    },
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
      // TODO(sujal): confirm this wording with Spring Clinic before going live
      quote: 'SpringOne put our patient records, the doctor’s queue and WhatsApp follow-ups in one simple app. Our team uses it every day, and Sujal understood how a clinic actually runs.',
      name: 'Spring Clinic',
      role: 'Springs Skin & Cosmetology Laser Clinic · SpringOne',
      project: 'springone',
      photo: 'images/testimonials/spring_clinic.jpg',
      logo: true
    }
  ]
};
