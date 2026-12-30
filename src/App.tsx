
import "./App.css";
import { useLayoutEffect } from "react";
import { Routes, Route, useLocation, matchPath } from "react-router";

import About from "./pages/About";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import ProjectDetail from "./pages/ProjectDetail";
import ImageLightbox from "./components/ImageLightbox";

import { getProjectById, personalTheme } from "./data/projects";

/* =========================================
   ACCESSIBLE PROJECT ACCENT COLOURS
   ========================================= */

const projectInkColours: Record<string, string> = {
  personal: "#B92360",
  equia: "#176F72",
  align: "#6759B8",
  "physical-computing": "#715B3E",
  eve: "#591D35",
  "click-into-the-moment": "#171D1C",
  "photography-series": "#8D352B",
  nuvair: "#426579",
  "nos-nua": "#171D1C",
};

const projectOnAccentColours: Record<string, string> = {
  personal: "#171D1C",
  equia: "#171D1C",
  align: "#FFFFFF",
  "physical-computing": "#171D1C",
  eve: "#FFFFFF",
  "click-into-the-moment": "#171D1C",
  "photography-series": "#171D1C",
  nuvair: "#FFFFFF",
  "nos-nua": "#FFFFFF",
};

/* =========================================
   GLOBAL WEBSITE THEME
   ========================================= */

function App() {
  const location = useLocation();

  const projectMatch = matchPath(
    "/projects/:id",
    location.pathname
  );

  const projectId = projectMatch?.params.id;

  const activeProject = projectId
    ? getProjectById(projectId)
    : undefined;

  const theme = activeProject?.theme ?? personalTheme;
  const themeId = activeProject?.id ?? "personal";

  useLayoutEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--project-primary", theme.primary);
    root.style.setProperty("--project-secondary", theme.secondary);
    root.style.setProperty("--project-light", theme.light);
    root.style.setProperty("--project-dark", theme.dark);
    root.style.setProperty("--project-highlight", theme.highlight);

    root.style.setProperty(
      "--project-ink",
      projectInkColours[themeId] ?? "#171D1C"
    );

    root.style.setProperty(
      "--project-on-accent",
      projectOnAccentColours[themeId] ?? "#171D1C"
    );

    /* Compatibility with existing component styles */

    root.style.setProperty("--color-accent", theme.primary);

    root.dataset.theme = themeId;
  }, [theme, themeId]);

  /* Individual browser titles */

  useLayoutEffect(() => {
    const pageTitles: Record<string, string> = {
      "/about": "About",
      "/projects": "Projects",
      "/contact": "Contact",
      "/projects/equia": "Equia",
      "/projects/align": "Align",
      "/projects/physical-computing": "Interactive Art Installation",
      "/projects/eve": "EVE - Colour After Dark",
      "/projects/click-into-the-moment": "Click Into the Moment",
      "/projects/photography-series": "Photographic Series",
      "/projects/nos-nua": "Nós-Nua",
      "/projects/nuvair": "NUVAIR",
    };

    const pageTitle = pageTitles[location.pathname];

    document.title = pageTitle
      ? `${pageTitle} | Eva O’Connor`
      : "Eva O’Connor | Product & Interaction Designer | Ireland";
  }, [location.pathname]);

  /* Reset scrolling when changing pages */

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  /* =========================================
     WEBSITE ROUTES
     ========================================= */

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects/:id" element={<ProjectDetail />} />
      </Routes>

      <ImageLightbox />
    </>
  );
}

export default App;
