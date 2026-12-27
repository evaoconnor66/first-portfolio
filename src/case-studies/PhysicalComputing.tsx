
export default function PhysicalComputing() {

return (
  <>
    {/* Project information */}
    <div className="project-quick-info equia-project-info">
      <div className="project-info-item">
        <span>My Role</span>
        <p>Interaction Designer &amp; Creative Developer</p>
      </div>

      <div className="project-info-item">
        <span>Project Type</span>
        <p>Individual MSc Project</p>
      </div>

      <div className="project-info-item">
        <span>Year</span>
        <p>2026</p>
      </div>

      <div className="project-info-item">
        <span>Duration</span>
        <p>Autumn Semester</p>
      </div>

      <div className="project-info-item">
        <span>Tools &amp; Technologies</span>
        <p>Arduino, Processing, Affinity &amp; DaVinci Resolve</p>
      </div>

      <div className="project-info-item">
        <span>Deliverables</span>
        <p>Interactive installation, functional prototypes &amp; technical documentation</p>
      </div>
    </div>

    <section className="project-process pc-process">

      {/* 01 Concept */}
      <section className="equia-sense-section pc-concept">
        <span className="project-section-label">
          <span className="equia-heading-number">01</span> THE CONCEPT
        </span>

        <h2>Your presence changes everything.</h2>

        <p>
          This interactive art installation explores curiosity,
          discovery and unpredictability through a virtual
          environment of sand and moving marbles.
        </p>

        <p>
          Inspired by magnetic attraction and repulsion,
          I wanted to create an experience where participants
          could influence their surroundings without having
          complete control over the outcome. Physical gestures
          change the movement of the marbles, creating
          unexpected collisions, patterns and temporary
          trails within the sand.
        </p>

        <figure className="pc-feature-video">
          <video
            controls
            playsInline
            preload="none"
            poster={`${import.meta.env.BASE_URL}images/physical-computing/pc-v15-final-preview.png`}
            aria-label="Refined interactive sand and marble environment"
          >
            <source
              src={`${import.meta.env.BASE_URL}videos/physical-computing/pc-v15-final.mp4`}
              type="video/mp4"
            />
          </video>

          <figcaption>
            Refined digital prototype demonstrating the
            visual environment and marble behaviour.
          </figcaption>
        </figure>

        <details className="pc-expandable">
          <summary>Explore the initial brainstorming</summary>

          <div className="pc-expandable-content">
            <div className="pc-gallery-three">
              {["01", "02", "03"].map((number) => (
                <figure key={number}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/physical-computing/pc-brainstorm-${number}.jpeg`}
                    alt={`Initial physical computing brainstorming ${number}`}
                    loading="lazy"
                  />
                </figure>
              ))}
            </div>

            <p className="pc-caption">
              Early handwritten exploration of possible
              interactions, technologies and creative directions.
            </p>
          </div>
        </details>
      </section>

      {/* 02 Interaction Design */}
      <section className="equia-sense-section pc-interaction">
        <span className="project-section-label">
          <span className="equia-heading-number">02</span> INTERACTION DESIGN
        </span>

        <h2>Influence rather than control.</h2>

        <p>
          The experience was designed around two contrasting
          physical gestures. Touching a sensor is an intuitive
          action, while hovering above it introduces an
          interaction that participants can discover through
          experimentation.
        </p>

        <div className="pc-interaction-grid">
          <div>
            <span className="pc-interaction-number">01</span>
            <h3>Hover to attract</h3>
            <p>
              Bringing a hand close to a sensor attracts
              the marbles towards that side of the environment.
            </p>
          </div>

          <div>
            <span className="pc-interaction-number">02</span>
            <h3>Touch to repel</h3>
            <p>
              Touching the sensor pushes the marbles away,
              creating movement and unexpected collisions.
            </p>
          </div>

          <div>
            <span className="pc-interaction-number">03</span>
            <h3>Interact together</h3>
            <p>
              Two independent sensors allow participants
              to influence the same environment simultaneously.
            </p>
          </div>
        </div>

        <div className="pc-interaction-media">
          <figure className="pc-portrait-video">
            <video
              controls
              playsInline
              preload="none"
              poster={`${import.meta.env.BASE_URL}images/physical-computing/pc-sensor-interaction-preview.png`}
              aria-label="Hand interacting with the capacitive sensor"
            >
              <source
                src={`${import.meta.env.BASE_URL}videos/physical-computing/pc-sensor-interaction.mp4`}
                type="video/mp4"
              />
            </video>

            <figcaption>
              Physical interaction with the capacitive sensor.
            </figcaption>
          </figure>

          <div>
            <h3>Designing for discovery.</h3>

            <p>
              Rather than providing complete control over
              individual marbles, the interactions influence
              their movement within a shared environment.
              Collisions between marbles create additional
              movement and unpredictable chain reactions.
            </p>

            <p>
              Temporary trails reveal previous movement,
              allowing participants to see the visual
              consequences of their interactions before
              the sand gradually returns to its original state.
            </p>

            <figure>
              <img
                src={`${import.meta.env.BASE_URL}images/physical-computing/pc-v15-final-cover-75.png`}
                alt="Marbles and temporary trails within the digital sand environment"
                loading="lazy"
              />

              <figcaption>
                Visual traces of movement within the sand.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 03 Technical Development */}
      <section className="equia-sense-section pc-technical">
        <span className="project-section-label">
          <span className="equia-heading-number">03</span> TECHNICAL DEVELOPMENT
        </span>

        <h2>Connecting physical and digital interactions.</h2>

        <p>
          The installation combines Arduino-based capacitive
          sensing with a custom Processing environment.
          Physical interactions are detected by the sensors,
          interpreted by the Arduino and communicated to
          Processing through serial communication.
        </p>

        <div className="pc-system-flow">
          <div>
            <span>01</span>
            <h3>Physical input</h3>
            <p>Hand proximity and touch</p>
          </div>

          <div>
            <span>02</span>
            <h3>Capacitive sensing</h3>
            <p>Aluminium foil sensors</p>
          </div>

          <div>
            <span>03</span>
            <h3>Arduino</h3>
            <p>Detection and serial communication</p>
          </div>

          <div>
            <span>04</span>
            <h3>Processing</h3>
            <p>Movement and visual feedback</p>
          </div>
        </div>

        <div className="pc-hardware-layout">
          <figure>
            <img
              src={`${import.meta.env.BASE_URL}images/physical-computing/pc-complete-circuit.jpeg`}
              alt="Complete Arduino circuit with two aluminium foil capacitive sensors"
              loading="lazy"
            />

            <figcaption>
              Complete dual-sensor circuit.
            </figcaption>
          </figure>

          <div>
            <h3>Building the physical system.</h3>

            <p>
              I developed a dual-sensor circuit using an
              Arduino Uno, breadboard, resistors and
              aluminium foil sensing surfaces.
            </p>

            <p>
              Each sensor was independently calibrated
              to distinguish between no interaction,
              hovering and direct touch. These states
              were used to trigger different behaviours
              within the digital environment.
            </p>

            <p>
              The development process involved refining
              sensor sensitivity, wiring arrangements
              and communication between Arduino and
              Processing.
            </p>
          </div>
        </div>

        <div className="pc-gallery-three pc-hardware-gallery">
          {[
            {
              file: "pc-arduino-breadboard.jpeg",
              caption: "Arduino and breadboard development."
            },
            {
              file: "pc-shielded-cable.jpeg",
              caption: "Shielded cable connections."
            },
            {
              file: "pc-sensor-closeup.jpeg",
              caption: "Aluminium foil capacitive sensor."
            }
          ].map((item) => (
            <figure key={item.file}>
              <img
                src={`${import.meta.env.BASE_URL}images/physical-computing/${item.file}`}
                alt={item.caption}
                loading="lazy"
              />

              <figcaption>{item.caption}</figcaption>
            </figure>
          ))}
        </div>

        <h3 className="pc-subheading">
          Refining sensor reliability.
        </h3>

        <p>
          During physical testing, I investigated fluctuations
          in sensor readings and refined the circuit using
          shielded wiring and 4.7 MΩ resistors. Independent
          calibration helped establish more reliable
          distinctions between proximity and touch.
        </p>

        <details className="pc-expandable">
          <summary>Explore the technical diagrams</summary>

          <div className="pc-expandable-content">
            <div className="pc-diagram-grid">
              {[
                {
                  file: "pc-circuit-schematic.svg",
                  title: "Final circuit schematic"
                },
                {
                  file: "pc-sensor-construction.svg",
                  title: "Sensor construction"
                },
                {
                  file: "pc-capacitive-sensing.svg",
                  title: "Capacitive sensing principles"
                },
                {
                  file: "pc-system-architecture.svg",
                  title: "System architecture"
                }
              ].map((item) => (
                <figure key={item.file}>
                  <img
                    src={`${import.meta.env.BASE_URL}images/physical-computing/${item.file}`}
                    alt={item.title}
                    loading="lazy"
                  />

                  <figcaption>{item.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </details>
      </section>

      {/* 04 Experimentation */}
      <section className="equia-sense-section pc-experimentation">
        <span className="project-section-label">
          <span className="equia-heading-number">04</span> EXPERIMENTATION
        </span>

        <h2>Building complexity through iteration.</h2>

        <p>
          The Processing environment was developed
          incrementally, beginning with a single moving
          marble before introducing multiple marbles,
          collisions, physical interactions and visual
          feedback.
        </p>

        <div className="pc-video-grid">
          {[
            {
              file: "pc-single-marble",
              title: "Single marble movement",
              description:
                "Establishing movement, velocity and boundary behaviour."
            },
            {
              file: "pc-multiple-marbles",
              title: "Multiple marble interactions",
              description:
                "Introducing collisions and movement transfer between marbles."
            }
          ].map((item) => (
            <article className="pc-video-item" key={item.file}>
              <video
                controls
                playsInline
                preload="none"
                poster={`${import.meta.env.BASE_URL}images/physical-computing/${item.file}-preview.png`}
                aria-label={item.title}
              >
                <source
                  src={`${import.meta.env.BASE_URL}videos/physical-computing/${item.file}.mp4`}
                  type="video/mp4"
                />
              </video>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <h3 className="pc-subheading">
          Developing the visual environment.
        </h3>

        <p>
          As the interaction system developed, I experimented
          with sand grooves, fading trails, marble appearance
          and visual responses to participant input.
          These elements helped communicate movement
          while maintaining the exploratory nature
          of the experience.
        </p>

        <div className="pc-video-grid">
          {[
            {
              file: "pc-v12",
              title: "Sand ripple experimentation",
              description:
                "Exploring additional visual responses within the sand environment."
            },
            {
              file: "pc-v13",
              title: "Interaction feedback",
              description:
                "Introducing text and visual cues to encourage exploration."
            }
          ].map((item) => (
            <article className="pc-video-item" key={item.file}>
              <video
                controls
                playsInline
                preload="none"
                poster={`${import.meta.env.BASE_URL}images/physical-computing/${item.file}-preview.png`}
                aria-label={item.title}
              >
                <source
                  src={`${import.meta.env.BASE_URL}videos/physical-computing/${item.file}.mp4`}
                  type="video/mp4"
                />
              </video>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <details className="pc-expandable">
          <summary>Explore additional Processing experiments</summary>

          <div className="pc-expandable-content">
            <div className="pc-video-grid">
              {[
                {
                  file: "pc-v10",
                  title: "Stationary marble behaviour"
                },
                {
                  file: "pc-v11",
                  title: "Hover feedback"
                }
              ].map((item) => (
                <article className="pc-video-item" key={item.file}>
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={`${import.meta.env.BASE_URL}images/physical-computing/${item.file}-preview.png`}
                    aria-label={item.title}
                  >
                    <source
                      src={`${import.meta.env.BASE_URL}videos/physical-computing/${item.file}.mp4`}
                      type="video/mp4"
                    />
                  </video>

                  <h3>{item.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </details>

        <details className="pc-expandable">
          <summary>Explore the development documentation</summary>

          <div className="pc-expandable-content">
            <div className="pc-gallery-two">
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/physical-computing/pc-marble-movement.jpg`}
                  alt="Documented development of marble movement"
                  loading="lazy"
                />

                <figcaption>
                  Developing marble movement.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/physical-computing/pc-marble-bounce.jpg`}
                  alt="Documented development of marble boundary behaviour"
                  loading="lazy"
                />

                <figcaption>
                  Developing boundary and bounce behaviour.
                </figcaption>
              </figure>
            </div>

            <div className="pc-documentation-layout">
              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/physical-computing/pc-code-development.png`}
                  alt="Early Processing code development documentation"
                  loading="lazy"
                />

                <figcaption>
                  Early code development and logic.
                </figcaption>
              </figure>

              <figure>
                <img
                  src={`${import.meta.env.BASE_URL}images/physical-computing/pc-overview.png`}
                  alt="Overview of physical computing project documentation"
                  loading="lazy"
                />

                <figcaption>
                  Project development documentation.
                </figcaption>
              </figure>
            </div>
          </div>
        </details>
      </section>

      {/* 05 Physical Installation */}
      <section className="equia-sense-section pc-installation">
        <span className="project-section-label">
          <span className="equia-heading-number">05</span> PHYSICAL INSTALLATION
        </span>

        <h2>Bringing the experience into a physical space.</h2>

        <p>
          The working installation was presented as a
          tabletop projection with two capacitive sensors
          positioned at opposite ends of the interactive
          environment.
        </p>

        <div className="pc-installation-layout">
          <figure className="pc-portrait-video">
            <video
              controls
              playsInline
              preload="none"
              poster={`${import.meta.env.BASE_URL}images/physical-computing/pc-installation-demonstration-preview.png`}
              aria-label="Demonstration of the physical interactive installation"
            >
              <source
                src={`${import.meta.env.BASE_URL}videos/physical-computing/pc-installation-demonstration.mp4`}
                type="video/mp4"
              />
            </video>

            <figcaption>
              Demonstration of the working physical installation.
            </figcaption>
          </figure>

          <div>
            <h3>Physical integration and testing.</h3>

            <p>
              The installation brought together the
              Processing environment, Arduino circuit
              and physical sensing surfaces within
              a shared interactive space.
            </p>

            <p>
              Testing focused on the reliability of
              individual and simultaneous interactions,
              the movement of the marbles and the
              relationship between the physical sensors
              and projected environment.
            </p>

            <h3 className="pc-subheading">
              Tested interactions
            </h3>

            <div className="pc-testing-list">
              <span>Independent sensor detection</span>
              <span>Hover and touch recognition</span>
              <span>Simultaneous sensor interaction</span>
              <span>Serial communication</span>
              <span>Marble collisions and boundary behaviour</span>
              <span>Physical tabletop interaction</span>
            </div>
          </div>
        </div>

        <h3 className="pc-subheading">
          Responding to feedback.
        </h3>

        <p>
          Following the physical demonstration, I continued
          developing the digital experience, exploring
          additional visual feedback, clearer interaction
          cues and refinements to marble behaviour.
          This resulted in a separate, refined digital
          prototype.
        </p>

        <div className="pc-version-grid">
          <div>
            <span className="pc-version-number">V9</span>
            <h3>Working physical prototype</h3>

            <p>
              Arduino-controlled installation with two
              capacitive sensors, hover attraction,
              touch repulsion and simultaneous interaction.
            </p>
          </div>

          <div>
            <span className="pc-version-number">V15</span>
            <h3>Refined digital prototype</h3>

            <p>
              Further visual and interaction development
              using mouse-based controls to explore
              improvements to the experience.
            </p>
          </div>
        </div>

        <p className="pc-caption">
          The V15 refinements were demonstrated digitally
          and were not presented as fully integrated
          improvements to the physical installation.
        </p>
      </section>

      {/* 06 Final Outcome */}
      <section className="equia-sense-section pc-outcome">
        <span className="project-section-label">
          <span className="equia-heading-number">06</span> FINAL OUTCOME
        </span>

        <h2>An environment shaped by interaction.</h2>

        <p>
          The final project demonstrates how physical
          computing and creative coding can work together
          to create an exploratory interactive experience.
          Through capacitive sensing, simulated movement
          and responsive visuals, participants can
          influence a shared environment without
          determining its exact outcome.
        </p>

        <figure className="pc-feature-video">
          <video
            controls
            playsInline
            preload="none"
            poster={`${import.meta.env.BASE_URL}images/physical-computing/pc-cover.png`}
            aria-label="Final Physical Computing project video"
          >
            <source
              src={`${import.meta.env.BASE_URL}videos/physical-computing/pc-final-video.mp4`}
              type="video/mp4"
            />
          </video>

          <figcaption>
            Final submitted project video documenting
            the concept, technical development, physical
            demonstration and subsequent refinements.
          </figcaption>
        </figure>
      </section>

      {/* 07 Reflection */}
      <section className="equia-sense-section pc-reflection">
        <span className="project-section-label">
          <span className="equia-heading-number">07</span> REFLECTION
        </span>

        <h2>Designing through code and experimentation.</h2>

        <p>
          This project strengthened my understanding of
          the relationship between physical input,
          digital behaviour and user experience.
          Developing the hardware and software together
          required an iterative approach to testing,
          troubleshooting and interaction design.
        </p>

        <div className="pc-reflection-grid">
          <div>
            <h3>Technical development</h3>

            <p>
              I developed practical experience with
              capacitive sensing, circuit construction,
              serial communication and creative coding,
              alongside the development of responsive
              visual environments.
            </p>
          </div>

          <div>
            <h3>Future development</h3>

            <p>
              Further development would focus on
              integrating the refined digital interactions
              into the physical installation, improving
              the sensing surfaces and exploring
              the experience with a wider range
              of participants.
            </p>
          </div>
        </div>
      </section>

    </section>
  </>
);
}
