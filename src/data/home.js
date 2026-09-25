import iconChart from "../assets/homepage/icon-chart.webp";
import iconTarget from "../assets/homepage/icon-target.webp";
import iconInstagram from "../assets/homepage/icon-instagram.webp";
import iconHeart from "../assets/homepage/icon-heart.webp";

export const ORBIT_ICONS = [
  { src: iconInstagram, position: "left-[8%] top-[8%]", size: "clamp(46px,4.8vw,58px)" },
  { src: iconHeart, position: "right-[12%] top-[9%]", size: "clamp(52px,5.6vw,68px)" },
  { src: iconTarget, position: "right-[10%] bottom-[12%]", size: "clamp(58px,6.4vw,78px)" },
  { src: iconChart, position: "left-[16%] bottom-[14%]", size: "clamp(40px,4vw,52px)" },
];

export const SOLUTIONS = [
  {
    icon: "🔍",
    title: "SEO Optimization",
    desc: "Rank higher on search engines with technical SEO, content, and link-building strategies that compound over time.",
    tone: "card--orange",
    accent: "card-accent--orange",
  },
  {
    icon: "📣",
    title: "Performance Marketing",
    desc: "ROI-focused campaigns that drive qualified leads, increase conversions, and maximize your marketing investment.",
    tone: "card--sky",
    accent: "card-accent--sky",
  },
  {
    icon: "📊",
    title: "Analytics & Insights",
    desc: "Data-driven reporting so you always know what's working, what isn't, and where to invest next.",
    tone: "card--yellow",
    accent: "card-accent--yellow",
  },
];

export const GROWTH_STEPS = [
  { icon: "🎯", title: "Growth Strategy", desc: "Build a clear roadmap to scale your brand, attract the right audience, and achieve sustainable business growth.", tone: "card--orange" },
  { icon: "📈", title: "Data-Driven Execution", desc: "Every campaign is backed by insights and iteration, so budgets go where they perform best.", tone: "card--sky" },
  { icon: "🚀", title: "Ongoing Optimization", desc: "We don't stop at launch — we test, refine, and scale what works to keep momentum building.", tone: "card--yellow" },
];

export const TESTIMONIALS = [
  { name: "Sarah Thompson", role: "Marketing Manager, Bloom Cosmetics", stars: 5, tone: "card--orange", quote: "Within just a few months, our engagement doubled and we started receiving more qualified leads than ever before. The team's strategy and execution exceeded our expectations." },
  { name: "James Carter", role: "Founder, Growth Hub", stars: 4, tone: "card--sky", quote: "Sociesto brought clarity to our marketing. Every campaign felt intentional, and the results spoke for themselves within the first quarter." },
  { name: "Olivia Martin", role: "Business Owner, Martini Studio", stars: 5, tone: "card--yellow", quote: "Great communication, sharp creative, and real numbers to show for it. It genuinely feels like having an in-house growth team." },
];

export const PROCESS_STEPS = [
  { step: "01", title: "Discover", desc: "We dive into your brand, audience, and goals to uncover the opportunities that matter most.", tone: "card--orange" },
  { step: "02", title: "Strategize", desc: "A tailored roadmap — channels, messaging, and milestones — built around what actually moves your numbers.", tone: "card--sky" },
  { step: "03", title: "Execute", desc: "Our team designs, builds, and launches campaigns with precision, speed, and attention to detail.", tone: "card--yellow" },
  { step: "04", title: "Optimize", desc: "We track performance closely and refine continuously, so results keep compounding month over month.", tone: "card--mint" },
];

export const INDUSTRIES = [
  { name: "E-commerce", detail: "Conversion-first growth for product-led brands.", tone: "card--orange", accent: "card-accent--orange" },
  { name: "SaaS & Tech", detail: "Demand generation and lifecycle campaigns that scale.", tone: "card--sky", accent: "card-accent--sky" },
  { name: "Hospitality", detail: "Guest experience and bookings that keep momentum high.", tone: "card--yellow", accent: "card-accent--yellow" },
  { name: "Healthcare", detail: "Trust-led messaging for modern care brands.", tone: "card--mint", accent: "card-accent--mint" },
  { name: "Real Estate", detail: "Visibility and lead quality for ambitious property brands.", tone: "card--orange", accent: "card-accent--orange" },
  { name: "Fashion & Beauty", detail: "Creative storytelling that converts scrolls into sales.", tone: "card--sky", accent: "card-accent--sky" },
];

export const HOME_FAQS = [
  { q: "How quickly can we get started?", a: "Most projects kick off within one to two weeks of our first call, depending on current scope and capacity." },
  { q: "Do you work with small businesses?", a: "Yes — we work with brands of every size, from early-stage startups to established enterprises." },
  { q: "What makes Sociesto different?", a: "We pair creative thinking with rigorous data — every campaign is designed to be both memorable and measurable." },
  { q: "Is there a minimum contract length?", a: "No long lock-ins. Most clients work with us month-to-month once the initial strategy phase wraps up." },
];
