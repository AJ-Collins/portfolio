// The address is stored backwards and only assembled in the browser, so it never
// appears as plain text in the page source or the JavaScript bundle, where
// address-harvesting bots look for it.
const reversedEmail = "moc.liamg@452jaollocorpik";
const decodeEmail = () => reversedEmail.split("").reverse().join("");

export const profile = {
  name: "Collins Kiprotich",
  role: "Software Engineer",
  location: "Mombasa, Kenya",
  get email() {
    return decodeEmail();
  },
  whatsapp: "+254 726 279 607",
  whatsappUrl: "https://wa.me/254726279607",
  github: "https://github.com/AJ-Collins",
  githubLabel: "github.com/AJ-Collins",
  resume: "/resume/Collins_Kiprotich.pdf",
};

export type Publication = {
  title: string;
  short: string;
  journal: string;
  issue: string;
  year: string;
  doi: string;
  role: string;
  summary: string;
  facts: { value: string; label: string }[];
  methods: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
};

export const publications: Publication[] = [
  {
    title:
      "Building a Transformer-Based Neural Machine Translation System for English–Kibajuni Translation",
    short: "English → Kibajuni neural machine translation",
    journal: "South Sahara Multidisciplinary Journal",
    issue: "Vol. 4 No. 1, pp. 26–39",
    year: "2026",
    doi: "10.61250/ssmj/v1.i4.2",
    role: "Co-author",
    summary:
      "A compact encoder–decoder Transformer for Kibajuni, an indigenous language of the Kenyan coast with almost no digital resources. Trained on a parallel corpus produced with the community, and small enough to translate in real time on modest hardware.",
    facts: [
      { value: "~10,000", label: "aligned sentence pairs" },
      { value: "6–8M", label: "model parameters" },
      { value: "27 MB", label: "deployed model size" },
    ],
    methods: [
      "PyTorch",
      "Custom Transformer",
      "BPE tokenisation",
      "Beam search",
      "AdamW + OneCycle LR",
      "Label smoothing",
      "Mixed precision",
      "Early stopping on BLEU",
    ],
    image: "/projects/ai4cch_languages.webp",
    imageAlt: "The AI translator for Kibajuni and Kipokomo on the Coastal Cultural Heritage site",
    imageCaption: "The translator, live on ai4cch.co.ke",
  },
  {
    title:
      "Photogrammetric 3D Digitisation of Bajuni and Pokomo Cultural Artefacts: A 65-Artefact Proof-of-Concept at Fort Jesus, Kenya",
    short: "3D digitisation of cultural artefacts",
    journal: "South Sahara Multidisciplinary Journal",
    issue: "Vol. 4 No. 1, pp. 220–243",
    year: "2026",
    doi: "10.61250/ssmj/v1.i4.12",
    role: "Co-author · 3D reconstruction, LAIPCH-K Technical Team",
    summary:
      "The capture-to-export pipeline used to turn museum artefacts at Fort Jesus into textured 3D models: photography, structure from motion, dense reconstruction, meshing, texturing and clean-up. Three toolchains were compared before settling on local processing.",
    facts: [
      { value: "65", label: "artefacts digitised" },
      { value: "7,283", label: "photographs across 44 artefacts" },
      { value: "80–210", label: "images per object" },
    ],
    methods: [
      "Photogrammetry",
      "Structure from motion",
      "Multi-view stereo",
      "3DF Zephyr",
      "Agisoft Metashape",
      "Mesh clean-up",
    ],
    image: "/projects/ai4cch_artifact.webp",
    imageAlt: "A Bajuni jahazi model in the Coastal Cultural Heritage collection",
    imageCaption: "A digitised Bajuni jahazi in the collection",
  },
];

export const aiWork = [
  {
    name: "Low-resource translation",
    detail:
      "Designing, training and shipping Transformer models where the data is measured in thousands of sentences, not millions.",
  },
  {
    name: "Voice assistants",
    detail:
      "Speech-to-text, LLM conversation and text-to-speech pipelines for Silvie, an English and German assistant for seniors.",
  },
  {
    name: "AI agents and tutors",
    detail:
      "LLM products with real users, such as Elimu AI, a tutor that explains school subjects in English, Swahili and Sheng.",
  },
  {
    name: "Models in production",
    detail:
      "Serving models behind web apps and APIs with Docker, sized to run in real time on modest hardware.",
  },
];

