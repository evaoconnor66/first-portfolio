import { useEffect, useRef, useState } from "react";
import { projectSections } from "../data/projectSections";

type ProjectContentsProps = {
  projectId: string;
};

const emptySections: (typeof projectSections)[string] = [];

export default function ProjectContents({
  projectId,
}: ProjectContentsProps) {

  const sections = projectSections[projectId] ?? emptySections;

  const contentsRef = useRef<HTMLElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(false);
  const [showFloating, setShowFloating] = useState(false);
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

    setAvailableSections(
      targets.map(({ section }) => section.id)
    );

    const updateScroll = () => {

      let current = "";

      for (const { section, heading } of targets) {

        if (heading.getBoundingClientRect().top <= 150) {
          current = section.id;
        }

      }

      setActiveSection(current);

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

      setProgress(readingProgress);

      const contentsBottom =
        contentsRef.current?.getBoundingClientRect().bottom;

      const shouldShow =
        contentsBottom !== undefined &&
        contentsBottom < 100 &&
        bodyRect.bottom > 150;

      setShowFloating(shouldShow);

      if (!shouldShow) {
        setFloatingOpen(false);
      }

    };

    updateScroll();

    window.addEventListener(
      "scroll",
      updateScroll,
      { passive: true }
    );

    window.addEventListener("resize", updateScroll);

    const observer = new ResizeObserver(updateScroll);

    observer.observe(body);

    if (contentsRef.current) {
      observer.observe(contentsRef.current);
    }

    return () => {

      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);

      observer.disconnect();

      targets.forEach(({ heading, originalId }) => {
        heading.id = originalId;
      });

    };

  }, [projectId, sections]);

  useEffect(() => {

    if (!floatingOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {

      if (
        event.target instanceof Node &&
        !floatingRef.current?.contains(event.target)
      ) {
        setFloatingOpen(false);
      }

    };

    const handleEscape = (event: KeyboardEvent) => {

      if (event.key === "Escape") {
        setFloatingOpen(false);

        floatingRef.current
          ?.querySelector<HTMLButtonElement>("button")
          ?.focus();
      }

    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener("keydown", handleEscape);

    return () => {

      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, [floatingOpen]);

  const scrollToSection = (sectionId: string) => {

    const target = document.getElementById(
      `${projectId}-${sectionId}`
    );

    if (!target) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    setFloatingOpen(false);

    target.setAttribute("tabindex", "-1");

    target.focus({ preventScroll: true });

    target.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });

    setActiveSection(sectionId);

  };

  const visibleSections = sections.filter((section) =>
    availableSections.includes(section.id)
  );

  const renderSectionLinks = () => (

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

  );

  if (sections.length === 0) return null;

  return (
    <>

      <nav
        ref={contentsRef}
        className="case-study-contents"
        aria-label="Project contents"
      >

        <button
          type="button"
          className="case-study-contents-toggle"
          aria-expanded={isOpen}
          aria-controls={`contents-${projectId}`}
          onClick={() => setIsOpen(!isOpen)}
        >

          <span className="case-study-contents-title">
            Explore this project
          </span>

          <span className="case-study-contents-count">
            {visibleSections.length} sections
          </span>

          <span
            className="case-study-contents-symbol"
            aria-hidden="true"
          >
            {isOpen ? "−" : "+"}
          </span>

        </button>

        <div
          id={`contents-${projectId}`}
          className="case-study-contents-panel"
          hidden={!isOpen}
        >

          {renderSectionLinks()}

        </div>

      </nav>

      {showFloating && (

        <div
          ref={floatingRef}
          className="case-study-floating-contents"
        >

          <button
            type="button"
            className="case-study-floating-toggle"
            aria-expanded={floatingOpen}
            aria-controls={`floating-contents-${projectId}`}
            onClick={() => setFloatingOpen(!floatingOpen)}
          >

            <span>Project contents</span>

            <span
              className="case-study-floating-symbol"
              aria-hidden="true"
            >
              {floatingOpen ? "−" : "+"}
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

          <nav
            id={`floating-contents-${projectId}`}
            className="case-study-floating-panel"
            aria-label="Floating project contents"
            hidden={!floatingOpen}
          >

            {renderSectionLinks()}

          </nav>

        </div>

      )}

    </>
  );
}