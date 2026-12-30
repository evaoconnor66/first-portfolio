import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";



const journeyMilestones = [
  {
    date: "2026 – Present",
    title: "MSc Interaction & Experience Design",
    organisation: "University of Limerick",
    icon: "bi-mortarboard",
    type: "education",
    description: "Building on my product design background through interaction design, human-computer interaction, research, creative coding and interactive prototyping.",
    link: ""
  },
  {
    date: "2026 & 2023–2024",
    title: "Designer Minds",
    organisation: "STEM Leadership",
    icon: "bi-briefcase",
    type: "experience",
    description: "Progressed from STEM Camp Leader to a floating leadership role, supporting multiple camp locations across Ireland, providing staffing cover, communicating operational feedback to management and delivering hands-on STEM workshops.",
    link: ""
  },
  {
    date: "2022 – 2026",
    title: "BSc Product Design & Technology",
    organisation: "University of Limerick",
    icon: "bi-mortarboard",
    type: "education",
    description: "Graduated with 2:1 Honours. Developed a foundation in product design, engineering, research, manufacturing and hands-on prototyping.",
    link: ""
  },
  {
    date: "2026",
    title: "BD Medical Scholarship",
    organisation: "Women in Engineering",
    icon: "bi-award",
    type: "experience",
    description: "Received the BD Medical Women in Engineering Scholarship during my final year of Product Design & Technology.",
    link: ""
  },
  {
    date: "2025",
    title: "Nós-Nua Industry Placement",
    organisation: "Design & Creative Development",
    icon: "bi-briefcase",
    type: "experience",
    description: "Contributed to packaging, product development, branding, photography, instructional content and Shopify e-commerce for Irish dance accessories.",
    link: "#/projects/nos-nua"
  },
  {
    date: "Summer 2024",
    title: "STEM Specialist",
    organisation: "Southampton Camp and Club, New York",
    icon: "bi-globe",
    type: "experience",
    description: "Designed and delivered hands-on STEM activities, developing international work experience, communication, leadership and creative teaching skills.",
    link: ""
  }
];

