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
    category: "Live Commerce",
    badge: "Popular",
    tagline: "Elevated live selling, seamlessly synced.",
    summary:
      "Host refined product showcases with pinned checkout cards and real-time chat — connected directly to live inventory.",
    description:
      "Shopcast turns product launches into intimate, shoppable broadcasts without complex production equipment. Shoppers purchase smoothly inside the stream while inventory reserves instantly across your retail locations.",
    theme: {
      tint: "#FCF4F1",
      accent: "#C8624D",
      accentSoft: "#F6DFD8",
      border: "rgba(200, 98, 77, 0.18)",
    },
    icon: "radio",
    metrics: [
      { value: "4.6×", label: "Conversion lift" },
      { value: "0.4s", label: "Pin latency" },
      { value: "Live", label: "Stock reserve" },
    ],
    features: [
      {
        title: "Seamless Product Pins",
        desc: "Surface clean product cards during your broadcast so viewers check out without leaving.",
        icon: "zap",
      },
      {
        title: "Moderated Live Chat",
        desc: "Field customer questions in real time with calm, organized host controls.",
        icon: "messageCircle",
      },
      {
        title: "Shoppable Replays",
        desc: "Archive every session automatically as an evergreen product showcase page.",
        icon: "play",
      },
      {
        title: "Unified Stock Pool",
        desc: "Live stream sales deduct immediately from the same catalog as your POS register.",
        icon: "shield",
      },
    ],
    steps: [
      { num: "01", title: "Curate lineup", desc: "Select featured products directly from your unified catalog." },
      { num: "02", title: "Broadcast cleanly", desc: "Go live under your own branded link with minimal overlays." },
      { num: "03", title: "Convert & archive", desc: "Orders flow to fulfillment while replays continue converting." },
    ],
    previewRows: [
      { label: "Active Viewers", value: "1,248", progress: 84 },
      { label: "Bag Additions", value: "392", progress: 72 },
      { label: "Sell-Through", value: "91%", progress: 91 },
    ],
  },
  {
    slug: "crm",
    name: "CRM",
    category: "Relationships",
    badge: "Flagship",
    tagline: "Every customer relationship, thoughtfully organized.",
    summary:
      "A calm, unified profile layer connecting purchase history, live interactions, follow-ups, and clienteling notes.",
    description:
      "CRM serves as the core of the Untitled Tech Solution suite. It quietly compiles rich profiles across Shopcast and POS — empowering your team to deliver personal service, track high-value accounts, and build lasting loyalty.",
    theme: {
      tint: "#F4F3FC",
      accent: "#5B54C7",
      accentSoft: "#E3E0F9",
      border: "rgba(91, 84, 199, 0.20)",
    },
    icon: "users",
    metrics: [
      { value: "360°", label: "Unified profile" },
      { value: "+42%", label: "Client retention" },
      { value: "2 min", label: "Setup time" },
    ],
    features: [
      {
        title: "Unified Customer Timelines",
        desc: "View in-store receipts, broadcast engagement, and private notes on one structured page.",
        icon: "layers",
      },
      {
        title: "Structured Pipelines",
        desc: "Manage VIP clienteling, wholesale accounts, and follow-ups across refined stages.",
        icon: "kanban",
      },
      {
        title: "Intelligent Segments",
        desc: "Automatically group loyal customers, seasonal buyers, and lapsed contacts for outreach.",
        icon: "heart",
      },
      {
        title: "Subtle Automations",
        desc: "Trigger timely thank-you notes, care guides, and restock reminders automatically.",
        icon: "sparkles",
      },
    ],
    steps: [
      { num: "01", title: "Consolidate records", desc: "Import existing contacts or let POS build profiles organically." },
      { num: "02", title: "Capture context", desc: "Track preferences, sizing, and touchpoints with minimal clicks." },
      { num: "03", title: "Deepen loyalty", desc: "Follow up thoughtfully and measure long-term repeat value." },
    ],
    previewRows: [
      { label: "VIP Retention", value: "88.4%", progress: 88 },
      { label: "Active Accounts", value: "146", progress: 76 },
      { label: "Pipeline Value", value: "$42,800", progress: 81 },
    ],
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
