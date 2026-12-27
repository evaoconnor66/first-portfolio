
export default function Nuvair() {

return (
  <>
    {/* Project information */}
    <div className="project-quick-info equia-project-info">
      <div className="project-info-item">
        <span>My Role</span>
        <p>Product Designer</p>
      </div>

      <div className="project-info-item">
        <span>Project Type</span>
        <p>Industry-led Group Project</p>
      </div>

      <div className="project-info-item">
        <span>Year</span>
        <p>2025</p>
      </div>

      <div className="project-info-item">
        <span>Duration</span>
        <p>6 weeks</p>
      </div>

      <div className="project-info-item">
        <span>Industry Collaboration</span>
        <p>Dolmen</p>
      </div>

      <div className="project-info-item">
        <span>Deliverables</span>
        <p>Concept development, product design &amp; visual communication</p>
      </div>
    </div>

    {/* 01 The Challenge and 02 My Contribution */}
    <div className="project-overview-grid equia-project-overview">
      <div className="project-overview-item">
        <span className="project-section-label">
          <span className="equia-heading-number">01</span> The Challenge
        </span>

        <h2>Rethinking respiratory care.</h2>

        <p>
          Working in response to an industry brief issued by Dolmen,
          our team explored what a more sustainable dry powder inhaler
          could look like in 2035.
        </p>

        <p>
          The challenge was to consider product longevity, material
          selection and everyday usability while maintaining a
          compact and approachable product experience.
        </p>
      </div>

      <div className="project-overview-item">
        <span className="project-section-label">
          <span className="equia-heading-number">02</span> My Contribution
        </span>

        <h2>Designing within a team.</h2>

        <div className="equia-contribution-list">
          <span>Research &amp; collaborative ideation</span>
          <span>Concept sketching</span>
          <span>Product form exploration</span>
          <span>Interaction development</span>
          <span>Visual communication</span>
          <span>Final presentation board design</span>
        </div>
      </div>
    </div>

    <section className="project-process">

      {/* 03 Concept Exploration */}
      <section className="equia-concept-exploration">
        <span className="project-section-label">
          <span className="equia-heading-number">03</span> CONCEPT EXPLORATION
        </span>

        <h2>Exploring alternative interactions.</h2>

        <p className="equia-concept-introduction">
          My concept development explored different approaches to
          inhaler form, cartridge replacement and dose preparation.
          Through sketching, I investigated how physical interactions
          and visual feedback could support a more intuitive
          everyday experience.
        </p>

        <div className="nuvair-concept-grid">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/nuvair/nuvair-concept-01.png`}
              alt="NUVAIR refillable cartridge concept sketch"
            />
            <figcaption>
              <span>CONCEPT 01</span>
              <h3>Refillable cartridge</h3>
              <p>
                Exploring cartridge replacement, grip and
                visible feedback within a handheld form.
              </p>
            </figcaption>
          </figure>

          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/nuvair/nuvair-concept-02.png`}
              alt="NUVAIR compact rotating inhaler concept sketch"
            />
            <figcaption>
              <span>CONCEPT 02</span>
              <h3>Compact rotating form</h3>
              <p>
                Investigating a pocket-sized configuration
                with a rotating dose preparation mechanism.
              </p>
            </figcaption>
          </figure>

          <figure className="nuvair-concept-wide">
            <img
              src={`${import.meta.env.BASE_URL}images/nuvair/nuvair-concept-03.png`}
              alt="NUVAIR rotating interaction sequence sketch"
            />
            <figcaption>
              <span>INTERACTION DEVELOPMENT</span>
              <h3>Exploring the user journey.</h3>
              <p>
                Developing the relationship between physical
                movement, dose preparation and visual feedback
                through sequential interaction sketches.
              </p>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 04 Final Design */}
      <section className="equia-sense-section">
        <span className="project-section-label">
          <span className="equia-heading-number">04</span> FINAL DESIGN
        </span>

        <h2>Designed around reuse.</h2>

        <p className="equia-sense-introduction">
          The team's final concept brought together a reusable
          inhaler body, replaceable cartridges and considered
          physical interactions. The proposed design explored
          how product longevity and everyday usability could
          inform a more sustainable approach to respiratory care.
        </p>

        <div className="nuvair-final-layout">
          <figure className="nuvair-design-board">
            <img
              src={`${import.meta.env.BASE_URL}images/nuvair/nuvair-design-board.png`}
              alt="NUVAIR final presentation board showing the product concept, features and design development"
            />
            <figcaption>
              Final presentation board designed by me,
              communicating our team's developed product concept.
            </figcaption>
          </figure>

          <div className="nuvair-final-features">
            <h3>Key design features.</h3>

            <div>
              <span className="equia-research-key">
                01 REFILLABLE CARTRIDGES
              </span>
              <p>
                Replaceable powder cartridges intended to
                reduce the need to discard the entire device.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                02 ERGONOMIC FORM
              </span>
              <p>
                A compact, curved profile designed around
                handheld use and everyday portability.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                03 DOSE COUNTER
              </span>
              <p>
                A visible counter intended to help users
                keep track of their doses.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                04 VISUAL FEEDBACK
              </span>
              <p>
                A feedback window designed to communicate
                movement within the dose preparation mechanism.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                05 DETACHABLE MOUTHPIECE
              </span>
              <p>
                A removable mouthpiece designed with
                cleaning and maintenance in mind.
              </p>
            </div>

            <div>
              <span className="equia-research-key">
                06 MATERIAL CONSIDERATIONS
              </span>
              <p>
                Proposed material choices included recycled
                polypropylene content, with consideration
                given to durability and product lifespan.
              </p>
            </div>
          </div>
        </div>

        <p className="nuvair-team-credit">
          The final product design, CAD development and product
          visualisations were collaborative team outputs.
          The individual concept sketches and final presentation
          board shown here represent my own design contributions.
        </p>
      </section>

      {/* 05 Reflection */}
      <section className="equia-sense-section">
        <span className="project-section-label">
          <span className="equia-heading-number">05</span> REFLECTION
        </span>

        <h2>Designing for a more sustainable future.</h2>

        <p>
          Working within a multidisciplinary design challenge
          allowed me to explore the relationship between
          sustainability, product functionality and user
          interaction within a medical device context.
        </p>

        <p>
          The project strengthened my collaborative design,
          concept sketching and visual communication skills,
          while providing experience responding to an
          industry-led design brief.
        </p>

        <p className="nuvair-team-credit">
          NUVAIR was developed as an academic design concept.
          Its clinical performance and environmental impact
          have not been independently validated.
        </p>
      </section>

    </section>
  </>
);
}
