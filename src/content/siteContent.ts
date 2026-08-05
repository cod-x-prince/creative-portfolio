export type Project = {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  status: "placeholder" | "ready";
};

export const siteContent = {
  brand: "PARMBEER",
  name: "Parmbeer Singh",
  role: "Strategic content partner",
  location: "Bangalore, India",

  navigation: [
    { label: "Work", href: "/work" },
    { label: "Approach", href: "#approach" },
    { label: "For founders", href: "#for-founders" },
    { label: "About", href: "#about" },
  ],

  hero: {
    kicker: "Strategic content / Short-form editing",
    title: "PARMBEER",
    description: "Helping founders turn ideas into content people trust.",
    primaryCta: "Work together",
    secondaryCta: "How I work",
    services: ["Founder content", "Personal brand systems", "Editorial direction"],
  },

  belief: {
    label: "01 — The premise",
    title: "Communication shapes opportunity.",
    description:
      "The internet rewards people who communicate clearly. When your online presence reflects the real quality of your thinking and business, trust becomes easier to earn—and better opportunities become easier to attract.",
  },

  transformation: {
    label: "02 — What changes",
    title: "Not more content. Better representation.",
    items: [
      {
        before: "Strong ideas trapped in scattered footage and average presentation.",
        after: "Clear, premium communication with a deliberate point of view.",
      },
      {
        before: "An inconsistent presence that creates decision fatigue.",
        after: "A dependable editorial system that removes mental load after recording.",
      },
      {
        before: "Content that competes for attention without building trust.",
        after: "A recognisable presence that helps the right people understand your value.",
      },
    ],
  },

  showreel: {
    label: "Selected work",
    title: "Every decision should make the message clearer.",
    description:
      "A focused selection of founder-led, editorial, and strategic short-form work will live here. Case studies are being prepared with the right context—not inflated claims.",
  },

  method: {
    label: "03 — The Parmbeer Method™",
    title: "A considered edit starts before the timeline.",
    steps: [
      {
        number: "01",
        title: "Reveal",
        description:
          "Understand the founder, their audience, and the message worth sharing before touching the footage.",
      },
      {
        number: "02",
        title: "Refine",
        description:
          "Shape raw thoughts into a clear message through structure, pacing, and stronger editorial choices.",
      },
      {
        number: "03",
        title: "Represent",
        description:
          "Craft a finish that reflects the real standard of the person and business behind the content.",
      },
      {
        number: "04",
        title: "Repeat",
        description:
          "Build a simple workflow that keeps communication consistent without overwhelming the founder.",
      },
    ],
  },

  audiences: {
    label: "04 — Built for",
    title: "People with meaningful ideas who want to be understood.",
    items: [
      {
        title: "Founders",
        description:
          "Authority-building content shaped around your actual thinking, business, and point of view.",
      },
      {
        title: "Personal brands",
        description:
          "A clean, consistent presence that makes expertise easier to understand, remember, and trust.",
      },
      {
        title: "Agencies",
        description:
          "A reliable editorial partner for teams that value quality, clarity, and thoughtful delivery.",
      },
    ],
  },

  about: {
    label: "05 — About Parmbeer",
    title: "I do not see editing as the product. Clear communication is.",
    description:
      "I am Parmbeer Singh, a video editor and strategic creative partner based in Bangalore. I work with ambitious people who care more about trust than hype—turning unfinished ideas into content that feels authentic, clear, and worthy of the work behind it.",
  },

  closing: {
    quote:
      "The goal is not to make you look louder. It is to make the right people understand you sooner.",
    signature: "— Parmbeer Singh",
    title: "If the quality of your business has outgrown its online representation, let’s fix that.",
    button: "Work together",
  },
};

export const projects: Project[] = [
  {
    id: "founder-content-system",
    number: "01",
    title: "Founder Content System",
    client: "Case study in preparation",
    category: "Founder-led short-form content",
    summary: "A structured transformation of raw founder ideas into a consistent, premium content presence.",
    status: "placeholder",
  },
  {
    id: "strategic-editorial-series",
    number: "02",
    title: "Strategic Editorial Series",
    client: "Case study in preparation",
    category: "Research-led storytelling",
    summary: "Editorial work designed to improve message clarity, retention, and the credibility of the speaker.",
    status: "placeholder",
  },
  {
    id: "agency-partnership",
    number: "03",
    title: "Agency Partnership",
    client: "Case study in preparation",
    category: "White-label editorial support",
    summary: "Dependable strategic editing support for teams that need a clean, repeatable delivery process.",
    status: "placeholder",
  },
];