export type Project = {
  name: string;
  kind: string;
  description: string;
  tech: string[];
  category: "Platform" | "AI" | "Website";
  image: string;
  url?: string;
  urlLabel?: string;
};

export type FeaturedProject = Project & {
  year: string;
  client: string;
  points: string[];
  surfaces: { name: string; detail: string }[];
};

export const featured: FeaturedProject[] = [
  {
    name: "De-Grandeur Event Centre",
    kind: "Venue website, admin console and content studio",
    client: "Event venue · Nigeria",
    year: "2026",
    description:
      "Three products in one deployment: the public website, a staff admin console and a content studio (CMS). An enquiry on the website becomes a viewing, a priced proposal, a held date and finally a booked event, all tracked in the admin console.",
    surfaces: [
      { name: "Website", detail: "Venue, packages, gallery, book a viewing, request a proposal" },
      { name: "Admin console", detail: "Enquiries, viewings, date holds, proposals, pipeline, calendar, team and roles, audit log, analytics" },
      { name: "Content studio (CMS)", detail: "Visual page builder, media library, gallery, FAQs, testimonials, email wording" },
    ],
    points: [
      "Booking pipeline: date held, deposit, contract, planning, delivered",
      "Private proposal links that clients accept or decline online",
      "Roles and permissions per staff member, with a full audit log",
      "Email outbox with a background worker; CI, staged releases and rollback",
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "PostgreSQL", "Prisma", "Redis", "S3 storage", "Docker", "Playwright"],
    category: "Platform",
    image: "/projects/degrandeur.webp",
    url: "https://degrandeur-event.com",
    urlLabel: "degrandeur-event.com",
  },
  {
    name: "SteadyGrid Engineering Group",
    kind: "Solar and energy webshop",
    client: "Energy company · Nairobi",
    year: "2026",
    description:
      "A solar storefront, an admin console and a content studio (CMS) in one deployment. Customers buy batteries, solar kits and electrical gear online; staff run products, orders and payments; the content editor runs every page without a developer.",
    surfaces: [
      { name: "Storefront", detail: "Shop, search, cart, checkout, customer accounts, blog" },
      { name: "Admin console", detail: "Products, stock, orders, payments, quotations, delivery notes and finance exports, users and roles" },
      { name: "Content studio (CMS)", detail: "Pages, menus, scheduled promotional posters, product presentation, drafts, preview and undo" },
    ],
    points: [
      "M-Pesa STK Push and card payments, confirmed server-to-server",
      "Payments ledger, refunds register and Excel exports for finance",
      "Quotations and site assessments that end in an ordinary paid order",
      "Email and SMS notifications sent by a background worker",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Redis", "M-Pesa", "Tailwind CSS", "Docker", "Vitest"],
    category: "Platform",
    image: "/projects/steadygrid.webp",
    url: "https://steadygridgroup.com",
    urlLabel: "steadygridgroup.com",
  },
  {
    name: "Coastal Cultural Heritage (AI4CCH)",
    kind: "AI-powered digital archive and virtual museum",
    client: "LAIPCH-K · Technical University of Mombasa with the National Museums of Kenya",
    year: "2026",
    description:
      "A digital home for Bajuni and Pokomo heritage: artefacts digitised in 3D, recordings from elders, an AI translator for Kibajuni and Kipokomo, and a walk-through virtual museum with a spoken guide. Built with the LAIPCH-K technical team.",
    surfaces: [
      { name: "Public archive", detail: "Collection, stories and songs, languages, learning, search" },
      { name: "Contributor studio", detail: "Sign-in area where records are catalogued, reviewed by curators and published" },
      { name: "Virtual museum", detail: "Walk-through 3D galleries with a spoken guide" },
    ],
    points: [
      "96 archive records and 65 interactive 3D models",
      "AI translator between English, Kibajuni and Kipokomo",
      "Virtual museum guide in English, Kiswahili and Kibajuni",
      "Learning section aligned with Kenya's CBC curriculum",
    ],
    tech: ["Next.js", "PyTorch", "Transformer NMT", "WebGL 3D", "Photogrammetry"],
    category: "AI",
    image: "/projects/ai4cch.webp",
    url: "https://ai4cch.co.ke",
    urlLabel: "ai4cch.co.ke",
  },
  {
    name: "HuZlers BiZ",
    kind: "Music collective website and store",
    client: "13-member music collective · Mombasa",
    year: "2026",
    description:
      "The home of an East African collective and its album From Africa to Za World. Artist profiles, a talent submission flow, booking enquiries, a press and media kit, and a merchandise store.",
    surfaces: [
      { name: "Website", detail: "Album, artist profiles, sound, talent, booking, press and media kit" },
      { name: "WordPress admin", detail: "Text, media, routes, forms and products all editable without code" },
      { name: "Store", detail: "Merchandise with cart and checkout" },
    ],
    points: [
      "Custom-designed pages on top of the Avada builder",
      "Multi-step talent submission and booking forms",
      "Media kit with downloadable press files",
      "Gear shop with cart and checkout",
    ],
    tech: ["WordPress", "Avada", "WooCommerce", "Custom CSS", "JavaScript"],
    category: "Website",
    image: "/projects/huzlers.webp",
    url: "https://huzlers.biz",
    urlLabel: "huzlers.biz",
  },
];

export const projects: Project[] = [
  {
    name: "Silvie",
    kind: "AI voice assistant for seniors",
    description:
      "A private, natural voice assistant in English and German with real-time speech-to-text, LLM conversation and text-to-speech.",
    tech: ["Python", "Whisper", "TTS", "LLM", "React", "PostgreSQL", "Socket.io", "Docker"],
    category: "AI",
    image: "/projects/silvie_ai.webp",
    url: "https://silvie.youwel.app",
  },
  {
    name: "Elimu AI",
    kind: "Personalised learning assistant",
    description:
      "An AI tutor for East African students that teaches in English, Swahili and Sheng, using local analogies and generated practice.",
    tech: ["React", "TypeScript", "Framer Motion", "Gemini"],
    category: "AI",
    image: "/projects/elimu_ai.webp",
    url: "https://elimu-ai-tau.vercel.app",
  },
  {
    name: "IUWEL",
    kind: "Community platform for people aged 60+",
    description:
      "A secure, easy-to-use meeting platform for seniors in Germany and Africa, with real-time chat and simple navigation.",
    tech: ["Vue.js", "Node.js", "MySQL", "MongoDB", "Socket.io", "Docker"],
    category: "Platform",
    image: "/projects/youwel_app.webp",
    url: "https://iuwel.com",
  },
  {
    name: "Sauti Connect",
    kind: "Company and investor marketplace",
    description:
      "Companies post funding-ready projects; investors discover them, track funding progress and connect securely, in several currencies.",
    tech: ["React", "Node.js", "MySQL", "Socket.io", "Docker"],
    category: "Platform",
    image: "/projects/sauti_connect.webp",
    url: "https://www.sauticonnect.africa/",
  },
  {
    name: "TUM Conference & Innovation System",
    kind: "University event platform",
    description:
      "The platform for the Technical University of Mombasa's Multidisciplinary Conference and Innovation Week: themes, speakers, deadlines and submissions.",
    tech: ["Laravel", "MSSQL", "Tailwind CSS", "JavaScript"],
    category: "Platform",
    image: "/projects/conference_tum.webp",
    url: "https://conference.tum.ac.ke/",
  },
  {
    name: "FoodBridge Kenya",
    kind: "Community food rescue",
    description:
      "Connects surplus food from hotels and restaurants to families in need, with volunteer sign-up, alerts, impact tracking and M-Pesa.",
    tech: ["React", "Python", "FastAPI", "MongoDB", "MySQL"],
    category: "Platform",
    image: "/projects/foodbridge_kenya.webp",
    url: "https://harvest-hope-links.lovable.app",
  },
  {
    name: "Dr.Net Technology Labs",
    kind: "Internet service provider",
    description:
      "Packages, hotspot services, coverage areas and installation booking for an ISP connecting rural towns, islands and schools in Homa Bay County.",
    tech: ["Vue.js", "Node.js", "MySQL", "Tailwind CSS"],
    category: "Website",
    image: "/projects/drnet_labs.webp",
    url: "https://drnet.co.ke",
  },
  {
    name: "TopRich Oils",
    kind: "Lubricants manufacturer",
    description:
      "Product categories, toll blending services, quality standards and a quotation flow for customers across Kenya.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/toprich_oils.webp",
    url: "https://toprichoils.com",
  },
  {
    name: "Coast Safari Hotel",
    kind: "Boutique hotel, Mombasa",
    description:
      "Rooms and suites, amenities, restaurant, guest reviews and a booking enquiry form for a three-star hotel in Mombasa's centre.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/coast_safari_hotel.webp",
    url: "https://coast-safari-web.lovable.app",
  },
  {
    name: "Jambo Paradise Hotel",
    kind: "Hotel, Mombasa",
    description:
      "Room listings and prices, restaurant and sports bar, gallery, questions and answers, and a reservation enquiry form.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/jambo_paradise_hotel.webp",
    url: "https://jambo-coastal-charm.lovable.app",
  },
  {
    name: "The Ivory Suites",
    kind: "Boutique hotel, Mombasa",
    description:
      "Suite listings and prices, on-site dining, guest reviews, nearby attractions and reservations.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/ivory_suites.webp",
    url: "https://ivory-suite-showcase.lovable.app",
  },
  {
    name: "Pontoon Residence & Suites",
    kind: "Boutique hotel, Nyali",
    description:
      "Luxury suites, room types, amenities, photo gallery, guest reviews and an integrated booking form.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/pontoon_residence.webp",
    url: "https://pontoon-coastal-haven.lovable.app/",
  },
  {
    name: "Moiz Boutique",
    kind: "Fashion and souvenirs, Shanzu",
    description:
      "Curated collections of African fashion, jewellery, fabrics and Kenyan souvenirs, with enquiries and delivery options.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/moiz_boutique.webp",
    url: "https://coastal-chic-moiz.lovable.app",
  },
  {
    name: "ROOFS",
    kind: "Roofing specialists, North London",
    description:
      "Services, customer reviews and a free quote request form for an insured roofing company in Muswell Hill.",
    tech: ["React", "Tailwind CSS"],
    category: "Website",
    image: "/projects/roofs_london.webp",
    url: "https://roof-rocks-london.lovable.app",
  },
];

export const experience = [
  {
    title: "Backend & DevOps Engineering Intern",
    org: "PenPay Limited",
    place: "Nairobi, Kenya",
    period: "Aug 2026 – Oct 2026",
    points: [
      "Backend systems, APIs and services for a payments and creator-monetisation platform.",
      "DevOps infrastructure, CI/CD deployment pipelines and system reliability.",
      "Architecture discussions, code reviews, monitoring and incident diagnosis.",
    ],
  },
  {
    title: "Software Engineer (Freelance)",
    org: "Self-employed",
    place: "Clients in East Africa, Nigeria and Germany",
    period: "2024 – Present",
    points: [
      "Full-stack web and mobile apps, from design to deployment and handover.",
      "REST APIs with Python, Node.js and Laravel; interfaces with React, Next.js, Vue.js and Tailwind CSS.",
      "Payment integrations: M-Pesa STK Push, SEPA transfers, escrow flows and webhooks.",
    ],
  },
  {
    title: "Technical Team, LAIPCH-K Research Project",
    org: "Technical University of Mombasa",
    place: "with the National Museums of Kenya",
    period: "2026",
    points: [
      "Worked on the English–Kibajuni translation model and co-authored the paper.",
      "Reconstructed 65 Bajuni and Pokomo artefacts in 3D at Fort Jesus.",
    ],
  },
  {
    title: "Full-Stack Web Developer",
    org: "Technical University of Mombasa",
    place: "Mombasa, Kenya",
    period: "",
    points: [
      "Research paper submission system (Laravel, MSSQL, Redis rate limiting).",
      "TUM Conference & Innovation System, the university's event management platform.",
    ],
  },
  {
    title: "Full-Stack Web Developer",
    org: "Dr.Net Technologies",
    place: "Homa Bay County, Kenya",
    period: "",
    points: ["ISP and Wi-Fi user management platform (Node.js, Vue.js, MySQL)."],
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "PHP", "C", "C++", "C#", "Java"] },
  { group: "Frontend", items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Backend", items: ["Node.js", "Laravel", "Django", "Flask", "Yii", "REST APIs"] },
  { group: "AI & ML", items: ["PyTorch", "Transformers", "Deep learning", "AI agents", "Speech (STT/TTS)", "Data analysis"] },
  { group: "Databases", items: ["PostgreSQL", "MySQL", "MSSQL", "MongoDB", "Redis"] },
  { group: "Mobile", items: ["Flutter", "React Native"] },
  { group: "DevOps & tools", items: ["Docker", "Linux", "CI/CD", "Git", "GitHub Actions", "Webhooks"] },
  { group: "CMS & design", items: ["WordPress (Avada)", "Figma", "Responsive UI/UX"] },
];
