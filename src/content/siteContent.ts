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
  brand: "ADDICTIVE EDITS™",
  name: "Parmbeer Singh",
  location: "Bangalore, India",

  navigation: [
    { label: "Selected Projects", href: "#projects" },
    { label: "For You", href: "#for-you" },
    { label: "Method", href: "#method" },
    { label: "About", href: "#about" },
  ],

  hero: {
    eyebrow: "Strategic short-form content",
    title: "Helping experts look as smart as they sound.",
    description:
      "I help founders turn raw ideas into premium short-form content that builds trust before they sell.",
    primaryCta: "Start a Project",
    secondaryCta: "Explore Selected Projects",
  },

  belief: {
    label: "01 — The belief",
    title: "Great businesses deserve better representation.",
    description:
      "The internet does not always reward the best businesses. It rewards the businesses that communicate clearly. Strong ideas lose opportunities when they are represented poorly.",
  },

  transformation: {
    label: "02 — The transformation",
    title: "Content should clarify the quality already inside the business.",
    items: [
      {
        before: "Strong expertise trapped in raw footage and scattered ideas.",
        after: "Clear, premium content with a deliberate point of view.",
      },
      {
        before: "Inconsistent, forgettable posts.",
        after: "A recognisable presence that reinforces credibility.",
      },
      {
        before: "Founder time spent managing edits.",
        after: "A dependable creative partner who owns the finish.",
      },
    ],
  },

  showreel: {
    label: "On perception",
    title: "Why representation matters.",
    description:
      "A short film about the gap between the quality of an idea and the way it is presented online.",
  },

  method: {
    label: "04 — The Parmbeer Method™",
    title: "Editing starts before opening the timeline.",
    steps: [
      {
        number: "01",
        title: "Reveal",
        description:
          "Find the clearest, most valuable idea inside the raw material before editing begins.",
      },
      {
        number: "02",
        title: "Refine",
        description:
          "Shape story, pacing, framing, and visual clarity around that idea.",
      },
      {
        number: "03",
        title: "Represent",
        description:
          "Give the content a finish that reflects the standard of the person or business behind it.",
      },
      {
        number: "04",
        title: "Repeat",
        description:
          "Turn what works into a more confident, repeatable content system.",
      },
    ],
  },

  audiences: {
    label: "05 — For you",
    title: "A creative partnership shaped around the way you work.",
    items: [
      {
        title: "For Founders",
        description:
          "Ongoing authority-building short-form content built from your real ideas, expertise, and point of view.",
      },
      {
        title: "For Personal Brands",
        description:
          "Premium social content that makes your expertise easier to understand, remember, and trust.",
      },
      {
        title: "For Agencies",
        description:
          "Dependable editorial support for agencies that need quality, communication, and consistent delivery.",
      },
    ],
  },

  about: {
    label: "06 — About",
    title: "Some of the smartest people can look average online.",
    description:
      "That is not because their ideas are weak. It is because their representation is. Add your final Parmbeer origin story here once we refine it together.",
  },

  closing: {
    quote:
      "Great businesses are not remembered because they post more. They are remembered because people understand what they stand for. That is the work I care about.",
    signature: "— Parmbeer",
    title:
      "Let’s build an online presence that reflects the quality of your business.",
    button: "Start a Project",
  },
};

export const projects: Project[] = [
  {
    id: "founder-content-system",
    number: "01",
    title: "Founder Content System",
    client: "Client Name — Placeholder",
    category: "Founder-led short-form content",
    summary: "A placeholder for your strongest founder-content transformation.",
    status: "placeholder",
  },
  {
    id: "strategic-editorial-series",
    number: "02",
    title: "Strategic Editorial Series",
    client: "Client Name — Placeholder",
    category: "Research-led short-form storytelling",
    summary:
      "A placeholder for work that proves your research, message-shaping, and editorial thinking.",
    status: "placeholder",
  },
  {
    id: "agency-partnership",
    number: "03",
    title: "Agency Partnership",
    client: "Agency Name — Placeholder",
    category: "White-label editorial support",
    summary:
      "A placeholder for dependable agency collaboration and high-quality delivery.",
    status: "placeholder",
  },
];
