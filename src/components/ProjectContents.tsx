import { useEffect, useState } from "react";
import { projectSections } from "../data/projectSections";

type ProjectContentsProps = {
  projectId: string;
};

const emptySections: (typeof projectSections)[string] = [];

export default function ProjectContents({
  projectId,
}: ProjectContentsProps) {

  const sections = projectSections[projectId] ?? emptySections;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [progress, setProgress] = useState(0);

  const [availableSections, setAvailableSections] =
    useState<string[]>([]);

  useEffect(() => {

    const body = document.querySelector(".case-study-body");

    if (!body) return;

    const headings = Array.from(
      body.querySelectorAll<HTMLHeadingElement>("h2")
    );

    const targets = sections.flatMap((section) => {

      const heading = headings.find(
        (item) =>
          item.textContent?.trim() === section.heading
      );

      if (!heading) return [];

      const originalId = heading.id;

      heading.id = `${projectId}-${section.id}`;

      return [{
        section,
        heading,
        originalId,
      }];

    });

    const updateScroll = () => {

      let current = targets[0]?.section.id ?? "";

      for (const { section, heading } of targets) {

        if (heading.getBoundingClientRect().top <= 260) {
          current = section.id;
        }

      }

      const bodyRect = body.getBoundingClientRect();

      const readingDistance = Math.max(
        bodyRect.height - window.innerHeight + 150,
        1
      );

      const readingProgress = Math.min(
        100,
        Math.max(
          0,
          ((150 - bodyRect.top) / readingDistance) * 100
        )
      );

      if (bodyRect.bottom <= window.innerHeight) {
        current = targets[targets.length - 1]?.section.id ?? "";
      }

      setActiveSection(current);
      setProgress(readingProgress);

    };

    const initialFrame = requestAnimationFrame(() => {
      setAvailableSections(
        targets.map(({ section }) => section.id)
      );

      updateScroll();
    });

    window.addEventListener(
      "scroll",
      updateScroll,
      { passive: true }
    );

    window.addEventListener("resize", updateScroll);

    const observer = new ResizeObserver(updateScroll);

    observer.observe(body);

    return () => {

      cancelAnimationFrame(initialFrame);

      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);

      observer.disconnect();

      targets.forEach(({ heading, originalId }) => {
        heading.id = originalId;
      });

    };

  }, [projectId, sections]);

  const scrollToSection = (sectionId: string) => {

    const target = document.getElementById(
      `${projectId}-${sectionId}`
    );

    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setMobileOpen(false);
    setActiveSection(sectionId);

    target.setAttribute("tabindex", "-1");

    requestAnimationFrame(() => {

      target.focus({ preventScroll: true });

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });

    });

  };

  const visibleSections = sections.filter((section) =>
    availableSections.includes(section.id)
  );

  if (sections.length === 0) return null;

  return (

    <aside className="case-study-sidebar">

      <nav
        className={`case-study-sidebar-nav ${
          mobileOpen ? "is-open" : ""
        }`}
        aria-label="Project contents"
      >

        <p className="case-study-sidebar-title">
          Project contents
        </p>

        <button
          type="button"
          className="case-study-sidebar-toggle"
          aria-expanded={mobileOpen}
          aria-controls={`contents-${projectId}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >

          <span>Project contents</span>

          <span aria-hidden="true">
            {mobileOpen ? "−" : "+"}
          </span>

        </button>

        <div
          className="case-study-reading-track"
          role="progressbar"
          aria-label="Project reading progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >

          <div
            className="case-study-reading-fill"
            style={{ width: `${progress}%` }}
          />

        </div>

        <div
          id={`contents-${projectId}`}
          className="case-study-sidebar-panel"
        >

          <ol className="case-study-contents-list">

            {visibleSections.map((section) => (

              <li key={section.id}>

                <button
                  type="button"
                  className={`case-study-contents-link ${
                    activeSection === section.id
                      ? "is-active"
                      : ""
                  }`}
                  aria-current={
                    activeSection === section.id
                      ? "location"
                      : undefined
                  }
                  onClick={() => scrollToSection(section.id)}
                >
                  {section.label}
                </button>

              </li>

            ))}

          </ol>

        </div>

      </nav>

    </aside>

  );
}