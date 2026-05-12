// ─── Navbar ───────────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Services", href: "#features" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "About", href: "#about" },
];

// ─── Hero ─────────────────────────────────────────────────────────────────────
export const HERO = {
  badge: "Trusted by 1,000+ Bangalore Homebuyers",
  headline: "Buy Your Dream Home",
  headlineAccent: "Confidently.",
  subtext:
    "Propsoch guides you through every step — from shortlisting curated properties to negotiating the best price. No spam. No pressure. Just expert advice.",
  ctaPrimary: { label: "Get Started Free", href: "#features" },
  ctaSecondary: { label: "See How It Works", href: "#how-it-works" },
  stats: [
    { value: "2,750+", label: "Hours of Advice" },
    { value: "520M+", label: "Sq. Ft. Analyzed" },
    { value: "210+", label: "Partner Builders" },
    { value: "500+", label: "Projects Covered" },
  ],
};

// ─── How It Works ─────────────────────────────────────────────────────────────
export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Share Your Requirements",
    description:
      "Tell us your budget, preferred location, and must-haves. We listen — really listen — before suggesting anything.",
  },
  {
    step: "02",
    title: "Get Curated Options",
    description:
      "We shortlist only properties that genuinely match your needs, backed by data on fair pricing and builder reputation.",
  },
  {
    step: "03",
    title: "Visit & Evaluate",
    description:
      "Our property wizards accompany you on-site and give you honest assessments — even if it means saying 'skip this one'.",
  },
  {
    step: "04",
    title: "Negotiate & Close",
    description:
      "We negotiate on your behalf using market data and help you navigate paperwork, RERA checks, and legal due diligence.",
  },
];

// ─── Features / Services ──────────────────────────────────────────────────────
export const FEATURES = [
  {
    icon: "🧮",
    title: "Fair Price Calculator",
    description:
      "Know the actual market value of any property before making an offer. Our data-driven tool eliminates guesswork from negotiations.",
    tag: "Free Tool",
  },
  {
    icon: "📋",
    title: "In-Depth Property Reports",
    description:
      "Get comprehensive analysis covering RERA status, builder track record, location growth potential, and hidden risks.",
    tag: "Premium",
  },
  {
    icon: "🗺️",
    title: "Curated Site Visits",
    description:
      "We filter out irrelevant options so you only visit properties worth your weekend. An expert accompanies you to every visit.",
    tag: "Guided",
  },
  {
    icon: "🤝",
    title: "End-to-End Negotiation",
    description:
      "Our team negotiates with builders on your behalf, consistently securing prices below market rate for our clients.",
    tag: "High Impact",
  },
  {
    icon: "⚖️",
    title: "Legal Due Diligence",
    description:
      "We review all documents — from BDA approvals to encumbrance certificates — so you buy with complete confidence.",
    tag: "Peace of Mind",
  },
  {
    icon: "👤",
    title: "Dedicated Advisor",
    description:
      "A single point of contact who knows your file, responds promptly, and stays with you until keys are in your hands.",
    tag: "Personal",
  },
];

// ─── Testimonials ─────────────────────────────────────────────────────────────
export const TESTIMONIALS = [
  {
    name: "Abhipsha Jana",
    role: "Product Management",
    company: "TATA Communications",
    initial: "A",
    quote:
      "The real-estate market is full of brokers that will spam call you to death. PropSoch takes a refreshing approach with their advisory model.",
    rating: 5,
  },
  {
    name: "Pratik Dongaonkar",
    role: "Marketing Director",
    company: "TMRW",
    initial: "P",
    quote:
      "Fantastic team, they simplify and ease the process of decision making. At no point were they salesy or pushing you for a quick decision.",
    rating: 5,
  },
  {
    name: "Harviish Rao",
    role: "Senior Product Manager",
    company: "ThoughtSpot",
    initial: "H",
    quote:
      "I love the concept. From the very initial proposal to booking the property in just 3 weeks. Still can't believe how easy they made it.",
    rating: 5,
  },
  {
    name: "Vivek Locheb",
    role: "CEO",
    company: "Pincode",
    initial: "V",
    quote:
      "Ashish is very helpful and knowledgeable. He simplifies all the steps of home buying — someone you want in your corner during this process.",
    rating: 5,
  },
  {
    name: "Divya Bhansali",
    role: "Intelligent Homebuyer",
    company: "",
    initial: "D",
    quote:
      "It was not just like working with a consultant, but more like a partner who really cared about my investment. Their insights were invaluable.",
    rating: 5,
  },
  {
    name: "Ankit Khemka",
    role: "Vice President",
    company: "Controller",
    initial: "A",
    quote:
      "Prashant suggested a better project during site visits and negotiated to a price I am sure I couldn't have gotten on my own.",
    rating: 5,
  },
];

// ─── Footer ───────────────────────────────────────────────────────────────────
export const FOOTER = {
  tagline: "Bangalore's smartest real estate advisory for intelligent homebuyers.",
  links: [
    {
      heading: "Services",
      items: [
        { label: "Fair Price Calculator", href: "#" },
        { label: "Property Reports", href: "#" },
        { label: "Site Visits", href: "#" },
        { label: "Legal Due Diligence", href: "#" },
      ],
    },
    {
      heading: "Company",
      items: [
        { label: "About Us", href: "#" },
        { label: "How It Works", href: "#how-it-works" },
        { label: "Careers", href: "#" },
        { label: "Blog", href: "#" },
      ],
    },
    {
      heading: "Contact",
      items: [
        { label: "hello@propsoch.com", href: "mailto:hello@propsoch.com" },
        { label: "Bangalore, India", href: "#" },
        { label: "Twitter / X", href: "https://twitter.com/propsoch" },
        { label: "Instagram", href: "#" },
      ],
    },
  ],
  copyright: `© ${new Date().getFullYear()} Propsoch · Thinkr Proptech Private Limited`,
};
