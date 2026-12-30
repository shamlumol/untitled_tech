// Order matches the wireframe 5-slot carousel:
// [Analytics (left peek)] [Shopcast] [CRM (center default)] [POS] [Billing (right peek)]

export const products = [
  {
    slug: "analytics",
    name: "Analytics",
    category: "Intelligence",
    badge: "Add-on",
    tagline: "Clear signals across every channel.",
    summary:
      "Quiet, real-time reporting that brings live broadcasts, store revenue, and repeat retention into a single executive view.",
    description:
      "Analytics eliminates fragmented spreadsheets. Every Shopcast drop, CRM touchpoint, and POS transaction streams into clean, decision-ready views so your leadership team sees what drives sustainable growth.",
    theme: {
      tint: "#F2F6FC",
      accent: "#3B6FA8",
      accentSoft: "#DCE8F7",
      border: "rgba(59, 111, 168, 0.18)",
    },
    icon: "barChart",
    metrics: [
      { value: "Real-time", label: "Data sync" },
      { value: "12+", label: "Core reports" },
      { value: "1-click", label: "CSV & PDF" },
    ],
    features: [
      {
        title: "Unified Revenue Ledger",
        desc: "Compare online launches, retail locations, and repeat customer orders side by side.",
        icon: "activity",
      },
      {
        title: "Inventory Forecasting",
        desc: "Receive timely alerts before high-velocity products run low ahead of peak demand.",
        icon: "bell",
      },
      {
        title: "Retention Cohorts",
        desc: "Understand how first-time visitors mature into long-term brand advocates.",
        icon: "sparkles",
      },
      {
        title: "Scheduled Briefings",
        desc: "Deliver concise weekly summaries directly to stakeholders with zero manual assembly.",
        icon: "send",
      },
    ],
    steps: [
      { num: "01", title: "Connect channels", desc: "Data streams automatically from Shopcast, CRM, and POS." },
      { num: "02", title: "Configure views", desc: "Pin the exact metrics that matter to your weekly rhythm." },
      { num: "03", title: "Act decisively", desc: "Share clean insights and adjust stock or campaigns immediately." },
    ],
    previewRows: [
      { label: "Repeat Revenue", value: "+34.2%", progress: 78 },
      { label: "Weekly Volume", value: "$18,420", progress: 86 },
      { label: "Live Conversion", value: "9.2%", progress: 64 },
    ],
  },
  {
    slug: "shopcast",
    name: "Shopcast",
    category: "Jewellery Shops",
    heroEyebrow: "Our own product · For jewellery shops",
    badge: "Own product",
    tagline: "Today's gold rate, ready to share.",
    cardCta: "Explore Shopcast",
    heroHeadline: "When the gold rate changes, your poster is already made.",
    summary:
      "Shopcast turns every gold and silver price change into a branded poster and video for your jewellery shop, ready to share in one tap.",
    description:
      "Shopcast updates gold and silver prices with the market and turns them into posters and videos with your shop's branding. Just tap share.",
    heroDescription:
      "Shopcast follows the gold and silver market for you. When the price changes, it creates new posters and videos with the latest rate and your shop's own branding. You just tap share.",
    primaryCta: { label: "See Shopcast in action", href: "#example" },
    secondaryCta: { label: "Get it for your shop", href: "#contact" },
    sectionOrder: "steps-first",
    hideGenericStats: true,
    theme: {
      tint: "#FCF4F1",
      accent: "#C8624D",
      accentSoft: "#F6DFD8",
      border: "rgba(200, 98, 77, 0.18)",
    },
    icon: "radio",
    metrics: [
      { value: "Auto", label: "Gold & silver rates" },
      { value: "Branded", label: "Posters & videos" },
      { value: "1-tap", label: "Ready to share" },
    ],
    featuresHeading: "What you get",
    features: [
      { title: "Automatic gold and silver rates", desc: "", icon: "zap" },
      { title: "Your name and logo on everything", desc: "", icon: "shield" },
      { title: "Posters", desc: "", icon: "messageCircle" },
      { title: "Videos", desc: "", icon: "play" },
    ],
    stepsHeading: "How it works",
    steps: [
      {
        num: "01",
        title: "The market moves.",
        desc: "Shopcast updates the gold and silver prices automatically.",
      },
      {
        num: "02",
        title: "Your posters and videos are made.",
        desc: "Your name, your logo, your style, with the new rate already on them.",
      },
      {
        num: "03",
        title: "You share in one tap.",
        desc: "Your customers hear today's rate from you.",
      },
    ],
    stepsFootnote: "No checking rates. No designer. No editing.",
    whatYouGet: [
      "Automatic gold and silver rates",
      "Your name and logo on everything",
      "Posters",
      "Videos",
    ],
    example: {
      eyebrow: "Example",
      title: "",
      placeholder: "Real poster and video made with Shopcast",
    },
    closing: {
      primaryCta: { label: "Get it for your shop", href: "#contact" },
    },
    previewRows: [],
  },
  {
    slug: "crm",
    name: "CRM",
    category: "Relationships",
    badge: "Flagship",
    tagline: "Every customer, quote and follow-up in one place.",
    cardCta: "Explore",
    heroHeadline: "A CRM built around how you work.",
    summary:
      "Your customers, quotes and follow-ups in one place, set up around the steps your team already follows.",
    description: "",
    heroDescription:
      "Your customers, quotes and follow-ups in one place, set up around the steps your team already follows.",
    primaryCta: { label: "Get a quote", href: "#contact" },
    secondaryCta: { label: "See a real one", href: "#example" },
    hideGenericStats: true,
    hideHeroTagline: true,
    theme: {
      tint: "#F4F3FC",
      accent: "#5B54C7",
      accentSoft: "#E3E0F9",
      border: "rgba(91, 84, 199, 0.20)",
    },
    icon: "users",
    metrics: [
      { value: "~1 week", label: "Typical setup" },
      { value: "Custom", label: "Your workflow" },
      { value: "Free", label: "Launch support" },
    ],
    problem: {
      eyebrow: "The problem",
      heading: "Still running on spreadsheets?",
      text: "Notes on paper. Five versions of one file. A renewal nobody remembered. We bring it all into one system your whole team can use.",
    },
    featuresHeading: "What it can do",
    features: [
      {
        title: "Customers",
        desc: "Every detail and past conversation on one page.",
        icon: "users",
      },
      {
        title: "Follow-ups",
        desc: "See who to call today, and why.",
        icon: "bell",
      },
      {
        title: "Quotations",
        desc: "Create, send and track them.",
        icon: "fileText",
      },
      {
        title: "Renewals",
        desc: "Know what's expiring before it does.",
        icon: "refresh",
      },
      {
        title: "Dashboard",
        desc: "The numbers you care about, at a glance.",
        icon: "layers",
      },
      {
        title: "Excel",
        desc: "Bring in your old sheets and export any time.",
        icon: "kanban",
      },
    ],
    madeYours: {
      eyebrow: "Made yours",
      heading: "Your brand. Your modules. Your workflow. Your rules.",
      text: "Choose only what you need. We add your logo, name things the way your team does, and decide with you who can see what.",
    },
    example: {
      eyebrow: "Real example",
      title: "BeSafe Insurance & PUC",
      text: "Customers, vehicles, insurance, PUC renewals and follow-ups, all in one system we built for them.",
      privacyNote: "Client names, phone numbers & vehicle numbers are permanently hidden.",
      screenshots: [
        { label: "Dashboard", src: "/crm/dashboard.jpg", alt: "BeSafe CRM Dashboard & Renewal Overview (client data hidden)" },
        { label: "Vehicles", src: "/crm/vehicles.jpg", alt: "BeSafe CRM Vehicle Registry (client data hidden)" },
        { label: "PUC Management", src: "/crm/puc.jpg", alt: "BeSafe CRM PUC Certificate Management (client data hidden)" },
        { label: "Insurance", src: "/crm/insurance.jpg", alt: "BeSafe CRM Vehicle Insurance Management (client data hidden)" },
        { label: "Follow-ups", src: "/crm/followups.jpg", alt: "BeSafe CRM Customer Follow-up Log (client data hidden)" },
      ],
    },
    stepsHeading: "How it works",
    steps: [
      { num: "01", title: "We listen.", desc: "You show us how you work today." },
      { num: "02", title: "We design.", desc: "You see the screens before we build." },
      { num: "03", title: "We build.", desc: "You try it and tell us what to change." },
      { num: "04", title: "We launch.", desc: "We move your data in and train your team." },
    ],
    faqs: [
      {
        q: "How much does a CRM cost?",
        a: "It depends on what you need it to do. Tell us how you work today and we'll send you a quote.",
        cta: { label: "Get a quote", href: "#contact" },
      },
      {
        q: "How long does it take?",
        a: "Most CRMs are ready in about a week. If yours needs more, we tell you before we start.",
      },
      {
        q: "Can you move our old data in?",
        a: "Yes. Send us your Excel sheets and we bring your customers and records into the new system.",
      },
      {
        q: "Will you train our team?",
        a: "Yes. We show your team how to use it before you go live.",
      },
      {
        q: "What happens after launch?",
        a: "Support is free. If something isn't working or you have a question, call or message us.",
      },
    ],
    closing: {
      heading: "Tell us how you track customers today.",
      text: "We'll show you what it could look like in one system.",
      primaryCta: { label: "Get a quote", href: "#contact" },
      whatsappCta: {
        label: "WhatsApp 7012468006",
        href: "https://wa.me/917012468006",
      },
    },
    previewRows: [],
  },
  {
    slug: "pos",
    name: "POS",
    category: "Point of Sale",
    badge: "Retail",
    tagline: "Effortless checkout at every counter.",
    summary:
      "A fast, refined register engineered for flagship stores and pop-ups — complete with offline resilience and digital receipts.",
    description:
      "Designed for speed without visual noise, POS gives store associates an intuitive touch interface paired with deep CRM context. Recognize returning clients, apply loyalty credits, and process payments reliably even offline.",
    theme: {
      tint: "#F1F9F7",
      accent: "#1F7A6D",
      accentSoft: "#D6EFEA",
      border: "rgba(31, 122, 109, 0.18)",
    },
    icon: "creditCard",
    metrics: [
      { value: "1.8s", label: "Tap checkout" },
      { value: "Offline", label: "Queue sync" },
      { value: "Any device", label: "Flexible setup" },
    ],
    features: [
      {
        title: "Calm Touch Interface",
        desc: "Clear typography and logical layout let new staff check out customers accurately right away.",
        icon: "touch",
      },
      {
        title: "Offline Continuity",
        desc: "Process transactions smoothly through connectivity drops with automatic reconciliation.",
        icon: "wifi",
      },
      {
        title: "Integrated Client Lookup",
        desc: "Surface customer history, preferences, and loyalty balances right inside checkout.",
        icon: "users",
      },
      {
        title: "Clean Digital Receipts",
        desc: "Send understated branded receipts via email or SMS with one tap.",
        icon: "receipt",
      },
    ],
    steps: [
      { num: "01", title: "Launch anywhere", desc: "Open your synced catalog on tablet, desktop, or handheld." },
      { num: "02", title: "Complete checkout", desc: "Scan items, attach a customer profile, and accept any tender." },
      { num: "03", title: "Reconcile cleanly", desc: "Close shifts with instant reporting and updated inventory." },
    ],
    previewRows: [
      { label: "Daily Transactions", value: "214", progress: 82 },
      { label: "Avg Checkout", value: "1.8s", progress: 94 },
      { label: "Digital Receipts", value: "79%", progress: 79 },
    ],
  },
  {
    slug: "billing",
    name: "Billing",
    category: "Payments",
    badge: "Add-on",
    tagline: "Crisp invoicing and predictable payouts.",
    summary:
      "Send polished invoices, manage recurring plans, and track settlements from one quiet financial workspace.",
    description:
      "Billing simplifies wholesale orders, retainers, and recurring memberships. Produce clean branded invoices in seconds, automate polite reminders, and monitor payouts with complete clarity.",
    theme: {
      tint: "#FBF8F1",
      accent: "#9E7830",
      accentSoft: "#F2E7CF",
      border: "rgba(158, 120, 48, 0.18)",
    },
    icon: "receipt",
    metrics: [
      { value: "2.4×", label: "Faster payment" },
      { value: "Automated", label: "Reminders" },
      { value: "Tax ready", label: "Exports" },
    ],
    features: [
      {
        title: "Refined Invoices",
        desc: "Deliver crisp, mobile-ready invoices that reflect the quality of your brand.",
        icon: "fileText",
      },
      {
        title: "Recurring Plans",
        desc: "Automate memberships, wholesale replenishment, and scheduled retainers.",
        icon: "refresh",
      },
      {
        title: "Polite Reminders",
        desc: "Keep cashflow healthy with understated, automated follow-up emails.",
        icon: "bell",
      },
      {
        title: "Settlement Visibility",
        desc: "Track cleared, pending, and scheduled payouts in one transparent ledger.",
        icon: "shield",
      },
    ],
    steps: [
      { num: "01", title: "Compose invoice", desc: "Pull catalog items or custom engagements directly into a draft." },
      { num: "02", title: "Deliver securely", desc: "Share via direct link or email with multiple payment methods." },
      { num: "03", title: "Sync automatically", desc: "Settled payments update CRM records and reports instantly." },
    ],
    previewRows: [
      { label: "On-Time Paid", value: "95%", progress: 95 },
      { label: "Active Plans", value: "68", progress: 68 },
      { label: "Monthly Volume", value: "$29,140", progress: 80 },
    ],
  },
];

export const DEFAULT_ACTIVE_INDEX = 2; // CRM centered, matching the wireframe

export function getProductBySlug(slug) {
  return products.find((p) => p.slug === slug);
}
