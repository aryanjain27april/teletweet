import {
  Zap,
  Gauge,
  Code2,
  BadgeIndianRupee,
  Headset,
  BarChart3,
  MessageCircle,
  Radio,
  MessageSquareText,
  ShieldCheck,
  PhoneCall,
  PhoneMissed,
  Mail,
  ShoppingCart,
  Landmark,
  HeartPulse,
  GraduationCap,
  Building2,
  Plane,
  Truck,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

export const nav = [
  { label: "Services", href: "#solutions" },
  { label: "Why Us", href: "#why-us" },
  { label: "Use Cases", href: "#industries" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const heroBadges = [
  "WhatsApp Official Partner",
  "99.9% Delivery Reliability",
  "PAN India Coverage",
];

export const heroServices = [
  "Bulk SMS",
  "WhatsApp API",
  "RCS",
  "SMS API",
  "Premium WhatsApp",
  "Voice Calls",
  "Email",
];

export type Feature = { icon: LucideIcon; title: string; body: string; };

export const whyUs: Feature[] = [
  {
    icon: Zap,
    title: "Enterprise Infrastructure",
    body: "Tier-1 direct operator connections for 99.99% uptime and zero message drops at peak load.",
  },
  {
    icon: Gauge,
    title: "High-Speed Delivery",
    body: "Sub-2-second delivery for OTPs and alerts, so customers never wait on a critical code.",
  },
  {
    icon: Code2,
    title: "API-First Architecture",
    body: "Clean REST APIs and webhooks. Integrate your CRM, ERP, or app in minutes, not days.",
  },
  {
    icon: BadgeIndianRupee,
    title: "Transparent Pricing",
    body: "Pay-as-you-go. No setup fees, no hidden costs, and credits that never expire.",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    body: "24/7 priority support over WhatsApp and email from an engineering team that fixes fast.",
  },
  {
    icon: BarChart3,
    title: "Real-Time Analytics",
    body: "Live delivery logs, click tracking, and automatic retry logic for failed messages.",
  },
];

export type Solution = {
  id: string;
  icon: LucideIcon;
  name: string;
  body: string;
  points: string[];
  cta: string;
};

export const solutions: Solution[] = [
  {
    id: "whatsapp",
    icon: MessageCircle,
    name: "WhatsApp Business API",
    body: "Official, secure, scalable messaging — national and international — with Green Tick verification.",
    points: [
      "Promotional & transactional",
      "Chatbots & auto-replies",
      "Catalog buttons",
      "Green Tick assistance",
    ],
    cta: "Request WhatsApp Demo",
  },
  {
    id: "rcs",
    icon: Radio,
    name: "RCS Business Messaging",
    body: "The modern upgrade to SMS — rich media, trusted branding, and full interactivity.",
    points: [
      "Verified sender logo",
      "Rich cards & carousels",
      "Suggested actions",
      "Higher engagement",
    ],
    cta: "Start RCS Campaign",
  },
  {
    id: "sms",
    icon: MessageSquareText,
    name: "Bulk SMS Marketing",
    body: "Fast, reliable SMS on direct operator routes for promotional and transactional traffic.",
    points: [
      "Promotional & transactional",
      "DLT support",
      "Real-time reports",
      "Regional languages (Unicode)",
    ],
    cta: "Start SMS Campaign",
  },
  {
    id: "otp",
    icon: ShieldCheck,
    name: "OTP SMS",
    body: "Banking-grade authentication for apps and websites, delivered in seconds.",
    points: [
      "Ultra-fast delivery",
      "Auto-retry mechanism",
      "Simple API integration",
      "Global coverage",
    ],
    cta: "Integrate OTP API",
  },
  {
    id: "voice",
    icon: PhoneCall,
    name: "Bulk Voice Calls",
    body: "Automated voice broadcasts that reach customers with a human touch.",
    points: [
      "Pre-recorded messages",
      "Scheduled campaigns",
      "Interactive IVR",
      "Landline & mobile support",
    ],
    cta: "Launch Voice Campaign",
  },
  {
    id: "missed-call",
    icon: PhoneMissed,
    name: "Missed Call Alert",
    body: "A zero-cost lead-generation tool built for high-volume campaigns.",
    points: [
      "Dedicated virtual number",
      "Auto-reply SMS",
      "Lead export to CRM",
      "Real-time notifications",
    ],
    cta: "Activate Service",
  },
  {
    id: "email",
    icon: Mail,
    name: "Email Marketing",
    body: "High-deliverability campaigns for newsletters and transactional emails.",
    points: [
      "Drag & drop builder",
      "A/B testing",
      "Detailed analytics",
      "SMTP relay"
    ],
    cta: "Start Email Solutions",
  },
];

export const steps = [
  {
    num: "01",
    title: "Choose your service",
    body: "Pick WhatsApp, SMS, RCS, or Voice based on your goal.",
  },
  {
    num: "02",
    title: "Quick setup",
    body: "Create an account and complete basic KYC verification.",
  },
  {
    num: "03",
    title: "Integrate or upload",
    body: "Use our APIs, or upload contacts via Excel on the panel.",
  },
  {
    num: "04",
    title: "Launch & track",
    body: "Send your campaign and monitor results in real time.",
  },
];

export type Industry = { icon: LucideIcon; name: string; body: string; };

export const industries: Industry[] = [
  {
    icon: ShoppingCart,
    name: "E-Commerce & Retail",
    body: "Recover abandoned carts, send order updates, and run flash-sale campaigns.",
  },
  {
    icon: Landmark,
    name: "Banking & Finance",
    body: "Secure OTPs, real-time transaction alerts, and fraud notifications.",
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    body: "Automate appointment reminders, prescription alerts, and patient reports.",
  },
  {
    icon: GraduationCap,
    name: "Education & EdTech",
    body: "Notify students about schedules, results, and fee deadlines.",
  },
  {
    icon: Building2,
    name: "Real Estate",
    body: "Share listings, schedule visits, and automate lead follow-ups.",
  },
  {
    icon: Plane,
    name: "Travel & Hospitality",
    body: "Booking confirmations, flight-status updates, and check-in links.",
  },
  {
    icon: Truck,
    name: "Logistics",
    body: "Real-time shipment tracking, delivery coordination, and POD collection.",
  },
  {
    icon: Megaphone,
    name: "Political Campaigns",
    body: "Mass outreach for voter engagement, rally alerts, and volunteer coordination.",
  },
];

export const integrations = [
  "Shopify",
  "WooCommerce",
  "Salesforce",
  "Zoho",
  "HubSpot",
  "Zapier",
];

export type Testimonial = { quote: string; name: string; initials: string; role: string; };

export const testimonials: Testimonial[] = [
  {
    quote:
      "TeleTweet reduced our OTP failure rate to near zero. API response time is phenomenal compared to our previous provider.",
    name: "Aarav Sharma",
    initials: "AS",
    role: "Fintech, Bengaluru",
  },
  {
    quote:
      "Our WhatsApp promotional messages hit a 98% open rate. It transformed how we announce sales.",
    name: "Diya Patel",
    initials: "DP",
    role: "D2C Retail, Ahmedabad",
  },
  {
    quote:
      "Security was our top priority. Bank-grade encryption and DLT support made compliance a breeze.",
    name: "Vihaan Gupta",
    initials: "VG",
    role: "NBFC, Mumbai",
  },
  {
    quote:
      "We use automated voice calls for delivery scheduling. It saves us hundreds of man-hours every month.",
    name: "Ananya Reddy",
    initials: "AR",
    role: "Logistics, Hyderabad",
  },
  {
    quote:
      "Best platform for real-estate lead generation. The missed-call alert service works perfectly for our print ads.",
    name: "Rohan Verma",
    initials: "RV",
    role: "Real Estate, Pune",
  },
  {
    quote:
      "Support is based in India and understands TRAI regulations perfectly. Highly recommended.",
    name: "Ishaan Kumar",
    initials: "IK",
    role: "EdTech, Delhi",
  },
  {
    quote:
      "Appointment reminders over SMS and WhatsApp were integrated in a day. The documentation is excellent.",
    name: "Meera Iyer",
    initials: "MI",
    role: "Healthcare, Chennai",
  },
];

export const faqs = [
  {
    q: "Is TeleTweet compliant with TRAI & DLT regulations?",
    a: "Yes. We are a fully compliant telemarketer registered with major Indian operators, and we assist you with DLT registration and template approval.",
  },
  {
    q: "Is the WhatsApp API official?",
    a: "Absolutely. We offer the official WhatsApp Business API through a direct Meta partnership, enabling Green Tick verification for eligible businesses.",
  },
  {
    q: "How fast is OTP delivery in India?",
    a: "We use premium Tier-1 priority routes, so OTPs typically arrive within 2–5 seconds across all major Indian networks.",
  },
  {
    q: "Can I integrate with my existing CRM or website?",
    a: "Yes. We provide developer-friendly REST APIs, webhooks, and plugins for platforms like Shopify, WooCommerce, Zoho, and Magento.",
  },
  {
    q: "Do you offer a free trial?",
    a: "Yes. We offer a free trial with complimentary credits so you can test delivery speed and reliability before purchasing.",
  },
  {
    q: "What is the pricing model?",
    a: "A transparent pay-as-you-go model. You only pay for what you send. No monthly rentals or hidden fees.",
  },
];

export const pricingTiers = [
  {
    name: "Pay-As-You-Go",
    highlight: false,
    tagline: "For growing teams",
    features: [
      "No expiry on credits",
      "All channels included",
      "Real-time delivery reports",
      "REST API & webhooks",
    ],
    cta: "Get Free Demo",
  },
  {
    name: "Business",
    highlight: true,
    tagline: "Most popular",
    features: [
      "Everything in Pay-As-You-Go",
      "Volume-based rate discounts",
      "Dedicated account manager",
      "Priority 24/7 support",
    ],
    cta: "Get Free Demo",
  },
  {
    name: "Enterprise",
    highlight: false,
    tagline: "For high volume",
    features: [
      "Custom SLAs & routing",
      "Green Tick assistance",
      "On-boarding & migration help",
      "Custom integrations",
    ],
    cta: "Get Custom Quote",
  },
];

export const serviceOptions = [
  "WhatsApp Business API",
  "RCS Business Messaging",
  "Bulk SMS",
  "OTP Service",
  "Voice Call",
  "Missed Call Alert",
  "Email Marketing",
];
