
/* Stores information about all my portfolio projects */
export const projects = [
  {
    id: "align",
    title: "Align",
    image: `${import.meta.env.BASE_URL}images/align/align-lifestyle-wide.png`,
    date: "2026-12-17",
    type: "Product Design | Interaction Design | UX/UI",
    categories: ["Product Design", "UX/UI & Interactive"],
    description:
      "A connected physical and digital focus management experience designed to support task organisation, prioritisation and focused working.",
  },
  // My Interactive Media Workshop video production project
  {
    id: "click-into-the-moment",
    title: "Click Into the Moment",
    type: "Video Production | Creative Direction | Visual Storytelling",
    categories: ["Visual & Creative"],
    date: "2026-11-13",
    image: `${import.meta.env.BASE_URL}images/click-into-the-moment/video-cover.jpeg`,
    description:
      "A nostalgic promotional film for the Easypix 35mm camera, exploring friendship and the moments worth capturing.",
  },

  // Interactive Media Workshop – Photography Series
  // This project contains my three photographs exploring identity and creativity.
  {
    id: "photography-series",
    title: "Photographic Series",
    image: `${import.meta.env.BASE_URL}images/photography-series/photography-cover.jpg`,
    date: "2026-10-09",
    type: "Photography | Visual Storytelling",
    categories: ["Visual & Creative"],
    description:
      "A three-part photographic series exploring identity, personal interests and visual storytelling.",
  },
  
  {
    id: "equia",
    title: "Equia",
    //featured: true, // Shows Equia as my main featured project
    image: `${import.meta.env.BASE_URL}images/equia/equia-cover.png`,
    date: "2026-05-01",
    type: "Product Design | UX/UI",
    categories: ["Product Design", "UX/UI & Interactive"],
    description:
      "A connected equine health and recovery system combining physical product design and a digital experience.",
  },


{
  id: "nos-nua",
  title: "Nós-Nua",
  image: `${import.meta.env.BASE_URL}images/nos nua/nos-nua-cover.png`,
  date: "2025-09-01",
  type: "Commercial Design | Packaging | E-commerce",
  categories: ["Product Design", "UX/UI & Interactive", "Visual & Creative"],
  description:
    "Commercial design for an Irish dance brand, spanning retail packaging, Shopify website development, product photography and social media content.",
},



  // NUVAIR project — image and details can be updated later

// Industry-led design project in collaboration with Dolmen
{
  id: "nuvair",
  title: "NUVAIR",
  image: `${import.meta.env.BASE_URL}images/nuvair/nuvair-cover.jpeg`,
  date: "2025-11-01",
  type: "Product Design | Medical Device Design",
  categories: ["Product Design"],
  description:
    "A sustainable dry powder inhaler concept for 2035, developed during a six-week collaborative design project in response to an industry brief issued by Dolmen.",
},
  {
    id: "physical-computing",
    title: "Interactive Art Installation",
    image: `${import.meta.env.BASE_URL}images/physical-computing/pc-cover.png`,
    date: "2026-12-13",
    type: "Physical Computing | Interaction Design | Creative Coding",
    categories: ["UX/UI & Interactive", "Visual & Creative"],
    description:
      "An interactive art installation exploring curiosity and unpredictability through capacitive sensing, physical interaction and a generative sand and marble environment.",
  },
  {
    id: "eve",
    title: "EVE — Colour After Dark",
    image: `${import.meta.env.BASE_URL}images/eve/eve-render-0200.png`,
    date: "2026-12-11",
    type: "3D Modelling | Animation | Creative Direction",
    categories: ["Visual & Creative"],
    description:
      "A luxury cosmetics advertisement exploring product visualisation, cinematic lighting, material development and 3D animation.",
  },
/* PROJECT TEMPLATE — saved for adding future projects
{
  id: "coming-soon-1",
  title: "Coming Soon",
  image: "",
  date: "2026-01-01",
  type: "Future Project",
  description: "A new design project will be added here.",
},
*/

/* OLD CODE — second Coming Soon placeholder
   Saved as a reference for adding future projects.
{
  id: "coming-soon-2",
  title: "Coming Soon",
  image: "",
  date: "2026-01-01",
  type: "Future Project",
  description: "Another design project will be added here.",
},
*/

];

/* Automatically sorts projects by completion date, newest first */
export const sortedProjects = [...projects].sort((a, b) =>
  b.date.localeCompare(a.date)
);