function About() {
  const [pinnedJourney, setPinnedJourney] = useState<number | null>(null);
  const [hoveredJourney, setHoveredJourney] = useState<number | null>(null);
  const activeJourney = hoveredJourney ?? pinnedJourney;
  const selectedJourney = activeJourney === null ? null : journeyMilestones[activeJourney];

    return(
<div className="about-page">
{/* puts my reusable navbar on the about page */}
<Navbar />

<main className="about-content">

<section className="about-intro">
<div className="about-intro-text">

<p className="about-intro-note">Curious by nature...</p>
<h1>Hi, I'm <span>Eva.</span></h1>

 <p className="about-description">
 
  I'm a Product Design & Technology graduate currently pursuing
  an MSc in Interaction & Experience Design at the University
  of Limerick.
</p>

 <p className="about-description">
 I enjoy working across physical and digital design, combining
  research, technical development and hands-on making to bring
  ideas to life.
</p>

<div className="about-cv">
  <div className="about-cv-action">
    <a
      className="about-cv-button"
      href={`${import.meta.env.BASE_URL}documents/Eva-OConnor-CV.pdf`}
      download="Eva-OConnor-CV.pdf"
    >
      <i className="bi bi-download" aria-hidden="true"></i>
      Download my CV
    </a>
    
  </div>

  <div className="about-cv-annotation" aria-hidden="true">
    <span>Want the full picture?</span>

    <svg
      className="about-cv-arrow-mobile"
      viewBox="0 0 80 50"
      fill="none"
    >
      <path
        d="M73 40 C44 46 17 31 16 5 M16 5 L5 18 M16 5 L30 13"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>

    <svg
      className="about-cv-arrow-desktop"
      viewBox="0 0 180 65"
      fill="none"
    >
      <path
        d="M165 5 C150 38 90 61 8 12 M8 12 L29 15 M8 12 L18 32"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
</div>

  
</div>

<div className="about-portrait-frame">
<img
  src={`${import.meta.env.BASE_URL}images/about/eva-portrait.jpeg`}
  alt="Eva outdoors"
  className="about-portrait"
/>
</div>        
        </section>

{/* My skills and software section */}

<section className="about-skills">

  <header className="about-skills-header">
    <p className="about-skills-note">
      From pixels to prototypes...
    </p>
    <h2>
      What I Bring to the Table<span className="about-heading-dot">.</span>
    </h2>
  </header>

  <div className="about-skill-grid">
    {[
      {
        title: "Product Design & Engineering",
        icon: "bi-rulers",
        colour: "blue",
        skills: ["CAD & 3D Modelling", "Concept & Product Development", "Design Sketching", "Engineering Principles", "Materials & Manufacturing", "Design for Manufacture"],
        tools: [
          { name: "SolidWorks", level: "Proficient" },
          { name: "Blender", level: "Working knowledge" },
          { name: "Maya", level: "Currently learning" }
        ]
      },
      {
        title: "Research & Interaction Design",
        icon: "bi-cursor",
        colour: "pink",
        skills: ["User Research & Analysis", "UX/UI & Interaction Design", "Journey Mapping & Wireframing", "Usability Testing", "Interactive Prototyping", "Creative Coding & Front-End Development"],
        tools: [
          { name: "Figma", level: "Working knowledge" },
          { name: "React", level: "Currently learning" },
          { name: "Processing", level: "Currently learning" }
        ]
      },
      {
        title: "Making & Prototyping",
        icon: "bi-tools",
        colour: "pink",
        skills: ["Physical Prototyping", "Soft Goods & Textiles", "Material Experimentation", "Physical Computing", "Prototype Testing & Refinement"],
        tools: [
          { name: "Arduino", level: "Working knowledge" },
          { name: "Sewing", level: "Proficient" }
        ]
      },
      {
        title: "Visual Communication",
        icon: "bi-camera",
        colour: "blue",
        skills: ["Photography", "Graphic & Publication Design", "Packaging & Branding", "3D Rendering & Visualisation", "Visual Storytelling", "Presentation Design"],
        tools: [
          { name: "Affinity Suite", level: "Advanced" },
          { name: "Procreate", level: "Proficient" }
        ]
      }
    ].map((card) => (
      <article
        key={card.title}
        className={`about-skill-card about-skill-card--${card.colour}`}
      >
        <div className="about-card-heading"><i
          className={`bi ${card.icon} about-card-icon`}
          aria-hidden="true"
        ></i><h3>{card.title}</h3></div>

        <ul className="about-card-skills">
          {card.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>

        

        <div className="about-card-toolkit">
          <p className="about-toolkit-label">Tools</p>

          <div className="about-tool-tags">
            {card.tools.map((tool) =>
              tool.level ? (
                <span key={tool.name} className="about-tool-tag about-tool-tag--rated" tabIndex={0} aria-label={`${tool.name}: ${tool.level}`}>{tool.name}<span className="about-tool-tooltip" aria-hidden="true">{tool.level}</span></span>
              ) : (
                <span key={tool.name} className="about-tool-tag">
                  {tool.name}
                </span>
              )
            )}
          </div>
        </div>
      </article>
    ))}
  </div>
</section>


{/* My education and experience timeline */}

<section className="about-journey">

  <p className="journey-note">How I got here...</p>

  <h2>
    My Journey So Far<span className="about-heading-dot">.</span>
  </h2>

  
<p className="journey-swipe-hint">
  Swipe to explore →
</p>

<div
  className="journey-horizontal"
  role="region"
  aria-label="Education and experience timeline"
>

  {journeyMilestones.map((item, index) => (
    <div
      key={item.title}
      className={`journey-stop-wrap ${activeJourney === index ? "journey-stop-wrap--active" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          setHoveredJourney(index);
        }
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") {
          setHoveredJourney(null);
        }
      }}
      onFocus={(event) => {
        if (
          window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
          event.target.matches(":focus-visible")
        ) {
          setHoveredJourney(index);
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setHoveredJourney(null);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setPinnedJourney(null);
          setHoveredJourney(null);
        }
      }}
    >
      <button
        type="button"
        className={`journey-stop journey-stop--${item.type} ${activeJourney === index ? "journey-stop--active" : ""}`}
        aria-expanded={activeJourney === index}
        onClick={() => setPinnedJourney(pinnedJourney === index ? null : index)}
      >
        <span className="journey-marker">
          <i className={`bi ${item.icon}`} aria-hidden="true"></i>
        </span>

        <span className="journey-stop-date">{item.date}</span>
        <span className="journey-stop-title">{item.title}</span>
        <span className="journey-stop-organisation">{item.organisation}</span>
      </button>

      {activeJourney === index && (
        <div className={`journey-popup journey-popup--${item.type}`}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>

          {item.link && (
            <a href={item.link}>View case study →</a>
          )}
        </div>
      )}
    </div>
  ))}

</div>

{selectedJourney && (
  <div className="journey-detail-panel">
    <h3>{selectedJourney.title}</h3>
    <p>{selectedJourney.description}</p>
    {selectedJourney.link && (
      <a href={selectedJourney.link}>View case study →</a>
    )}
  </div>
)}

</section>



</main>
  
{/* Final About page call-to-action */}
<section className="about-cta">
  <div className="about-cta-content">
    <div>
      <p className="about-cta-label">What's next?</p>
      <h2>Explore my work<span>.</span></h2>
    </div>

    <a href="#/projects" className="about-cta-primary">
      View projects <span aria-hidden="true">→</span>
    </a>
  </div>
</section>
  
{/* puts my reusable footer at the bottom of the about page */}
<Footer />
</div>

    );
}
export default About;