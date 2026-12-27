/* =========================================
   PORTFOLIO PROJECT DATA
   ========================================= */

export const projects = [
  {
    id: "align",
    title: "Align",
    image: `${import.meta.env.BASE_URL}images/align/align-lifestyle-wide.png`,
    date: "2026-12-17",
    period: "November–December 2026",
    duration: "6 weeks",
    type: "Product Design | Interaction Design | UX/UI",
    categories: ["Product Design", "UX/UI & Interactive"],
    description:
      "A connected physical and digital focus management experience designed to support task organisation, prioritisation and focused working.",
    theme: {
      primary: "#6759B8",
      secondary: "#D7E8DE",
      light: "#E5DFF8",
      dark: "#292B30",
      highlight: "#F3D9C6",
    },
  },

  {
    id: "physical-computing",
    title: "Interactive Art Installation",
    image: `${import.meta.env.BASE_URL}images/physical-computing/pc-cover.png`,
    date: "2026-12-13",
    period: "November–December 2026",
    duration: "4 weeks",
    type: "Physical Computing | Interaction Design | Creative Coding",
    categories: ["UX/UI & Interactive", "Visual & Creative"],
    description:
      "An interactive art installation exploring curiosity and unpredictability through capacitive sensing, physical interaction and a generative sand and marble environment.",
    theme: {
      primary: "#917855",
      secondary: "#E0CFB1",
      light: "#F5EFE4",
      dark: "#30352F",
      highlight: "#9BA094",
    },
  },

  {
    id: "eve",
    title: "EVE - Colour After Dark",
    image: `${import.meta.env.BASE_URL}images/eve/eve-render-0200.png`,
    date: "2026-12-11",
    period: "October–December 2026",
    duration: "3 months",
    type: "3D Modelling | Animation | Creative Direction",
    categories: ["Visual & Creative"],
    description:
      "A luxury cosmetics advertisement exploring product visualisation, cinematic lighting, material development and 3D animation.",
    theme: {
      primary: "#591D35",
      secondary: "#E1C18D",
      light: "#F5F0E9",
      dark: "#210810",
      highlight: "#C6A9B5",
    },
  },

  {
    id: "click-into-the-moment",
    title: "Click Into the Moment",
    image: `${import.meta.env.BASE_URL}images/click-into-the-moment/video-cover.jpeg`,
    date: "2026-11-13",
    period: "November 2026",
    duration: "2 weeks",
    type: "Video Production | Creative Direction | Visual Storytelling",
    categories: ["Visual & Creative"],
    description:
      "A nostalgic promotional film for the Easypix 35mm camera, exploring friendship and the moments worth capturing.",
    theme: {
      primary: "#F4D447",
      secondary: "#B8BDC2",
      light: "#E9EBED",
      dark: "#171D1C",
      highlight: "#F4D447",
    },
  },

  {
    id: "photography-series",
    title: "Photographic Series",
    image: `${import.meta.env.BASE_URL}images/photography-series/photography-cover.jpg`,
    date: "2026-10-09",
    period: "October 2026",
    duration: "2 weeks",
    type: "Photography | Visual Storytelling",
    categories: ["Visual & Creative"],
    description:
      "A three-part photographic series exploring identity, personal interests and visual storytelling.",
    theme: {
      primary: "#969696",
      secondary: "#E8E8E8",
      light: "#F5F5F5",
      dark: "#171D1C",
      highlight: "#E8E8E8",
    },
  },

  {
    id: "equia",
    title: "Equia",
    image: `${import.meta.env.BASE_URL}images/equia/equia-cover.png`,
    date: "2026-05-01",
    period: "October 2025–May 2026",
    duration: "6 months",
    type: "Product Design | UX/UI",
    categories: ["Product Design", "UX/UI & Interactive"],
    description:
      "A connected equine health and recovery system combining physical product design and a digital experience.",
    theme: {
      primary: "#28A0A3",
      secondary: "#E5E7E8",
      light: "#D4ECEC",
      dark: "#2B2B2B",
      highlight: "#D4ECEC",
    },
  },

  {
    id: "nos-nua",
    title: "Nós-Nua",
    image: `${import.meta.env.BASE_URL}images/nos nua/nos-nua-cover.png`,
    date: "2025-12-01",
    period: "February–December 2025",
    duration: "10 months",
    type: "Commercial Design | Packaging | E-commerce",
    categories: [
      "Product Design",
      "UX/UI & Interactive",
      "Visual & Creative",
    ],
    description:
      "Commercial design for an Irish dance brand, spanning retail packaging, Shopify website development, product photography and social media content.",
    theme: {
      primary: "#000000",
      secondary: "#B8B8B8",
      light: "#F2F2F2",
      dark: "#171D1C",
      highlight: "#E8E8E8",
    },
  },

  {
    id: "nuvair",
    title: "NUVAIR",
    image: `${import.meta.env.BASE_URL}images/nuvair/nuvair-cover.jpeg`,
    date: "2025-11-01",
    period: "2025",
    duration: "6 weeks",
    type: "Product Design | Medical Device Design",
    categories: ["Product Design"],
    description:
      "A sustainable dry powder inhaler concept for 2035, developed during a six-week collaborative design project in response to an industry brief issued by Dolmen.",
    theme: {
      primary: "#426579",
      secondary: "#68B4BF",
      light: "#E7EBEC",
      dark: "#171D1C",
      highlight: "#A3AFB2",
    },
  },
];

/* =========================================
   PROJECT TYPES
   ========================================= */

export type Project = (typeof projects)[number];

export type ProjectTheme = Project["theme"];

/* =========================================
   PERSONAL WEBSITE THEME
   ========================================= */

export const personalTheme: ProjectTheme = {
  primary: "#ED3D82",
  secondary: "#B5D9EF",
  light: "#FFFFFF",
  dark: "#171D1C",
  highlight: "#B5D9EF",
};

/* =========================================
   CHRONOLOGICAL PROJECT ORDER
   ========================================= */

export const sortedProjects = [...projects].sort((a, b) =>
  b.date.localeCompare(a.date)
);

/* =========================================
   CURATED HOMEPAGE PROJECTS
   ========================================= */

export const homepageProjectIds = [
  "equia",
  "align",
  "physical-computing",
  "eve",
  "click-into-the-moment",
];

export const homepageProjects = homepageProjectIds
  .map((id) => projects.find((project) => project.id === id))
  .filter((project): project is Project => project !== undefined);

/* =========================================
   PROJECT LOOKUP
   ========================================= */

export const getProjectById = (id: string) =>
  projects.find((project) => project.id === id);

/* =========================================
   DISPLAY DATE
   Converts stored dates to month and year.
   ========================================= */

export function formatProjectDate(date: string) {
  return new Intl.DateTimeFormat("en-IE", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}