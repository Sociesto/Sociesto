// Open roles data for the Careers page.
export const ROLES = [
  {
    slug: "senior-social-media-manager",
    title: "Senior Social Media Manager",
    department: "Social Media",
    location: "New Delhi, India (Hybrid)",
    type: "Full-time",
    experience: "4+ years",
    summary: "Own social strategy and content calendars for a portfolio of client brands, from concept through performance reporting.",
    description: "We're looking for a Senior Social Media Manager to lead strategy, content planning, and community growth across a portfolio of client accounts. You'll work closely with designers, copywriters, and paid media specialists to turn brand goals into scroll-stopping content that performs.",
    responsibilities: [
      "Own social strategy and monthly content calendars for 4–6 client brands",
      "Brief and direct designers/videographers on content production",
      "Track engagement, growth, and campaign performance; report monthly",
      "Stay ahead of platform trends and test new formats early",
      "Manage one junior social media associate",
    ],
    requirements: [
      "4+ years managing brand social accounts, agency experience a plus",
      "Strong portfolio of organic content strategy and results",
      "Comfortable presenting strategy and results directly to clients",
      "Familiarity with scheduling and analytics tools (Meta Business Suite, etc.)",
    ],
  },
  {
    slug: "frontend-web-developer",
    title: "Frontend Web Developer",
    department: "Web Development",
    location: "New Delhi, India (Hybrid)",
    type: "Full-time",
    experience: "2–4 years",
    summary: "Build fast, accessible, pixel-perfect websites and web apps for our client portfolio using React and modern tooling.",
    description: "Join our web team to build client websites and web apps that are fast, accessible, and built to convert. You'll work from Figma designs through to production deploys, collaborating closely with designers and strategists.",
    responsibilities: [
      "Build responsive, accessible front-ends with React, TypeScript, and Tailwind",
      "Translate Figma designs into pixel-accurate, performant UI",
      "Optimize for Core Web Vitals and cross-device performance",
      "Integrate CMS platforms and third-party APIs",
      "Participate in code review and share knowledge with the team",
    ],
    requirements: [
      "2–4 years of professional front-end development experience",
      "Strong React and TypeScript fundamentals",
      "Solid understanding of responsive design and web accessibility",
      "Experience with Git-based workflows",
    ],
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    location: "New Delhi, India (Hybrid)",
    type: "Full-time",
    experience: "3+ years",
    summary: "Design intuitive, on-brand interfaces for client websites and products, from wireframes through polished hi-fi screens.",
    description: "We're hiring a UI/UX Designer to shape the look and feel of client websites and digital products — from early wireframes and user flows through to polished, production-ready screens.",
    responsibilities: [
      "Design wireframes, user flows, and high-fidelity UI for client projects",
      "Build and maintain design systems and component libraries",
      "Collaborate with developers to ensure accurate, feasible handoff",
      "Run lightweight usability reviews and iterate on feedback",
    ],
    requirements: [
      "3+ years of UI/UX design experience, ideally agency-side",
      "Strong portfolio showing process, not just final screens",
      "Proficiency in Figma",
      "Working knowledge of accessibility and responsive design principles",
    ],
  },
  {
    slug: "performance-marketing-executive",
    title: "Performance Marketing Executive",
    department: "Digital Marketing",
    location: "New Delhi, India (Hybrid)",
    type: "Full-time",
    experience: "1–3 years",
    summary: "Plan, launch, and optimize paid search and social campaigns across client accounts, with a close eye on CPA and ROAS.",
    description: "Support our marketing team in planning, launching, and optimizing paid campaigns across search and social. You'll get hands-on ownership of budgets, creative testing, and reporting from day one.",
    responsibilities: [
      "Set up and manage paid search and paid social campaigns",
      "Monitor spend, CPA, and ROAS; reallocate budget based on performance",
      "Run structured A/B tests on creative and targeting",
      "Prepare clear, plain-English performance reports for clients",
    ],
    requirements: [
      "1–3 years running paid campaigns (Google Ads, Meta Ads, or similar)",
      "Comfortable working with spreadsheets and basic reporting dashboards",
      "Strong attention to detail and a data-driven mindset",
    ],
  },
];

export function getRoleBySlug(slug) {
  return ROLES.find((r) => r.slug === slug) || null;
}

export default { ROLES, getRoleBySlug };
