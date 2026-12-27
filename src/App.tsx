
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

  /* Automatically update the active colour palette */

  useLayoutEffect(() => {
    const root = document.documentElement;

    root.style.setProperty("--project-primary", theme.primary);
    root.style.setProperty("--project-secondary", theme.secondary);
    root.style.setProperty("--project-light", theme.light);
    root.style.setProperty("--project-dark", theme.dark);
    root.style.setProperty("--project-highlight", theme.highlight);

    root.dataset.theme = activeProject?.id ?? "personal";
  }, [theme, activeProject?.id]);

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

      {/* Global image enlargement */}
      <ImageLightbox />
    </>
  );
}

export default App;
