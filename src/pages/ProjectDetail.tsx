import { useState } from "react";
import { Link, useParams } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import EquiaResearchExpandable, {
  EquiaResearchDetail,
  type EquiaResearchCategoryId,
} from "../components/EquiaResearchExpandable";
import { projects } from "../data/projects";



function ProjectDetail() {
  // Gets the project ID from the website URL
  const { id } = useParams();
// Remembers which photograph the visitor has selected
const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
// Finds the project that matches the ID in the URL
const project = projects.find((project) => project.id === id);
const [researchOpen, setResearchOpen] = useState(false);
const [researchCategory, setResearchCategory] = useState<EquiaResearchCategoryId | null>(null);

function handleResearchMainToggle(open: boolean) {
  setResearchOpen(open);
  if (!open) setResearchCategory(null);
}


  // Shows a message if the project cannot be found
  if (!project) {
    return <p>Project not found.</p>;
  }

  return (

    <div className="project-detail-page">
{/* puts my reusable navbar on the project page */}
<Navbar />

<main className="project-detail-content">
{/* introduces the individual project */}

{/* Allows visitors to return to the main projects page */}
<Link to="/projects" className="back-to-projects">
  ← Back to Projects
</Link>

{/* Introduces the selected portfolio project */}
<section className={`project-detail-intro ${
  project.id === "equia" ? "equia-project-intro" : ""
}`}>

  {/* Displays the completion year and project type */}
  <p className="project-details">
    {project.date.slice(0, 4)} | {project.type}
  </p>

  {/* Displays the project title */}
  <h1>{project.title}</h1>

  {/* Displays the project introduction */}
  <p>
    {project.id === "equia"
      ? "Early insight for better equine care."
      : project.description}
  </p>

</section>

{/* displays the video for Click Into the Moment */}
{/* All other projects continue displaying their original cover images */}

{/* Hides the main cover image on the photography project only */}
{project.id !== "photography-series" && (

<div className={`project-detail-image ${
  project.id === "equia" ? "equia-project-cover" : ""
}`}>
  {project.id === "click-into-the-moment" ? (

    // Shows the video instead of the cover image
    <video
      className="project-video"
      controls
      playsInline
      poster={project.image}
    >
      <source
        src={`${import.meta.env.BASE_URL}videos/click-into-the-moment.mp4`}
        type="video/mp4"
      />
      Your browser does not support video playback.
    </video>

  ) : project.image ? (

// Shows the cover image for every other project
<img
  src={project.image}
  alt={`${project.title} project cover`}
  className={`project-cover-image ${
    project.id === "nos-nua" ? "project-detail-portrait" : ""
  }`}
/>

  ) : (
    "Image Placeholder"
  )}
</div>
)}

{/*============================================
shows the content for my equia 
============================================*/}
{/* Temporarily displays a Coming Soon message for unfinished case studies */}
{["nuvair", "nos-nua"].includes(project.id) && (
  <p className="project-coming-soon">
    Full case study coming soon.
  </p>
)}

{/* Displays the Equia case study only on the Equia page */}
{project.id === "equia" && (
 <>

{/* Summarises the Equia project information */}
<div className="project-quick-info equia-project-info">
  <div className="project-info-item">
    <span>My Role</span>
    <p>Eva O'Connor — Individual Product Designer</p>
  </div>

  <div className="project-info-item">
    <span>Project Type</span>
    <p>Individual Final Year Project</p>
  </div>

  <div className="project-info-item">
    <span>Year</span>
    <p>2025–2026</p>
  </div>

  <div className="project-info-item">
    <span>Duration</span>
    <p>6 months</p>
  </div>

  <div className="project-info-item">
    <span>Tools</span>
    <p>SolidWorks, Blender, Figma, Affinity &amp; Arduino</p>
  </div>

  <div className="project-info-item">
    <span>Deliverables</span>
    <p>Physical prototypes, digital experience &amp; product visualisation</p>
  </div>
</div>

{/* Introduces the Equia challenge and contribution */}
<div className="project-overview-grid equia-project-overview">
  <div className="project-overview-item">
    <span className="project-section-label">
      <span className="equia-heading-number">01</span> The Challenge
    </span>

    <h2>Recognising the unseen.</h2>

    <p>
      Equine back discomfort can be difficult to identify during everyday riding routines, particularly before visible signs of discomfort develop.
    </p>

    <p>
      Equia explores how product design and technology could support earlier awareness and more accessible preventative care.
    </p>
  </div>

  <div className="project-overview-item">
    <span className="project-section-label">
      <span className="equia-heading-number">02</span> My Contribution
    </span>

    <h2>What I did.</h2>

    <div className="equia-contribution-list">
      <span>User-centred research</span>
      <span>Concept development</span>
      <span>CAD &amp; engineering design</span>
      <span>Physical prototyping</span>
      <span>Textile design &amp; construction</span>
      <span>User testing &amp; evaluation</span>
      <span>UX/UI design</span>
      <span>Branding &amp; packaging</span>
    </div>
  </div>
</div>

{/* Introduces the Equia system solution */}
<section className="equia-solution">
  <div className="equia-solution-heading">
    <span className="project-section-label">
      <span className="equia-heading-number">03</span> THE SOLUTION
    </span>
    <h2>One connected experience.</h2>
  </div>

  <p className="equia-solution-introduction">
    Equia brings together physical product design and digital technology to explore a more accessible approach to equine back monitoring and recovery.
  </p>

  <div className="equia-product-showcase">
    <article className="equia-product">
      <div className="equia-product-image">
        <img
          src={`${import.meta.env.BASE_URL}images/equia/equia-sense-hero.png`}
          alt="Equia Sense handheld monitoring device product visualisation"
        />
      </div>
      <span className="equia-product-number"><span className="equia-heading-number">01</span> MONITOR</span>
      <h3>Equia Sense</h3>
      <p>
        A handheld monitoring device designed to support riders in recognising changes across the horse's back during routine care.
      </p>
    </article>

    <article className="equia-product">
      <div className="equia-product-image">
        <img
          src={`${import.meta.env.BASE_URL}images/equia/equia-restore-hero.jpg`}
          alt="Equia Restore recovery rug product visualisation"
        />
      </div>
      <span className="equia-product-number"><span className="equia-heading-number">02</span> RECOVER</span>
      <h3>Equia Restore</h3>
      <p>
        A proposed recovery rug combining textile product design with temperature-based recovery support.
      </p>
    </article>

    <article className="equia-product equia-app-product">
      <div className="equia-product-image">
        <img
          src={`${import.meta.env.BASE_URL}images/equia/equia-app-hero.jpg`}
          alt="Equia App proposed mobile interface visualisation"
        />
      </div>
      <span className="equia-product-number"><span className="equia-heading-number">03</span> CONNECT</span>
      <h3>Equia App</h3>
      <p>
        A connected mobile experience designed to guide monitoring sessions, present accessible feedback and support ongoing care routines.
      </p>
    </article>
  </div>
</section>
{/* shows the main stages of my design process */}
<section className="project-process">
<section className="equia-research">
  <span className="project-section-label"><span className="equia-heading-number">04</span> RESEARCH &amp; DISCOVERY</span>
  <h2>Understanding the horse and rider.</h2>

  <div className="equia-research-main">
    <div className="equia-research-image">
      <img
        src={`${import.meta.env.BASE_URL}images/equia/equia-research.png`}
        alt="Equia research diagram illustrating equine anatomy and saddle fit considerations"
      />
    </div>

    <div className="equia-research-copy">
      <h3>Designing around real needs.</h3>
      <p>
        I investigated the relationship between equine anatomy, saddle fit, movement and behavioural changes, with a particular focus on developing horses aged two to six.
      </p>
      <p>
        My research identified a gap between professional assessment and the tools available to riders during everyday care.
      </p>

      <EquiaResearchExpandable
        mainOpen={researchOpen}
        activeCategory={researchCategory}
        onMainToggle={handleResearchMainToggle}
        onCategoryChange={setResearchCategory}
      />
    </div>
  </div>

  {researchOpen && researchCategory && (
    <EquiaResearchDetail category={researchCategory} />
  )}

  <div className="equia-research-findings">
    <h3>What the research revealed.</h3>
    <div className="equia-research-findings-grid">
      <div>
        <span>01</span>
        <h4>Comfort is dynamic</h4>
        <p>Static saddle fit does not necessarily reflect comfort during movement.</p>
      </div>
      <div>
        <span>02</span>
        <h4>Behaviour matters</h4>
        <p>Subtle changes in behaviour may be early indicators of discomfort.</p>
      </div>
      <div>
        <span>03</span>
        <h4>Anatomy changes</h4>
        <p>Developing horses undergo muscular changes that can affect saddle suitability.</p>
      </div>
      <div>
        <span>04</span>
        <h4>Everyday practicality</h4>
        <p>Equipment needs to suit busy, wet and muddy yard environments.</p>
      </div>
      <div>
        <span>05</span>
        <h4>Accessibility and confidence</h4>
        <p>Riders need clearer, more accessible guidance.</p>
      </div>
      <div>
        <span>06</span>
        <h4>Trust and discretion</h4>
        <p>Solutions should feel intuitive and integrate naturally into existing routines.</p>
      </div>
    </div>
  </div>
</section>
  <section className="equia-concept-exploration">
    <span className="project-section-label"><span className="equia-heading-number">05</span> CONCEPT EXPLORATION</span>
    <h2>Exploring the possibilities.</h2>
    <p className="equia-concept-introduction">
      Following my research, I explored a range of physical product concepts addressing equine comfort, movement, accessibility and everyday care. This allowed me to investigate different approaches before narrowing the project into more developed design directions.
    </p>
    <details className="portfolio-expandable equia-research-expandable equia-ideation-disclosure">
      <summary>
        <span className="portfolio-expandable-copy">
          <strong>Explore early ideation sketches</strong>
          <small>6 initial concepts exploring different design opportunities.</small>
        </span>
        <span className="expandable-disclosure-icon" aria-hidden="true"></span>
      </summary>
      <div className="equia-research-expandable-content">
        <div className="equia-ideation-gallery">
          {[
            ["01", "Adaptive pressure", "equia-ideation-01.jpg", "Adaptive pressure concept sketch exploring materials that could adapt to movement and changing pressure.", "Exploring materials that could adapt to movement and changing pressure."],
            ["02", "Visual pressure feedback", "equia-ideation-02.jpg", "Visual pressure feedback concept sketch investigating accessible visual feedback for saddle fit awareness.", "Investigating accessible visual feedback to support awareness of potential saddle fit issues."],
            ["03", "Shoulder freedom", "equia-ideation-03.jpg", "Shoulder freedom concept sketch exploring material selection and product geometry for natural movement.", "Exploring how material selection and product geometry could accommodate natural movement."],
            ["04", "Spinal alignment", "equia-ideation-04.jpg", "Spinal alignment concept sketch investigating visual indicators of changes in back posture.", "Investigating visual indicators of changes in back posture."],
            ["05", "Placement guidance", "equia-ideation-05.jpg", "Placement guidance concept sketch exploring visual cues for consistent equipment placement.", "Exploring simple visual cues to support consistent equipment placement."],
            ["06", "Everyday practicality", "equia-ideation-06.jpg", "Everyday practicality concept sketch considering durability, cleaning and yard usability.", "Considering durability, cleaning and usability within working yard environments."],
          ].map(([number, title, filename, alt, description]) => (
            <article className="equia-ideation-item" key={number}>
              <div className="equia-ideation-image">
                <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={alt} />
              </div>
              <p className="equia-ideation-caption">IDEA {number}</p>
              <h4>{title}</h4>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </details>

    <div className="equia-developed-concepts">
      <h3>Developing three directions.</h3>
      <p>
        The initial exploration evolved into three more defined product concepts, each approaching equine comfort and preventative care from a different perspective.
      </p>
      <div className="equia-developed-grid">
        {[
          ["01", "Adaptive numnah", "equia-concept-numnah.jpg", "Equia adaptive numnah concept sketch", "A saddle pad concept exploring comfort, adaptability and the relationship between equipment and movement."],
          ["02", "Handheld monitoring", "equia-concept-monitoring.jpg", "Equia handheld monitoring concept sketch", "A handheld product exploring how riders could incorporate regular back monitoring into everyday care routines."],
          ["03", "Recovery rug", "equia-concept-recovery.jpg", "Equia recovery rug concept sketch", "A textile-based product exploring how physical recovery support could be integrated into familiar equestrian equipment."],
        ].map(([number, title, filename, alt, description]) => (
          <article className="equia-developed-item" key={number}>
            <div className="equia-developed-image">
              <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={alt} />
            </div>
            <p className="equia-developed-caption"><span>CONCEPT {number}</span></p>
            <h4>{title}</h4>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>

    <div className="equia-concept-direction">
      <h3>From individual products to a connected system.</h3>
      <div className="equia-concept-direction-layout">
        <div className="equia-concept-direction-copy">
          <p>
            Following concept evaluation and tutor feedback, I chose to develop a connected system rather than a single standalone product. My research highlighted a gap between recognising equine back discomfort and having accessible tools to respond to it.
          </p>
          <p>
            By combining monitoring, recovery and a connected digital experience, I aimed to address different stages of everyday equine back care through one cohesive design proposal.
          </p>
        </div>
        <div className="equia-concept-selection-diagram" aria-label="Concept selection diagram showing Adaptive numnah explored but not progressed, and Handheld monitoring and Recovery rug developed into Equia Sense and Equia Restore, connected through Equia App">
          <div className="equia-concept-selection-neutral">
            <span>01</span>
            <strong>Adaptive numnah</strong>
            <small>Explored but not progressed.</small>
          </div>
          <div className="equia-concept-selection-label">Selected directions</div>
          <div className="equia-concept-selection-products">
            <div className="equia-concept-selection-product">
              <span>02</span>
              <small>Handheld monitoring</small>
              <strong>Equia Sense</strong>
            </div>
            <div className="equia-concept-selection-product">
              <span>03</span>
              <small>Recovery rug</small>
              <strong>Equia Restore</strong>
            </div>
          </div>
          <div className="equia-concept-selection-connectors" aria-hidden="true">
            <span />
            <span />
          </div>
          <div className="equia-concept-selection-app">
            <strong>Equia App</strong>
            <small>One connected experience.</small>
          </div>
        </div>
      </div>
      <details className="portfolio-expandable equia-research-expandable equia-concept-selection-expandable">
        <summary>
          <span className="portfolio-expandable-copy">
            <strong>Explore the concept selection</strong>
            <small>The design decisions behind the final connected system.</small>
          </span>
          <span className="expandable-disclosure-icon" aria-hidden="true"></span>
        </summary>
        <div className="equia-concept-selection-grid">
          <div>
            <span className="equia-research-key">01 Adaptive numnah</span>
            <p>The adaptive support numnah explored how equipment could accommodate changes in the horse's anatomy and support improved saddle fit. Although the concept demonstrated potential, my market research identified similar approaches already available within the equestrian industry. Following concept evaluation, I decided that the monitoring and recovery directions presented a stronger opportunity for differentiation and further design development.</p>
          </div>
          <div>
            <span className="equia-research-key">02 Handheld monitoring</span>
            <p>The monitoring concept responded to the difficulty of recognising subtle changes in equine back comfort during everyday care. Rather than focusing solely on adapting equipment, this direction explored how riders could incorporate regular monitoring into their existing routines. Developing a handheld product allowed me to investigate accessibility, ergonomics and the communication of information in a practical yard environment.</p>
          </div>
          <div>
            <span className="equia-research-key">03 Recovery and back care</span>
            <p>The recovery rug complemented the monitoring concept by exploring how riders could respond to their observations through a practical textile product. This direction extended the project beyond awareness alone, considering muscle preparation and post-exercise recovery as part of a broader care routine. It also provided an opportunity to explore the integration of technology within familiar equestrian equipment.</p>
          </div>
          <div>
            <span className="equia-research-key">04 Connecting the experience</span>
            <p>The mobile interface emerged as the connection between the two physical products. I developed a proposed workflow that brought together horse profiles, guided monitoring, accessible feedback and recovery support. This allowed me to consider the complete user journey rather than designing each product in isolation, while recognising the continued importance of professional equine assessment.</p>
          </div>
        </div>
        <div className="equia-concept-selection-conclusion">
          <h3>What this meant for Equia</h3>
          <p>The concept selection process established Equia as a connected product system rather than an individual intervention. This direction created opportunities to explore physical product design, textile development and digital interaction within a shared design language.</p>
        </div>
      </details>
    </div>
  </section>
  <section className="equia-sense-section">
    <span className="project-section-label"><span className="equia-heading-number">06</span> EQUIA SENSE</span>
    <h2>Designing for the hand.</h2>
    <p className="equia-sense-introduction">
      The development of Equia Sense focused on creating a handheld monitoring device that could be comfortably integrated into everyday equine care. Through iterative sketching, physical modelling and ergonomic exploration, I investigated how form, grip and usability could shape the product experience.
    </p>

    <div className="equia-sense-stage equia-sense-form-stage">
      <span className="equia-sense-stage-label">01 FORM EXPLORATION</span>
      <h3>Exploring different forms.</h3>
      <p className="equia-sense-stage-paragraph">I explored a range of handheld configurations, considering different grip positions, product proportions and approaches to interaction before narrowing the design direction.</p>
      <div className="equia-sense-form-grid">
        <figure>
          <img src={`${import.meta.env.BASE_URL}images/equia/equia-sense-form.jpg`} alt="Initial Equia Sense form exploration sketches" />
        </figure>
        <figure>
          <img src={`${import.meta.env.BASE_URL}images/equia/equia-sense-form-refinement.jpg`} alt="Equia Sense refined form and interaction sketch development" />
        </figure>
      </div>
      <p className="equia-sense-gallery-caption">Initial and refined sketch studies exploring handheld configurations, proportions and interaction.</p>
    </div>

    <div className="equia-sense-stage equia-sense-ergonomic-stage">
      <span className="equia-sense-stage-label">02 ERGONOMICS</span>
      <h3>Taking the design off the page.</h3>
      <p className="equia-sense-stage-paragraph">Clay modelling allowed me to translate early sketches into physical forms, exploring how different profiles, proportions and grip positions felt in the hand. This informed subsequent sketch iterations and the development of a more comfortable and intuitive product.</p>
      <div className="equia-sense-clay-gallery">
        {[1, 2, 3, 4].map(number => (
          <img
            key={number}
            src={`${import.meta.env.BASE_URL}images/equia/equia-sense-clay-0${number}.jpg`}
            alt={`Equia Sense clay ergonomic model ${number}`}
          />
        ))}
      </div>
      <p className="equia-sense-gallery-caption">Physical clay models exploring alternative grip positions, product proportions and handheld interaction.</p>
    </div>

    <details className="portfolio-expandable equia-sense-expandable">
      <summary>
        <span className="portfolio-expandable-copy">
          <strong>Explore the design development</strong>
          <small>A closer look at the ergonomic and product design decisions behind Equia Sense.</small>
        </span>
        <span className="expandable-disclosure-icon" aria-hidden="true"></span>
      </summary>
      <div className="equia-sense-development-grid">
        <div>
          <span className="equia-research-key">01 Ergonomics</span>
          <p>Physical modelling was an important part of evaluating how the monitoring device could be held and operated. I used full-scale clay models to investigate alternative grip positions, hand placement and one-handed interaction. Working directly with physical forms allowed me to make rapid adjustments to the geometry and assess how different configurations felt in the hand before committing to CAD development. These explorations helped establish the ergonomic requirements for the refined product.</p>
        </div>
        <div>
          <span className="equia-research-key">02 Form and proportions</span>
          <p>The initial sketches explored a range of handheld configurations, from elongated cylindrical forms to more structured profiles with distinct grip areas. Through sketching and physical modelling, I progressively refined the relationship between the product's overall size, housing and handheld interaction. The development process moved towards a more compact form that balanced the requirements of scanning with a coherent and approachable product appearance.</p>
        </div>
        <div>
          <span className="equia-research-key">03 User interaction</span>
          <p>I considered the relationship between the physical product and the actions required during a monitoring session. This included how the device would be picked up, positioned, held and operated while working around a horse. Sketch iterations explored different control positions and their relationship to the user's grip. The intention was to support straightforward one-handed operation while minimising unnecessary complexity during routine use.</p>
        </div>
        <div>
          <span className="equia-research-key">04 Material and surface considerations</span>
          <p>Material and surface development considered both the physical handling of the device and its intended use within equestrian environments. The relationship between the main housing and grip surfaces was explored through form refinement and physical prototyping. The final appearance prototype incorporated contrasting rigid and flexible material characteristics, allowing me to assess the visual relationship between these elements alongside the overall form and handling experience.</p>
        </div>
      </div>
      <div className="equia-sense-development-conclusion">
        <h3>What this meant for Equia Sense</h3>
        <p>The combination of sketching, full-scale clay modelling and physical prototyping allowed me to investigate the product as a handheld experience rather than simply a CAD model. These stages informed the development of a more compact and considered design, with particular attention to grip, proportions and everyday interaction.</p>
      </div>
    </details>

    <div className="equia-sense-stage equia-sense-prototyping">
      <span className="equia-sense-stage-label">03 PHYSICAL PROTOTYPING</span>
      <h3>Bringing the design to life.</h3>
      <p className="equia-sense-stage-paragraph">The refined design was translated into a physical prototype through CAD modelling, 3D printing and hand finishing. This allowed me to evaluate the product's physical appearance, scale, grip and overall design language.</p>
      <div className="equia-sense-prototype-mosaic">
        <figure className="equia-sense-prototype-main">
          <img src={`${import.meta.env.BASE_URL}images/equia/roller-prototype-final.png`} alt="Final Equia Sense physical prototype" />
        </figure>
        <figure className="equia-sense-prototype-finishing">
          <img src={`${import.meta.env.BASE_URL}images/equia/roller-prototype-finishing.png`} alt="Equia Sense prototype finishing and surface refinement" />
        </figure>
        <figure className="equia-sense-prototype-handheld">
          <img src={`${import.meta.env.BASE_URL}images/equia/roller-prototype-handheld.png`} alt="Equia Sense physical prototype evaluated in hand" />
        </figure>
      </div>
      <p className="equia-sense-gallery-caption equia-sense-prototype-caption">
        Physical prototype development, surface finishing and evaluation of the handheld form.
      </p>
    </div>
  </section>
  <section className="equia-restore-section">
    <span className="project-section-label"><span className="equia-heading-number">07</span> EQUIA RESTORE</span>
    <h2>Designing around the horse.</h2>
    <p className="equia-restore-introduction">
      The development of Equia Restore focused on integrating recovery technology into a practical textile product. Through sketching, pattern development and iterative physical prototyping, I explored how fit, flexibility and construction could support the horse's comfort while accommodating everyday equestrian care routines.
    </p>

    <div className="equia-restore-stage equia-restore-form-stage">
      <span className="equia-restore-stage-label">01 FORM EXPLORATION</span>
      <h3>Developing the recovery rug.</h3>
      <p className="equia-restore-stage-paragraph">Initial sketches explored different rug silhouettes, fastening configurations and coverage across the horse's back. As the design developed, I refined the overall profile, considering the relationship between the horse's anatomy, freedom of movement and the practical application of the rug.</p>
      <div className="equia-restore-form-grid">
        {[
          ["equia-restore-form-01.jpg", "Equia Restore overall rug silhouette sketch"],
          ["equia-restore-form-02.jpg", "Refined Equia Restore rug silhouette sketch"],
          ["equia-restore-form-03.jpg", "Equia Restore fastening detail sketch"],
        ].map(([filename, alt]) => (
          <img key={filename} src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={alt} />
        ))}
      </div>
      <p className="equia-restore-gallery-caption">Initial and refined sketch studies exploring rug proportions, coverage and fastening configurations.</p>
    </div>

    <div className="equia-restore-stage equia-restore-textile-stage">
      <span className="equia-restore-stage-label">02 TEXTILE DEVELOPMENT</span>
      <h3>Exploring fit through making.</h3>
      <p className="equia-restore-stage-paragraph">Working with a model horse allowed me to translate the initial sketches into physical textile forms. I developed paper patterns, experimented with layered fabrics and explored fastening positions to better understand how the rug could conform to the horse's body.</p>
      <div className="equia-restore-textile-strip">
        {[
          ["equia-restore-textile-01.jpg", "Equia Restore paper pattern development", "Pattern making"],
          ["equia-restore-textile-02.jpg", "Equia Restore inner textile layer", "Inner layer"],
          ["equia-restore-textile-03.jpg", "Equia Restore outer textile layer", "Outer layer"],
          ["equia-restore-textile-04.jpg", "Equia Restore chest fit prototype", "Chest fit"],
          ["equia-restore-textile-05.jpg", "Equia Restore fastening development", "Fastening"],
        ].map(([filename, alt, caption]) => (
          <figure key={filename}>
            <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={alt} />
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="equia-restore-textile-editorial">
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-textile-06.jpg`} alt="Completed early red Equia Restore prototype on a model horse" />
        <div>
          <h3>Evaluating the physical form.</h3>
          <p>The early prototype provided an opportunity to assess panel proportions, textile flexibility and fastening placement before progressing to a more refined design.</p>
        </div>
      </div>

      <details className="portfolio-expandable equia-sense-expandable equia-restore-expandable">
        <summary>
          <span className="portfolio-expandable-copy">
            <strong>Explore the textile development</strong>
            <small>Material choices, fit and practical design considerations.</small>
          </span>
          <span className="expandable-disclosure-icon" aria-hidden="true"></span>
        </summary>
        <div className="equia-restore-development-grid">
          <div>
            <span className="equia-research-key">01 FIT AND PROPORTIONS</span>
            <p>I began by developing paper patterns directly on a model horse, allowing me to explore the relationship between the rug's silhouette, shoulder profile and back coverage. Translating the initial sketches into physical forms helped me assess proportions that were difficult to evaluate through drawing alone. Successive iterations informed a more streamlined profile with a closer relationship to the horse's anatomy.</p>
          </div>
          <div>
            <span className="equia-research-key">02 TEXTILE LAYERING</span>
            <p>Early textile prototypes allowed me to investigate how multiple fabric layers could work together within a flexible structure. I explored the relationship between the inner and outer fabrics, considering how functional components could be accommodated without introducing unnecessary bulk or rigidity. Maintaining flexibility while integrating recovery technology was a central consideration throughout development.</p>
          </div>
          <div>
            <span className="equia-research-key">03 FASTENING AND USABILITY</span>
            <p>Through physical experimentation, I explored different chest closure configurations and strap positions. Working with a three-dimensional model allowed me to assess how the rug could be positioned, secured and removed, rather than considering fastening systems in isolation. These studies informed the development of a simpler overall form intended to integrate into existing equestrian care routines.</p>
          </div>
          <div>
            <span className="equia-research-key">04 CONSTRUCTION AND FINISHING</span>
            <p>I developed custom pattern pieces and produced a refined 1:5 scale prototype using my sewing machine. Experimenting with layered fabric assembly, stitched edge binding and fastening placement helped me understand the practical challenges of constructing a technical textile product. The final prototype also allowed me to evaluate the proposed colour palette, material appearance and overall design identity.</p>
          </div>
        </div>
        <div className="equia-restore-expandable-conclusion">
          <h3>What this meant for Equia Restore</h3>
          <p>Physical prototyping helped bridge the gap between the proposed recovery technology and the practical requirements of a wearable equine textile product. The process informed a more cohesive design while highlighting considerations for future full-scale development.</p>
        </div>
      </details>
    </div>

    <div className="equia-restore-stage equia-restore-prototyping-stage">
      <span className="equia-restore-stage-label">03 PHYSICAL PROTOTYPING</span>
      <h3>From pattern to prototype.</h3>
      <p className="equia-restore-stage-paragraph">I developed and sewed a refined 1:5 scale textile prototype using custom pattern pieces. Through layered fabric assembly, stitched edge binding and fastening development, I explored the construction and finishing of the proposed recovery rug while evaluating its overall fit, proportions and visual identity on a model horse. This scale textile prototype is distinct from a fully functional, full-scale recovery rug.</p>
      <div className="equia-restore-prototype-gallery">
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-prototype-01.jpg`} alt="Equia Restore paper pattern" />
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-prototype-02.jpg`} alt="Purple Equia Restore sewn textile lining" />
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-prototype-03.jpg`} alt="Equia Restore machine sewing and edge binding" />
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-prototype-04.jpg`} alt="Finished Equia Restore textile detail" />
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-restore-prototype-05.jpg`} alt="Completed grey and teal Equia Restore prototype on a model horse" />
      </div>
      <p className="equia-restore-gallery-caption">Pattern development, machine sewing, edge binding and the completed 1:5 scale recovery rug prototype.</p>
    </div>
  </section>
  <section className="equia-app-section">
    <span className="project-section-label"><span className="equia-heading-number">08</span> EQUIA APP</span>
    <h2>Connecting the experience.</h2>
    <p className="equia-app-introduction">
      The Equia app was designed as the digital connection between Equia Sense and Equia Restore, bringing monitoring, recovery support and long-term tracking into one accessible experience. Through information architecture, user flow mapping, hand-drawn wireframes and digital interface development in Figma, I explored how complex information could be communicated clearly within the practical constraints of an everyday equestrian environment.
    </p>

    <div className="equia-app-stage">
      <span className="equia-app-stage-label">01 INFORMATION ARCHITECTURE</span>
      <h3>Structuring the user journey.</h3>
      <p className="equia-app-stage-paragraph">I began by defining the relationship between the app's core functions, organising the experience around five main areas: Dashboard, Scan, Restore, History and Profile. The sitemap and user flow mapping helped establish a logical progression from initial setup through monitoring, interpreting results and accessing recovery guidance, while keeping secondary features accessible without interrupting the primary journey.</p>
      <div className="equia-app-architecture-grid">
        <figure>
          <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-sitemap.png`} alt="Equia app sitemap defining the information architecture" />
          <figcaption>Sitemap defining the app's information architecture.</figcaption>
        </figure>
        <figure>
          <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-user-flow.png`} alt="Equia app user flow mapping monitoring, feedback and recovery" />
          <figcaption>User flow mapping exploring the relationship between monitoring, feedback and recovery.</figcaption>
        </figure>
      </div>
      <div className="equia-app-journey" aria-label="Core Equia app user journey">
        {[
          ["01", "Scan"],
          ["02", "Understand"],
          ["03", "Act"],
          ["04", "Track"],
        ].map(([number, label]) => (
          <div className="equia-app-journey-stage" key={number}>
            <span>{number}</span>
            <strong>{label}</strong>
          </div>
        ))}
      </div>
    </div>

    <div className="equia-app-stage">
      <span className="equia-app-stage-label">02 WIREFRAME DEVELOPMENT</span>
      <h3>From sketches to digital interfaces.</h3>
      <p className="equia-app-stage-paragraph">I developed initial wireframes by hand to explore screen layouts, navigation and feature placement before introducing visual detail. These concepts were then translated into digital wireframes in Figma, allowing me to refine information hierarchy, spacing, consistency and the relationship between individual screens before developing the final interface.</p>
      <div className="equia-app-wireframe-group">
        <h4>Hand-drawn wireframes</h4>
        <div className="equia-app-wireframe-comparison">
          <figure>
            <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-sketches-01.png`} alt="Hand-drawn Equia app onboarding wireframes" />
          </figure>
          <figure>
            <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-sketches-02.png`} alt="Hand-drawn Equia app core interface wireframes" />
          </figure>
        </div>
      </div>
      <div className="equia-app-wireframe-group">
        <h4>Digital wireframes</h4>
        <div className="equia-app-wireframe-comparison equia-app-wireframe-comparison-digital">
          <figure>
            <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-wireframes-01.png`} alt="Digital Figma onboarding wireframes" />
          </figure>
          <figure>
            <img src={`${import.meta.env.BASE_URL}images/equia/equia-app-wireframes-02.png`} alt="Digital Figma core interface wireframes" />
          </figure>
        </div>
      </div>
    </div>

    <div className="equia-app-stage equia-app-final-interface">
      <span className="equia-app-stage-label">03 FINAL INTERFACE</span>
      <h3>Making information accessible.</h3>
      <p className="equia-app-stage-paragraph">The final interface brings together a consistent visual language, simplified navigation and clear feedback to support everyday use. Colour, typography and information hierarchy were used to distinguish important information from secondary detail, while the connected workflow was designed to support both quick monitoring sessions and longer-term care routines.</p>
      <p className="equia-app-final-interface-caption">Select any screen to explore the full interface.</p>

      <div className="equia-app-screen-group">
        <h4>Getting started</h4>
        <p>The onboarding experience was designed to minimise unnecessary steps while establishing the information needed to personalise the experience for each horse. Clear navigation, focused input fields and straightforward account creation support a simple introduction to the system.</p>
        <div className="equia-app-screen-grid equia-app-screen-grid-four">
          {[
            ["equia-app-welcome.png", "Welcome"],
            ["equia-app-create-account.png", "Create account"],
            ["equia-app-sign-in.png", "Sign in"],
            ["equia-app-add-horse.png", "Horse setup"],
          ].map(([filename, caption]) => (
            <figure key={filename}>
              <div className="equia-app-screen">
                <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={`Equia app ${caption}`} />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="equia-app-screen-group">
        <h4>Monitoring and understanding</h4>
        <p>The dashboard prioritises recent information and provides direct access to key actions. The proposed scanning interface communicates progress through visual feedback, while three alternative results views explore how body maps, zone comparisons and sensitivity indicators could make monitoring information easier to interpret.</p>
        <div className="equia-app-screen-grid equia-app-screen-grid-five">
          {[
            ["equia-app-dashboard.png", "Dashboard"],
            ["equia-app-scanning.png", "Live scanning"],
            ["equia-app-body-map.png", "Body map"],
            ["equia-app-zone-bars.png", "Zone comparison"],
            ["equia-app-sensitivity.png", "Sensitivity"],
          ].map(([filename, caption]) => (
            <figure key={filename}>
              <div className="equia-app-screen">
                <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={`Equia app ${caption}`} />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="equia-app-screen-group">
        <h4>Recovery and ongoing care</h4>
        <p>The recovery and history interfaces extend the experience beyond individual monitoring sessions. Proposed heating and cooling controls, historical comparisons and individual horse profiles bring everyday care and longer-term observations together within a consistent interface.</p>
        <div className="equia-app-screen-grid equia-app-screen-grid-four">
          {[
            ["equia-app-heating.png", "Heating"],
            ["equia-app-cooling.png", "Cooling"],
            ["equia-app-history.png", "History"],
            ["equia-app-profiles.png", "Horse profiles"],
          ].map(([filename, caption]) => (
            <figure key={filename}>
              <div className="equia-app-screen">
                <img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={`Equia app ${caption}`} />
              </div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>

    <details className="portfolio-expandable equia-research-expandable equia-app-expandable">
      <summary>
        <span className="portfolio-expandable-copy">
          <strong>Explore the digital experience</strong>
          <small>The interaction design decisions behind the connected Equia system.</small>
        </span>
        <span className="expandable-disclosure-icon" aria-hidden="true"></span>
      </summary>
      <div className="equia-app-development-grid">
        <div>
          <span className="equia-research-key">01 INFORMATION ARCHITECTURE AND NAVIGATION</span>
          <p>The structure of the app was developed around the actions a rider would need to perform during an everyday care routine. I organised the primary experience around the dashboard, guided scanning, recovery controls, historical information and horse profiles. User flow mapping allowed me to consider both new and returning users, including account creation, horse setup and access to previous monitoring sessions. The primary monitoring journey was designed to follow a logical progression, while secondary features remained accessible without introducing unnecessary complexity. This approach was intended to support use within a yard environment, where time and attention may be limited.</p>
        </div>
        <div>
          <span className="equia-research-key">02 VISUAL HIERARCHY AND DATA VISUALISATION</span>
          <p>A central challenge was exploring how technical monitoring information could be presented to users without requiring specialist knowledge. I developed three complementary results views: a visual body map, comparative zone bars and sensitivity indicators. Each explored a different way of communicating the location and relative significance of observations. Colour-coded feedback, concise summaries and consistent information hierarchy were used to help users distinguish between different states. The interface also explored before-and-after comparisons to support interpretation over time. These visualisations represent proposed interface concepts rather than clinically validated diagnostic outputs.</p>
        </div>
        <div>
          <span className="equia-research-key">03 CONNECTING PHYSICAL AND DIGITAL INTERACTIONS</span>
          <p>The relationship between Equia Sense, Equia Restore and the app informed the development of the overall interaction experience. Rather than treating the interface as an independent product, I considered how digital guidance could accompany the physical actions involved in monitoring and recovery. The scanning interface explored progress indicators and immediate visual feedback, while the recovery interface introduced proposed heating controls, cooling timers and contextual guidance. The intention was to create continuity between observing information and considering an appropriate next action, while recognising that the system would not replace professional veterinary assessment.</p>
        </div>
        <div>
          <span className="equia-research-key">04 PERSONALISATION AND LONG-TERM MONITORING</span>
          <p>The profile and history features were developed to explore how the system could support riders caring for multiple horses with different ages, workloads and routines. Individual horse profiles provide a proposed foundation for organising monitoring information, while historical views explore weekly summaries, recurring observations and comparisons between sessions. I considered how these features could make previous information easier to revisit without overwhelming the user with raw data. By combining individual monitoring sessions with longer-term records, the interface was designed to encourage awareness of changes over time rather than focusing solely on isolated readings.</p>
        </div>
      </div>
      <div className="equia-app-expandable-conclusion">
        <h3>WHAT THIS MEANT FOR EQUIA</h3>
        <p>Developing the digital experience allowed me to consider Equia as a complete product system rather than two independent physical products. Through information architecture, wireframing and interface development, I explored how monitoring information, recovery guidance and longer-term observations could be brought together within a coherent and accessible user experience.</p>
      </div>
    </details>
  </section>
  <section className="equia-testing-section">
    <span className="project-section-label"><span className="equia-heading-number">09</span> TESTING &amp; EVALUATION</span>
    <h2>Refining through physical interaction.</h2>
    <p className="equia-technical-introduction">Ergonomic testing was conducted with 10 participants using full-scale physical models to evaluate the comfort, stability and usability of Equia Sense. The evaluation informed further refinements to the product's form, proportions and handheld interaction.</p>
    <div className="equia-testing-layout">
      <figure>
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-testing.png`} alt="Ergonomic evaluation of alternative handheld forms" />
        <figcaption>Ergonomic evaluation of alternative handheld forms.</figcaption>
      </figure>
      <div className="equia-testing-points">
        <div><span className="equia-research-key">01 METHODOLOGY</span><p>Full-scale physical models were used to explore different grip positions, product proportions and handheld interactions.</p></div>
        <div><span className="equia-research-key">02 EVALUATION</span><p>Participants evaluated grip comfort, stability and ease of use across different design iterations.</p></div>
        <div><span className="equia-research-key">03 REFINEMENT</span><p>The findings informed a more compact form, improved grip contours and a rounded underside to support smoother rolling interaction.</p></div>
      </div>
    </div>
  </section>

  <section className="equia-engineering-section">
    <span className="project-section-label"><span className="equia-heading-number">10</span> ENGINEERING &amp; MANUFACTURING</span>
    <h2>Designing beyond the concept.</h2>
    <p className="equia-technical-introduction">Alongside the development of the physical products and digital experience, I explored how Equia could be developed towards manufacture. This included electronic experimentation, CAD modelling, material selection, mechanical assembly, textile construction and considerations for maintenance and repair.</p>

    <div className="equia-engineering-subsection">
      <span className="equia-engineering-number">01 ELECTRONIC EXPLORATION</span>
      <h3>Exploring functional integration.</h3>
      <p>Early electronic experimentation explored how sensing, user inputs and visual feedback could be incorporated into the Equia Sense concept. Arduino-based prototyping provided an opportunity to investigate individual functions and consider their integration within the proposed product.</p>
      <figure className="equia-engineering-centred-image">
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-electronics.png`} alt="Early electronic experimentation and circuit development" />
        <figcaption>Early electronic experimentation and circuit development.</figcaption>
      </figure>
    </div>

    <div className="equia-engineering-subsection equia-cad-layout">
      <div>
        <span className="equia-engineering-number">02 CAD DEVELOPMENT</span>
        <h3>Developing the product architecture.</h3>
        <p>The physical design of Equia Sense was developed in SolidWorks, allowing me to refine its external form, investigate component arrangement and consider how individual parts could work together within a compact handheld product.</p>
      </div>
      <figure>
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-exploded-cad.png`} alt="Exploded CAD visualisation exploring the proposed product architecture" />
        <figcaption>Exploded CAD visualisation exploring the proposed product architecture.</figcaption>
      </figure>
    </div>

    <div className="equia-engineering-subsection">
      <span className="equia-engineering-number">03 DESIGN FOR MANUFACTURE</span>
      <h3>Considering how the product could be made.</h3>
      <p>Manufacturing considerations informed the development of the handheld device, including material selection, injection moulding, component fit and assembly. The design explored how manufacturing requirements could be balanced with ergonomics, appearance and product functionality.</p>
      <div className="equia-manufacturing-grid">
        <figure><img src={`${import.meta.env.BASE_URL}images/equia/equia-manufacturing-top.png`} alt="Top housing development" /><figcaption>Top housing development</figcaption></figure>
        <figure><img src={`${import.meta.env.BASE_URL}images/equia/equia-manufacturing-bottom.png`} alt="Bottom housing development" /><figcaption>Bottom housing development</figcaption></figure>
      </div>
    </div>

    <div className="equia-engineering-subsection">
      <span className="equia-engineering-number">04 ASSEMBLY &amp; REPAIR</span>
      <h3>Considering the product lifecycle.</h3>
      <p>The proposed assembly strategy considered how individual components could be brought together during manufacture while retaining opportunities for maintenance, component replacement and non-destructive disassembly.</p>
      <details className="portfolio-expandable equia-research-expandable equia-engineering-expandable">
        <summary><span className="portfolio-expandable-copy"><strong>Explore assembly and repair</strong><small>A closer look at the proposed manufacturing sequence and product longevity.</small></span><span className="expandable-disclosure-icon" aria-hidden="true"></span></summary>
        <h4>Assembly sequence</h4>
        <div className="equia-assembly-grid">
          {["equia-assembly-01-04.png","equia-assembly-05-08.png","equia-assembly-09-12.png","equia-assembly-13-17.png"].map((filename, index) => (
            <figure key={filename}><img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={`Equia assembly sequence ${index + 1}`} /></figure>
          ))}
        </div>
        <h4>Disassembly and repair</h4>
        <figure className="equia-disassembly"><img src={`${import.meta.env.BASE_URL}images/equia/equia-disassembly.png`} alt="Equia handheld scanner disassembly sequence" /></figure>
        <p>Non-destructive disassembly was considered to support maintenance, component replacement and a longer potential product lifespan.</p>
      </details>
    </div>

    <div className="equia-engineering-subsection">
      <span className="equia-engineering-number">05 TEXTILE MANUFACTURING</span>
      <h3>Combining soft goods and technology.</h3>
      <p>The development of Equia Restore explored the relationship between textile construction, functional integration and everyday practicality. Material selection, fastening, durability, comfort and maintenance were considered throughout the proposed manufacturing process.</p>
      <figure className="equia-rug-construction">
        <img src={`${import.meta.env.BASE_URL}images/equia/equia-rug-construction.png`} alt="Annotated Equia recovery rug construction visualisation" />
        <figcaption>Equia recovery rug construction overview</figcaption>
      </figure>
      <details className="portfolio-expandable equia-research-expandable equia-engineering-expandable">
        <summary><span className="portfolio-expandable-copy"><strong>Explore textile construction</strong><small>Construction features and the proposed textile manufacturing process.</small></span><span className="expandable-disclosure-icon" aria-hidden="true"></span></summary>
        <div className="equia-construction-features">
          <div>
            <p><strong>01 Outer Shell:</strong> Durable, water-resistant fabric protects the internal components while maintaining flexibility and comfort.</p>
            <p><strong>02 Hidden Zipper Access:</strong> A concealed zipper provides access to the internal layers for maintenance, repair and component replacement.</p>
            <p><strong>03 Teal Edge Finishing:</strong> Reinforced binding improves edge durability, helps prevent fraying and provides a distinctive visual detail.</p>
            <p><strong>04 Belly Strap &amp; Buckle System:</strong> An adjustable fastening system helps secure the rug across different horse sizes while allowing movement.</p>
          </div>
          <div>
            <p><strong>05 Main Body Panel:</strong> The shaped textile panel follows the horse's back and houses the internal recovery components.</p>
            <p><strong>06 Chest Strap Closure:</strong> An adjustable front closure helps maintain a secure, comfortable fit while allowing quick fastening and removal.</p>
            <p><strong>07 Control Module Pocket:</strong> A dedicated pocket near the withers provides accessible storage for the detachable control module.</p>
          </div>
        </div>
        <h4>Sewing and assembly process</h4>
        <div className="equia-rug-sewing-sequence">
          {["equia-rug-sewing-01-04.png","equia-rug-sewing-05-07.png","equia-rug-sewing-08-10.png"].map(filename => <figure key={filename}><img src={`${import.meta.env.BASE_URL}images/equia/${filename}`} alt={`Equia recovery rug sewing process ${filename}`} /></figure>)}
        </div>
      </details>
    </div>
  </section>

  </section>

{/* 11 Final Outcome */}
<section className="project-outcome">
  <p className="equia-section-label">11 FINAL OUTCOME</p>

  <h2>Bringing Equia together.</h2>

  <p>
    Equia brings together physical product design, textile
    development and digital interaction within one connected
    equine care system. The final concept explores how everyday
    monitoring, accessible feedback and recovery support could
    help riders make more informed decisions about their
    horses' wellbeing.
  </p>

  <figure style={{ maxWidth: "900px", margin: "32px auto" }}>
    <img
      src={`${import.meta.env.BASE_URL}images/equia/equia-design-board.png`}
      alt="Equia final design board presenting Equia Sense, Equia Restore and the Equia App"
      style={{ width: "100%", height: "auto", display: "block" }}
    />
    <figcaption style={{ fontSize: "0.85rem", color: "#777", marginTop: "12px" }}>
      Final design board presenting the connected Equia system
      and its intended user experience.
    </figcaption>
  </figure>
</section>

{/* 12 Reflection */}
<section className="project-outcome">
  <p className="equia-section-label">12 REFLECTION</p>

  <h2>Looking back and moving forward.</h2>

  <p>
    Equia allowed me to bring together multiple areas of design
    within a single project, from research and ergonomic
    development to engineering, textile construction and
    digital interface design.
  </p>

  <h3>Project achievements</h3>

  <p>
    I developed a cohesive product system through iterative
    design, physical prototyping, user evaluation and digital
    interface development.
  </p>

  <h3>Future development</h3>

  <p>
    Further development would focus on sensor accuracy,
    functional integration, testing within equestrian
    environments and validation with equine professionals.
  </p>
</section>

  </>
)}

{/*============================================
shows the content for my photography project
============================================*/}

{/* Displays extra content only for my Photographic Series project */}
{project.id === "photography-series" && (
  <section className="photography-project">

    {/* Provides a quick overview of my photography project */}
    <div className="project-quick-info">

      <div className="project-info-item">
        <span>My Role</span>
        <p>Photographer & Editor</p>
      </div>

      <div className="project-info-item">
        <span>Project Type</span>
        <p>Individual University Project</p>
      </div>

      <div className="project-info-item">
        <span>Equipment</span>
        <p>iPhone 17 Pro Max & Tripod</p>
      </div>

      <div className="project-info-item">
        <span>Deliverable</span>
        <p>Three Photographic Compositions</p>
      </div>

    </div>

    {/* Introduces the photography assignment and creative focus */}
    <div className="project-overview-grid">

      <div className="project-overview-item">
        <span className="project-section-label">
          01 — The Brief
        </span>

        <h2>The challenge</h2>

        <p>
          Create three photographs exploring professional identity,
          aesthetic composition and personal passions through
          photography and visual storytelling.
        </p>
      </div>

      <div className="project-overview-item">
        <span className="project-section-label">
          02 — Creative Focus
        </span>

        <h2>Skills explored</h2>

        <ul className="project-contribution-list">
          <li>Composition & framing</li>
          <li>Natural & artificial lighting</li>
          <li>Camera settings & exposure</li>
          <li>Photo editing & colour adjustment</li>
        </ul>
      </div>

    </div>

    {/* ---------- PHOTOGRAPHY COLLECTION ---------- */}

    <div className="project-documentation-intro">
      <span className="project-section-label">
        03 — The Collection
      </span>

      <h2>Three perspectives</h2>

      <p>
        Exploring identity, atmosphere and personal interests
        through three different photographic styles.
      </p>
    </div>

    {/* Displays photographs and their expandable documentation */}
    <div className="photography-gallery">

      {/* ---------- PHOTOGRAPH 01: PROFESSIONAL HEADSHOT ---------- */}

      <div className="photography-card photography-card-1">

        <img
          src={`${import.meta.env.BASE_URL}images/photography-series/photography-portrait.jpeg`}
          alt="Professional headshot taken outdoors at UL"
        />

        <span className="project-section-label">01</span>
        <h3>Professional Headshot</h3>
        <p>Portrait photography</p>

        {/* Opens or closes the professional headshot details */}
        <button
          className="photography-explore-button"
          onClick={() => setSelectedPhoto(selectedPhoto === 1 ? null : 1)}
          aria-expanded={selectedPhoto === 1}
        >
          {selectedPhoto === 1 ? "Close details ↑" : "Explore photograph ↓"}
        </button>

      </div>

      {/* Displays the headshot documentation when selected */}
      {selectedPhoto === 1 && (
        <div className="photography-stage">

          <h3>01 - Professional Headshot</h3>

          {/* Arranges the documentation into three columns */}
          <div className="photography-detail-columns">

            {/* Explains my creative decisions */}
            <div className="photography-creative">

              <h4>Creative Decisions</h4>

              <p>
                For my professional headshot, I wanted to create something that felt confident,
                creative and approachable, while still looking professional enough for my portfolio.
                I chose to take the photograph at the University of Limerick because I liked the
                natural lighting and how the autumn colours complemented my hair. I wore a simple
                black top to keep the focus on my face without distracting from the background.
                When composing the photograph, I used the 3 × 3 grid on my phone to help position
                myself within the frame. I also experimented with cropping and editing to create a
                more balanced image. I reduced the highlights and slightly increased the shadows to
                improve the lighting, while adjusting the portrait depth to make the blur around my
                hair look more natural. I wanted the final photograph to feel polished without
                looking overly edited.
              </p>

            </div>

            {/* Shows the technical camera settings */}
            <div className="photography-settings">

              <h4>Camera Settings</h4>

              <p><strong>Camera:</strong> iPhone 17 Pro Max</p>
              <p><strong>Focal Length:</strong> 48 mm equivalent</p>
              <p><strong>Aperture:</strong> f/1.78</p>
              <p><strong>ISO:</strong> 100</p>
              <p><strong>Shutter Speed:</strong> 1/657 sec</p>

            </div>

            {/* Explains the editing adjustments */}
            <div className="photography-editing">

              <h4>Editing & Adjustments</h4>

              <p>
                I wanted to improve the lighting without making the photograph
                look overly edited. I reduced the highlights to balance the
                brighter areas and increased the shadows to bring out more
                detail. I also adjusted the portrait depth because the original
                background blur made the edges of my hair look unnatural.
                Increasing the depth setting helped create a softer, more
                realistic finish.
              </p>

              {/* Lists the exact adjustments used when editing */}
              <p><strong>Highlights:</strong> -15</p>
              <p><strong>Shadows:</strong> +10</p>
              <p><strong>Portrait Depth:</strong> f/4.5 to f/5.6</p>

            </div>

          </div>

        </div>
      )}

      {/* ---------- PHOTOGRAPH 02: AESTHETIC PHOTOGRAPH ---------- */}

      <div className="photography-card photography-card-2">

        <img
          src={`${import.meta.env.BASE_URL}images/photography-series/photography-sculpture.jpeg`}
          alt="The Needle sculpture reflected in water at night"
        />

        <span className="project-section-label">02</span>
        <h3>Aesthetic Photograph</h3>
        <p>Nighttime photography & reflections</p>

        {/* Opens or closes the aesthetic photograph details */}
        <button
          className="photography-explore-button"
          onClick={() => setSelectedPhoto(selectedPhoto === 2 ? null : 2)}
          aria-expanded={selectedPhoto === 2}
        >
          {selectedPhoto === 2 ? "Close details ↑" : "Explore photograph ↓"}
        </button>

      </div>

      {/* Displays the aesthetic photograph documentation when selected */}
      {selectedPhoto === 2 && (
        <div className="photography-stage">

          <h3>02 - Aesthetic Photograph</h3>

          {/* Arranges the documentation into three columns */}
          <div className="photography-detail-columns">

            {/* Explains my creative decisions and composition */}
            <div className="photography-creative">

              <h4>Creative Decisions</h4>

              <p>
                For my aesthetic photograph, I wanted to experiment with
                nighttime photography, particularly how lights reflect off
                water. I was drawn to the Needle sculpture at the University
                of Limerick because I liked its movement and the way it
                reflected in the water below.

                I positioned the sculpture in the centre of the frame and
                stepped back to include the surrounding trees and lighting.
                I really liked the contrast between the warm yellow
                streetlights and the dark night sky. The reflections helped
                bring everything together, creating a balanced composition
                with a calm, peaceful atmosphere.
              </p>

            </div>

            {/* Shows the camera settings used for my nighttime photograph */}
            <div className="photography-settings">

              <h4>Camera Settings</h4>

              <p><strong>Camera:</strong> iPhone 17 Pro Max</p>
              <p><strong>Focal Length:</strong> 48 mm equivalent</p>
              <p><strong>Aperture:</strong> f/1.78</p>
              <p><strong>ISO:</strong> 1600</p>
              <p><strong>Shutter Speed:</strong> 1/17 sec</p>
              <p><strong>Lighting:</strong> Existing streetlights, no flash</p>

            </div>

            {/* Explains how I edited my nighttime photograph */}
            <div className="photography-editing">

              <h4>Editing & Adjustments</h4>

              <p>
                When editing this photograph, I wanted to keep the warm,
                peaceful atmosphere while improving the overall image.
                I reduced the highlights to stop the streetlights from
                appearing too bright and adjusted the warmth to tone down
                some of the strong yellow lighting. I also applied noise
                reduction to make the darker areas look less grainy.
                Finally, I cropped out the brick paving at the bottom
                so the water became the foreground, giving the
                photograph a cleaner composition.
              </p>

              {/* Lists the exact editing adjustments from my assignment */}
              <p><strong>Highlights:</strong> -30</p>
              <p><strong>Warmth:</strong> -15</p>
              <p><strong>Noise Reduction:</strong> 20</p>
              <p><strong>Cropping:</strong> Removed brick paving from the bottom</p>

            </div>

          </div>

        </div>
      )}

      {/* ---------- PHOTOGRAPH 03: MY PASSIONS ---------- */}

      <div className="photography-card photography-card-3">

        <img
          src={`${import.meta.env.BASE_URL}images/photography-series/photography-cover.jpg`}
          alt="Flat-lay composition representing my personal interests"
        />

        <span className="project-section-label">03</span>
        <h3>My Passions</h3>
        <p>Creative flat-lay photography</p>

        {/* Opens or closes the personal passions photograph details */}
        <button
          className="photography-explore-button"
          onClick={() => setSelectedPhoto(selectedPhoto === 3 ? null : 3)}
          aria-expanded={selectedPhoto === 3}
        >
          {selectedPhoto === 3 ? "Close details ↑" : "Explore photograph ↓"}
        </button>

      </div>

      {/* Displays the personal passions documentation when selected */}
      {selectedPhoto === 3 && (
        <div className="photography-stage">

          <h3>03 - My Passions</h3>

          {/* Arranges the documentation into three columns */}
          <div className="photography-detail-columns">

            {/* Explains the inspiration and composition */}
            <div className="photography-creative">

              <h4>Creative Decisions</h4>

              <p>
                For my final photograph, I wanted to capture the different
                things I am passionate about. I have so many interests that
                I found it difficult to choose just one, so I decided to
                bring them together in a single image that represents who
                I am.

                I created a flat-lay composition using objects from my
                hobbies, including horse riding, painting, drawing, sewing,
                baking and beauty. I chose a white background to help the
                colourful objects stand out and arranged them loosely by
                category, allowing some to overlap to bring everything
                together. I experimented with several different layouts
                before choosing the final arrangement, as I felt it best
                represented my personality while still creating a balanced
                composition.
              </p>

            </div>

            {/* Shows the camera settings and equipment */}
            <div className="photography-settings">

              <h4>Camera Settings</h4>

              <p><strong>Camera:</strong> iPhone 17 Pro Max</p>
              <p><strong>Camera App:</strong> Lumina</p>
              <p><strong>Focal Length:</strong> 48 mm equivalent</p>
              <p><strong>Aperture:</strong> f/1.8</p>
              <p><strong>ISO:</strong> 100</p>
              <p><strong>Shutter Speed:</strong> 1/100 sec</p>
              <p><strong>Lighting:</strong> Natural daylight, no flash</p>
              <p><strong>Equipment:</strong> Tripod</p>

            </div>

            {/* Explains how I edited my flat-lay photograph */}
            <div className="photography-editing">

              <h4>Editing & Adjustments</h4>

              <p>
                When editing this photograph, I wanted the background
                to appear as white as possible while keeping the colours
                of the objects bright and natural. I adjusted the exposure,
                brilliance and shadows to brighten the image, then
                increased the contrast, vibrance and definition to help
                the colours and smaller details stand out. I also reduced
                the highlights to prevent the brighter areas from
                looking too harsh.
              </p>

              {/* Lists the exact editing adjustments from my assignment */}
              <p><strong>Exposure:</strong> +5</p>
              <p><strong>Brilliance:</strong> +15</p>
              <p><strong>Shadows:</strong> +10</p>
              <p><strong>Contrast:</strong> +5</p>
              <p><strong>Vibrance:</strong> +10</p>
              <p><strong>Definition:</strong> +10</p>
              <p><strong>Highlights:</strong> -10</p>

            </div>

          </div>

        </div>
      )}

    </div>

  </section>
)}

{/*============================================
shows the content for my video production 
============================================*/}


{/* Displays my video production project only on its own page */}
{project.id === "click-into-the-moment" && (
 
 <section className="video-project">
{/* Quick project summary for portfolio visitors */}
<div className="project-quick-info">

  <div className="project-info-item">
    <span>My Role</span>
    <p>Director & Scriptwriter</p>
  </div>

  <div className="project-info-item">
    <span>Project Type</span>
    <p>Collaborative University Project</p>
  </div>

  <div className="project-info-item">
    <span>Tools</span>
    <p>Easypix 35mm, iPhone & CapCut</p>
  </div>

  <div className="project-info-item">
    <span>Deliverable</span>
    <p>2-minute Promotional Film</p>
  </div>

</div>
{/* Quick project overview for portfolio visitors */}
<div className="project-overview-grid">

  <div className="project-overview-item">
    <span className="project-section-label">
      01 — The Brief
    </span>

    <h2>The challenge</h2>

    <p>
      Create a promotional video for a product
      of our choice, using visual storytelling
      to communicate its appeal to a target audience.
    </p>

    <p>
      Our group selected the Easypix 35mm film
      camera, exploring friendship, nostalgia
      and the value of capturing everyday moments.
    </p>
  </div>

  <div className="project-overview-item">
    <span className="project-section-label">
      02 — My Contribution
    </span>

    <h2>What I did</h2>

    <ul className="project-contribution-list">
      <li>Creative direction</li>
      <li>Scriptwriting & scene planning</li>
      <li>Directing & filming</li>
      <li>Analogue photography</li>
      <li>Production coordination & reporting</li>
    </ul>
  </div>

</div>

{/* Featured project outcome */}
<section className="project-featured-outcome">

  <span className="project-section-label">
    03 — The Outcome
  </span>

  <h2>Memories on 35mm</h2>

  <p>
    A two-minute promotional film combining digital
    filmmaking with authentic analogue photography,
    celebrating friendship and everyday memories.
  </p>

  {/* Gallery of original developed film photographs */}
  <div className="video-film-grid">

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-03.jpg`}
      alt="Developed 35mm film photograph 3"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-01.jpg`}
      alt="Developed 35mm film photograph 1"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-02.jpg`}
      alt="Developed 35mm film photograph 2"
    />

    <img
      src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-04.jpg`}
      alt="Developed 35mm film photograph 4"
    />

  </div>

  <p className="project-outcome-caption">
    Original photographs captured using the Easypix
    35mm film camera.
  </p>

</section>

{/* Introduces the project development and documentation */}
<div className="project-documentation-intro">
  <span className="project-section-label">
    04 — Behind the Project
  </span>

  <h2>The creative process</h2>

  <p>
    Explore the development, production and personal
    reflection behind Click Into the Moment.
  </p>
</div>

{/* Expandable group production blog */}
<details className="project-blog">
  <summary className="project-blog-heading">
    <div>
      <h3>Blog 1 — Group Video Production</h3>
      <p>Concept, planning, filming and editing</p>
    </div>
    <i className="bi bi-chevron-down project-blog-chevron"></i>
  </summary>

  <div className="project-blog-content">

    {/* Introduces the background and purpose of my video project */}
    <h3>Project Overview</h3>

    {/* Explains the concept and purpose of my video production project */}
<p>
  Click Into the Moment is a nostalgic promotional film created
  for the Easypix 35mm film camera. The project explores friendship,
  shared experiences and the importance of capturing everyday
  moments through analogue photography.
</p>

{/* Explains how the video concept was developed */}
<h3>Concept Development</h3>

<p>
  Our group explored several ideas for promoting the Easypix 35mm
  camera, including a grandmother sharing old photographs and
  friends capturing a day together. We developed these ideas
  into a story about an international student looking back
  on her time in Limerick, using film photographs to connect
  friendship, memories and nostalgia.
</p>

{/* Displays my initial concept brainstorming */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/concept-development.jpg`}
  alt="Initial brainstorming exploring the Easypix camera concept and target audience"
  className="video-process-image"
/>

{/* Explains the planning process before filming */}
<h3>Pre-production & Storyboarding</h3>

<p>
  During pre-production, our group developed the storyline,
  planned the individual scenes and created a storyboard
  to guide filming. I took responsibility for writing and
  organising the final script, making sure the actions,
  camera shots and transitions were clearly described.
</p>

<p>
  The storyboard helped us visualise how the scenes would
  connect and how the Easypix camera would be incorporated
  into the story. It also provided a reference during filming,
  although some shots needed to be adapted to suit the
  locations and conditions.
</p>

{/* Displays the group storyboard used during planning */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/storyboard.jpg`}
  alt="Hand-drawn storyboard showing the planned camera shots and scenes around Limerick"
  className="video-process-image video-storyboard-image"
/>

{/* Credits the group member who illustrated the storyboard */}
<p className="video-image-caption">
  Storyboard illustrating the planned shot sequence for
  Click Into the Moment. Illustrated by a group member
  as part of our collaborative pre-production process.
</p>

{/* Explains the filming process and locations */}
<h3>Filming & Production</h3>

<p>
  Filming took place across two stages. The bedroom scenes
  were filmed separately by Abby and Martina, while I was
  involved in filming around Limerick city centre. Our
  locations included the Treaty Stone, St Mary's Cathedral
  and the Milk Market, providing recognisable backdrops
  for the story.
</p>

<p>
  During filming, I helped direct the group, organise shots
  and coordinate movements to capture natural interactions
  between the characters. We followed our storyboard while
  adapting camera positions and scenes when necessary.
  I also appeared in the advertisement and helped capture
  photographs using my Easypix 35mm camera.
</p>


{/* Explains the group's cinematography decisions */}
<h3>Cinematography & Shot Selection</h3>

<p>
  We used a combination of wide shots, medium shots
  and close-ups to communicate the story visually.
  Wide shots established the locations around
  Limerick, while medium shots captured the friends
  walking, laughing and interacting naturally.
  Close-ups focused on the Easypix camera,
  demonstrating how it was held and used to
  capture photographs.
</p>

<p>
  We also used shots from the photographer's
  perspective, moving between someone taking a
  photograph and footage of the moment being
  captured. This helped viewers feel part of the
  experience. All footage was filmed in landscape
  orientation using an iPhone 17 and tripod,
  helping us maintain steady and consistent shots.
</p>

{/* Explains the editing techniques used in the video */}
<h3>Editing & Visual Effects</h3>

<p>
  Our group used CapCut to edit the advertisement,
  combining transitions, visual effects and shorter
  cuts to create a consistent narrative. At the
  beginning, the video zooms into the Easypix camera
  lens in Lea's bedroom before transitioning into
  her memories. The same transition is used to
  return to the bedroom at the end, connecting
  the flashback with the present.
</p>

<p>
  When a character takes a photograph, the footage
  briefly freezes and the actual developed 35mm
  photograph appears on screen. This allows viewers
  to see the results of using the camera. We also
  shortened longer scenes to maintain the pace
  of the advertisement and created a stop-motion
  sequence featuring the Easypix camera surrounded
  by printed photographs for the ending.
</p>

{/* Explains the soundtrack and sound design */}
<h3>Sound & Music</h3>

<p>
  For the background music, our group selected
  The Trip by Marat Mukhamadiev (MarkJuly),
  sourced from Pixabay. Its upbeat acoustic
  sound complemented the scenes of friends
  exploring Limerick and helped create a
  happy, nostalgic atmosphere.
</p>

<p>
  We chose not to include dialogue, allowing
  the music, actions and photographs to tell
  the story. Camera shutter-click sound effects
  were added whenever a photograph was taken
  and the developed 35mm image appeared.
  These sounds helped connect the photographs
  to the Easypix camera and made the
  interactions feel more realistic.
</p>

{/* References for music and sound effects */}
<p>References</p>

<p>
  Mukhamadiev, M. (n.d.) <em>The Trip</em> [Music].
  Pixabay. Available at:{" "}
  <a
    href="https://pixabay.com/music/upbeat-uplifting-acoustic-indie-folk-the-trip-112317/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Pixabay - The Trip
  </a>
</p>

<p>
  Kaua Silbershlach Parodes (n.d.) <em>Shutter Click 2</em>
  [Sound effect]. Pixabay. Available at:{" "}
  <a
    href="https://pixabay.com/sound-effects/technology-shutter-click-2-494026/"
    target="_blank"
    rel="noopener noreferrer"
  >
    Pixabay - Shutter Click 2
  </a>
</p>

{/* Explains the challenges encountered during production */}
<h3>Challenges & Problem-Solving</h3>

<p>
  One of the main challenges was coordinating filming
  schedules while working around unpredictable weather.
  Most scenes were filmed outdoors, and the overcast
  conditions created uncertainty when using slightly
  expired 35mm film, as we could not check the photographs
  until they were developed.
</p>

<p>
  Filming in public spaces also required flexibility.
  We had to position equipment safely, avoid obstructing
  pedestrians and adapt some of our planned shots.
  Maintaining continuity was particularly important,
  especially when the camera was passed between characters
  and the perspective needed to change with them.
</p>

{/* Reflects on the final outcome and learning */}
<h3>Final Outcome</h3>

<p>
  The final advertisement brings together our original
  concept of friendship, nostalgia and analogue photography.
  The developed 35mm photographs became part of the finished
  video, reinforcing the idea of capturing meaningful moments
  rather than focusing on creating perfect images.
</p>

{/* Displays four developed 35mm film photographs */}
<div className="video-film-grid">
  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-03.jpg`}
    alt="Developed 35mm film photograph 3"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-01.jpg`}
    alt="Developed 35mm film photograph 1"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-02.jpg`}
    alt="Developed 35mm film photograph 2"
  />

  <img
    src={`${import.meta.env.BASE_URL}images/click-into-the-moment/film-photo-04.jpg`}
    alt="Developed 35mm film photograph 4"
  />
</div>
  </div>
</details>

{/* Expandable individual production reflection */}
<details className="project-blog">
  <summary className="project-blog-heading">
    <div>
      <h3>Blog 2 — Individual Production Reflection</h3>
      <p>My responsibilities, experience and learning</p>
    </div>
    <i className="bi bi-chevron-down project-blog-chevron"></i>
  </summary>

  <div className="project-blog-content">


{/* Explains my individual contribution to the group project */}
<h3>My Role & Responsibilities</h3>

<p>
  As director, I helped shape the creative direction of the
  advertisement, guiding how the story would be communicated
  through each scene. I contributed to the group brainstorming
  and script development before organising and writing the
  final script to support our storyboard and filming.
</p>

<p>
  During production, I directed scenes, helped with filming
  and appeared in the advertisement. I also supplied the
  Easypix 35mm camera, organised the development of our
  film photographs and led the preparation of our group
  production report.
</p>

{/* Displays a behind-the-scenes photograph from filming */}
<img
  src={`${import.meta.env.BASE_URL}images/click-into-the-moment/behind-the-scenes.jpg`}
  alt="Behind-the-scenes photograph taken during filming in Limerick city centre"
  className="video-process-image video-behind-scenes-image"
/>

{/* Describes the photograph */}
<p className="video-image-caption">
  Behind the scenes during the filming of
  Click Into the Moment in Limerick city centre.
</p>

<p>
  One of the things I enjoyed most about this project was
  developing my interest in film photography. I originally
  bought the Easypix camera because I liked the idea of
  capturing a moment without immediately checking or
  retaking the photograph. Seeing our developed photographs
  reinforced this for me. Not every image turned out
  perfectly, particularly because of the weather and older
  film, but I felt that these imperfections added to their
  character. This connected closely with the message of
  our advertisement: enjoying the moment rather than
  trying to capture the perfect photograph.
</p>

{/* Reflects on the skills developed through directing */}
<p>
  Taking on the role of director was a valuable learning
  experience. Initially, I found it challenging to explain
  how I wanted scenes to look while making sure everyone
  felt comfortable in front of the camera. As filming
  progressed, I became more confident in giving clear,
  simple directions and encouraging natural interactions.
  I also learned the importance of trusting my group,
  particularly when I was appearing in scenes and could
  not see exactly what was being filmed. This experience
  helped me develop my communication, teamwork and
  creative decision-making skills.
</p>

{/* Reflects on challenges and future improvements */}
<p>
  One of the biggest things I learned was the importance
  of continuity when telling a story through video.
  Because our advertisement involved passing the film
  camera between friends, we had to pay attention to
  whose perspective each shot represented. I also
  underestimated how much planning was needed to turn
  our storyboard into actual footage, particularly when
  working around the weather and public locations.
  In future projects, I would plan alternative shots,
  allow more flexibility in the filming schedule and
  document more of the behind-the-scenes process.
</p>

{/* Concludes the personal reflection */}
<p>
  Overall, this project gave me a greater appreciation
  for the creative process behind video production.
  Before this assignment, filmmaking was not something
  I had a particularly strong interest in, but I really
  enjoyed developing our ideas into a finished
  advertisement. I especially enjoyed working behind
  the camera and seeing how our different contributions
  came together. The experience has encouraged me to
  explore photography and filmmaking further, while
  giving me more confidence in directing and
  communicating creative ideas.
</p>
  </div>
</details>
  </section>
)}
</main>

{/* puts my reusable footer at the bottom of the project page */}
<Footer />
    </div>
  );
}

export default ProjectDetail;