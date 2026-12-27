export type ProjectMetadataItem = {
  label: string;
  value: string;
};

export type ProjectMetadata = {
  layout: "image-led" | "split";
  annotation?: string;
  focus: ProjectMetadataItem;
  projectType: string;
  tools: ProjectMetadataItem;
  deliverables: string;
};

export const projectMetadata: Record<string, ProjectMetadata> = {

  equia: {
    layout: "image-led",
    annotation: "Final year design project",
    focus: {
      label: "Design Focus",
      value: "Product Design & UX/UI",
    },
    projectType: "Individual Final Year Project",
    tools: {
      label: "Tools",
      value: "SolidWorks, Blender, Figma, Affinity & Arduino",
    },
    deliverables:
      "Physical prototypes, digital experience & product visualisation",
  },

  align: {
    layout: "image-led",
    focus: {
      label: "My Role",
      value: "Product & Interaction Designer",
    },
    projectType: "Collaborative Concept & Individual Redesign",
    tools: {
      label: "Tools",
      value: "Onshape, Figma, Affinity, React & TypeScript",
    },
    deliverables:
      "Physical prototype, functional application & product visualisation",
  },

  "physical-computing": {
    layout: "image-led",
    focus: {
      label: "Design Focus",
      value: "Interaction Design & Creative Coding",
    },
    projectType: "Individual Master's Project",
    tools: {
      label: "Tools",
      value: "Arduino, Processing, Affinity & DaVinci Resolve",
    },
    deliverables:
      "Interactive installation, functional prototypes & technical documentation",
  },

  eve: {
    layout: "split",
    focus: {
      label: "Design Focus",
      value: "3D Modelling, Animation & Creative Direction",
    },
    projectType: "Individual Master's Project",
    tools: {
      label: "Tools",
      value: "Autodesk Maya, Affinity & DaVinci Resolve",
    },
    deliverables:
      "3D product model & animated advertisement",
  },

  "click-into-the-moment": {
    layout: "image-led",
    focus: {
      label: "My Role",
      value: "Director & Scriptwriter",
    },
    projectType: "Collaborative Master's Project",
    tools: {
      label: "Tools",
      value: "Easypix 35mm, iPhone & CapCut",
    },
    deliverables: "2-minute promotional film",
  },

  "photography-series": {
    layout: "split",
    focus: {
      label: "Design Focus",
      value: "Photography & Visual Storytelling",
    },
    projectType: "Individual Master's Project",
    tools: {
      label: "Equipment",
      value: "iPhone 17 Pro Max & Tripod",
    },
    deliverables: "Three photographic compositions",
  },

  "nos-nua": {
    layout: "split",
    focus: {
      label: "My Role",
      value: "Design & Marketing Intern",
    },
    projectType: "Industry Placement",
    tools: {
      label: "Tools",
      value: "Affinity Suite, Figma, Canva & Shopify",
    },
    deliverables:
      "Packaging, e-commerce, photography & digital content",
  },

  nuvair: {
    layout: "image-led",
    focus: {
      label: "My Role",
      value: "Product Designer",
    },
    projectType: "Industry-led Group Project",
    tools: {
      label: "Industry Collaboration",
      value: "Dolmen",
    },
    deliverables:
      "Concept development, product design & visual communication",
  },

};