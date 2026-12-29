import { useState } from "react";
import EquiaResearchExpandable, {
  EquiaResearchDetail,
  type EquiaResearchCategoryId,
} from "../components/EquiaResearchExpandable";

export default function Equia() {
const [researchOpen, setResearchOpen] = useState(false);
const [researchCategory, setResearchCategory] = useState<EquiaResearchCategoryId | null>(null);

function handleResearchMainToggle(open: boolean) {
  setResearchOpen(open);
  if (!open) setResearchCategory(null);
}



return (
 <>

{/* Introduces the Equia challenge and contribution */}
<div className="project-overview-grid equia-project-overview">
  <div className="project-overview-item">
    <span className="project-section-label">
      <span className="equia-heading-number">01</span> The Challenge
    </span>

    <h2>Recognising the unseen<span className="heading-accent">.</span></h2>

    <p>
      Equine back discomfort can be difficult to recognise during everyday riding and care routines, particularly before visible signs develop.
    </p>

    <p>
      Equia explores how physical products and digital technology could help riders recognise changes earlier and make more informed decisions about their horses' wellbeing.
    </p>
  </div>

  <div className="project-overview-item">
    <span className="project-section-label">
      <span className="equia-heading-number">02</span> My Contribution
    </span>

    <h2>What I did<span className="heading-accent">.</span></h2>

    <p>As an individual final year design project, I led the entire process from initial research through to product development, prototyping and evaluation.</p>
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
    <h2>One connected experience<span className="heading-accent">.</span></h2>
  </div>

  <p className="equia-solution-introduction">
    Three complementary products bring monitoring, recovery support and digital guidance together within one equine care system.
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
        A handheld monitoring device designed to help riders identify changes in heat and sensitivity across the horse's back.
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
        A proposed therapeutic recovery rug designed to support temperature-based recovery as part of everyday equine care.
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
        A mobile experience that guides monitoring sessions, translates readings into accessible feedback and supports ongoing care routines.
      </p>
    </article>
  </div>
</section>
{/* shows the main stages of my design process */}
<section className="project-process">
<section className="equia-research">
  <span className="project-section-label"><span className="equia-heading-number">04</span> RESEARCH &amp; DISCOVERY</span>
  <h2>Understanding the horse and rider<span className="heading-accent">.</span></h2>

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
        My research explored the relationship between equine anatomy, saddle fit, movement and behaviour, focusing particularly on developing horses aged two to six.
      </p>
      <p>
        I identified a gap between professional assessment and the tools available to riders during everyday care.
      </p>

      <p>This highlighted an opportunity to support riders in recognising changes earlier, without replacing professional assessment.</p>
    </div>
  </div>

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
        <p>Subtle behavioural changes may be early indicators of discomfort.</p>
      </div>
      <div>
        <span>03</span>
        <h4>Anatomy changes</h4>
        <p>Muscular development can affect saddle suitability over time.</p>
      </div>
      <div>
        <span>04</span>
        <h4>Everyday practicality</h4>
        <p>Equipment must accommodate busy, wet and muddy yard environments.</p>
      </div>
      <div>
        <span>05</span>
        <h4>Accessibility and confidence</h4>
        <p>Riders need accessible information that supports informed decisions.</p>
      </div>
      <div>
        <span>06</span>
        <h4>Trust and discretion</h4>
        <p>New products should integrate naturally into existing care routines.</p>
      </div>
    </div>
  </div>
  <div className="equia-research-implication">
    <span className="equia-research-implication-label">Design Direction</span>
    <h3>Earlier awareness, not diagnosis.</h3>
    <p>These findings shaped a design direction centred on accessible monitoring, practical recovery support and clear digital feedback that could fit naturally into everyday equine care.</p>
  </div>
  <div className="equia-research-methodology">
    <EquiaResearchExpandable
        mainOpen={researchOpen}
        activeCategory={researchCategory}
        onMainToggle={handleResearchMainToggle}
        onCategoryChange={setResearchCategory}
      />
    {researchOpen && researchCategory && (
      <EquiaResearchDetail category={researchCategory} />
    )}
  </div>
</section>
  <section className="equia-concept-exploration">
    <span className="project-section-label"><span className="equia-heading-number">05</span> CONCEPT EXPLORATION</span>
    <h2>Exploring the possibilities<span className="heading-accent">.</span></h2>
    <p className="equia-concept-introduction">
      I explored six initial ideas addressing equine comfort, movement and everyday care before developing three distinct product directions.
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
        Each concept addressed a different opportunity identified through research.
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
      <div className="equia-concept-direction-layout">
        <div className="equia-concept-direction-copy">
          <h3>From individual products to a connected system.</h3>
          <p>
            Market research identified similar adaptive numnah products already available. Following concept evaluation and tutor feedback, I selected monitoring and recovery as stronger opportunities for further development.
          </p>
          <p>
            A digital experience connects both products, supporting the journey from observation to informed care.
          </p>
        </div>
        <div className="equia-concept-selection-diagram" aria-label="Concept selection diagram showing Adaptive numnah explored but not progressed, and Handheld monitoring and Recovery rug developed into Equia Sense and Equia Restore, connected through Equia App">
          <div className="equia-concept-selection-neutral">
            <span>01</span>
            <strong>Adaptive numnah</strong>
            <small>Similar approaches already available.</small>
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
          <p>The selected direction brings physical product design, textile development and digital interaction together within a shared design language.</p>
        </div>
      </details>
    </div>
  </section>
  <section className="equia-sense-section">
    <span className="project-section-label"><span className="equia-heading-number">06</span> EQUIA SENSE</span>
    <h2>Designing for the hand<span className="heading-accent">.</span></h2>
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
    <h2>Designing around the horse<span className="heading-accent">.</span></h2>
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
    <h2>Connecting the experience<span className="heading-accent">.</span></h2>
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
    <h2>Refining through physical interaction<span className="heading-accent">.</span></h2>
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
    <h2>Designing beyond the concept<span className="heading-accent">.</span></h2>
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
  <span className="project-section-label"><span className="equia-heading-number">11</span> Final Outcome</span>

  <h2>Bringing Equia together<span className="heading-accent">.</span></h2>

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
<section className="project-outcome equia-reflection">
  <span className="project-section-label"><span className="equia-heading-number">12</span> Reflection</span>

  <h2>Looking back and moving forward<span className="heading-accent">.</span></h2>

  <p>
    Equia allowed me to bring together multiple areas of design
    within a single project, from research and ergonomic
    development to engineering, textile construction and
    digital interface design.
  </p>

  <div className="equia-reflection-grid">
    <div>
  <h3>Project achievements</h3>

  <p>
    I developed a cohesive product system through iterative
    design, physical prototyping, user evaluation and digital
    interface development.
  </p>

    </div>
    <div>
  <h3>Future development</h3>

  <p>
    Further development would focus on sensor accuracy,
    functional integration, testing within equestrian
    environments and validation with equine professionals.
  </p>
    </div>
  </div>
</section>

  </>
);
}
