
export default function Eve() {

return (
  <div className="eve-case-study">

    <div className="eve-metadata">
      {[
        ["My Role", "3D Designer & Creative Director"],
        ["Project Type", "Individual Master's Project"],
        ["Year", "2026"],
        ["Duration", "Semester 1"],
        ["Tools", "Autodesk Maya, Affinity & DaVinci Resolve"],
        ["Deliverables", "3D Product Model & Animated Advertisement"],
      ].map(([label, value]) => (
        <div className="eve-meta-item" key={label}>
          <span>{label}</span>
          <p>{value}</p>
        </div>
      ))}
    </div>

    {/* 01 Creative Direction */}

    <section className="eve-section">
      <div className="eve-section-label">
        01 CREATIVE DIRECTION
      </div>

      <h2>Colour after dark.</h2>

      <p className="eve-intro">
        EVE is a conceptual luxury cosmetics brand developed
        through a 3D product advertisement. The project explores
        how lighting, materials, movement and composition can
        communicate a product's identity without relying on
        traditional product photography.
      </p>

      <p>
        The creative direction centres on a dark, sophisticated
        visual identity, combining deep burgundy tones with
        metallic gold detailing and carefully controlled lighting.
        The intention was to create a gradual product reveal
        that builds anticipation throughout the advertisement.
      </p>

      <div className="eve-palette">
        {[
          { name: "Deep Burgundy", colour: "#42151E" },
          { name: "Crimson", colour: "#792535" },
          { name: "Metallic Gold", colour: "#C9A35C" },
          { name: "Midnight Black", colour: "#090708" },
        ].map((item) => (
          <div className="eve-palette-item" key={item.name}>
            <div
              className="eve-colour-swatch"
              style={{ backgroundColor: item.colour }}
            />
            <span>{item.name}</span>
          </div>
        ))}
      </div>

      <figure className="eve-full-image">
        <img
          src={`${import.meta.env.BASE_URL}images/eve/eve-reference-artwork.png`}
          alt="Original six-shot EVE advertisement storyboard"
          loading="lazy"
        />
        <figcaption>
          Original storyboard exploring product composition,
          camera movement, lighting and the reveal sequence.
        </figcaption>
      </figure>
    </section>

    {/* 02 Digital Modelling */}

    <section className="eve-section">
      <div className="eve-section-label">
        02 DIGITAL MODELLING
      </div>

      <h2>Building the product.</h2>

      <p className="eve-intro">
        The lipstick was developed as a digital product model
        in Autodesk Maya. Its geometry was designed around
        separate components, allowing the product to be
        opened, revealed and repositioned throughout the
        animation.
      </p>

      <div className="eve-three-column">
        <div className="eve-text-item">
          <h3>Product Geometry</h3>
          <p>
            Developing the cylindrical casing, rounded edges
            and proportions of the lipstick.
          </p>
        </div>

        <div className="eve-text-item">
          <h3>Component Development</h3>
          <p>
            Modelling the cap, outer casing, internal gold
            mechanism and lipstick as separate elements.
          </p>
        </div>

        <div className="eve-text-item">
          <h3>Brand Integration</h3>
          <p>
            Incorporating the EVE identity and Colour After
            Dark typography into the product's appearance.
          </p>
        </div>
      </div>

      <div className="eve-image-grid">
        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0120.png`}
            alt="Closed EVE lipstick model"
            loading="lazy"
          />
          <figcaption>
            Closed product form and proportions.
          </figcaption>
        </figure>

        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0360.png`}
            alt="Separated lipstick cap and body"
            loading="lazy"
          />
          <figcaption>
            Separate components supporting the opening animation.
          </figcaption>
        </figure>
      </div>
    </section>

    {/* 03 Materials and Lighting */}

    <section className="eve-section">
      <div className="eve-section-label">
        03 MATERIALS & LIGHTING
      </div>

      <h2>Creating a sense of luxury.</h2>

      <p className="eve-intro">
        Material development and lighting played a central
        role in establishing the visual character of EVE.
        The contrast between the burgundy casing, reflective
        gold components and rich lipstick colour was used
        to create depth and emphasise product details.
      </p>

      <div className="eve-image-grid">
        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0280.png`}
            alt="Gold metallic component and burgundy casing"
            loading="lazy"
          />
          <figcaption>
            Metallic reflections and contrast between
            product finishes.
          </figcaption>
        </figure>

        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0520.png`}
            alt="Close-up of lipstick material and gold mechanism"
            loading="lazy"
          />
          <figcaption>
            Close-up visualisation of the lipstick
            and internal gold casing.
          </figcaption>
        </figure>
      </div>

      <div className="eve-three-column">
        <div className="eve-text-item">
          <h3>Material Contrast</h3>
          <p>
            Combining understated burgundy surfaces with
            reflective metallic detailing.
          </p>
        </div>

        <div className="eve-text-item">
          <h3>Controlled Lighting</h3>
          <p>
            Using highlights and shadows to reveal the
            product gradually against a dark environment.
          </p>
        </div>

        <div className="eve-text-item">
          <h3>Visual Consistency</h3>
          <p>
            Maintaining a cohesive colour palette and
            atmosphere throughout the advertisement.
          </p>
        </div>
      </div>
    </section>

    {/* 04 Animation */}

    <section className="eve-section">
      <div className="eve-section-label">
        04 ANIMATION
      </div>

      <h2>Revealing the product through movement.</h2>

      <p className="eve-intro">
        The animation translates the original storyboard
        into a sequence of product movements and camera
        compositions. The lipstick gradually emerges from
        darkness before opening, revealing its colour and
        transitioning into the final product composition.
      </p>

      <div className="eve-shot-grid">
        {[
          {
            number: "01",
            title: "Introduction",
            file: "eve-render-0120.png",
          },
          {
            number: "02",
            title: "Product Detail",
            file: "eve-render-0200.png",
          },
          {
            number: "03",
            title: "Opening",
            file: "eve-render-0360.png",
          },
          {
            number: "04",
            title: "Colour Reveal",
            file: "eve-render-0440.png",
          },
          {
            number: "05",
            title: "Product Rotation",
            file: "eve-render-0680.png",
          },
          {
            number: "06",
            title: "Hero Composition",
            file: "eve-render-0840.png",
          },
        ].map((shot) => (
          <figure key={shot.number}>
            <img
              src={`${import.meta.env.BASE_URL}images/eve/${shot.file}`}
              alt={shot.title}
              loading="lazy"
            />

            <figcaption>
              <span className="eve-shot-number">
                {shot.number}
              </span>
              {shot.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <details className="eve-expandable">
        <summary>Explore the animation development</summary>

        <div className="eve-expandable-content">
          <p>
            Playblast testing allowed me to review the
            movement, timing, framing and transitions before
            committing to the final rendering process.
          </p>

          <figure className="eve-video">
            <video
              controls
              playsInline
              preload="none"
              poster={`${import.meta.env.BASE_URL}images/eve/eve-render-0360.png`}
            >
              <source
                src={`${import.meta.env.BASE_URL}videos/eve/eve-animation-playblast.mp4`}
                type="video/mp4"
              />
            </video>

            <figcaption>
              Animation development and playblast testing.
            </figcaption>
          </figure>
        </div>
      </details>
    </section>

    {/* 05 Final Advertisement */}

    <section className="eve-section">
      <div className="eve-section-label">
        05 FINAL ADVERTISEMENT
      </div>

      <h2>EVE. Colour After Dark.</h2>

      <p className="eve-intro">
        The final advertisement brings together product
        modelling, material development, lighting, animation
        and post-production. The rendered sequence was edited
        in DaVinci Resolve, combining visual pacing, branding
        and sound to create a cohesive promotional film.
      </p>

      <figure className="eve-video eve-feature-video">
        <video
          controls
          playsInline
          preload="none"
          poster={`${import.meta.env.BASE_URL}images/eve/eve-render-0840.png`}
        >
          <source
            src={`${import.meta.env.BASE_URL}videos/eve/eve-final-advertisement.mp4`}
            type="video/mp4"
          />
        </video>

        <figcaption>
          Final EVE Colour After Dark animated advertisement.
          Best experienced with sound.
        </figcaption>
      </figure>
    </section>

    {/* 06 Final Visualisation */}

    <section className="eve-section">
      <div className="eve-section-label">
        06 FINAL VISUALISATION
      </div>

      <h2>The finished product.</h2>

      <p className="eve-intro">
        Selected frames from the final animation showcase
        the product's form, material finishes, branding
        and visual identity.
      </p>

      <figure className="eve-full-image">
        <img
          src={`${import.meta.env.BASE_URL}images/eve/eve-render-0940.png`}
          alt="Final EVE lipstick and cap composition"
          loading="lazy"
        />
        <figcaption>
          Final product composition.
        </figcaption>
      </figure>

      <div className="eve-image-grid">
        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0200.png`}
            alt="EVE gold branding detail"
            loading="lazy"
          />
          <figcaption>
            EVE brand detailing.
          </figcaption>
        </figure>

        <figure>
          <img
            src={`${import.meta.env.BASE_URL}images/eve/eve-render-0600.png`}
            alt="Final lipstick material and lighting"
            loading="lazy"
          />
          <figcaption>
            Product finish and material visualisation.
          </figcaption>
        </figure>
      </div>
    </section>

    {/* 07 Reflection */}

    <section className="eve-section eve-reflection">
      <div className="eve-section-label">
        07 REFLECTION
      </div>

      <h2>From product design to digital storytelling.</h2>

      <p className="eve-intro">
        This project allowed me to extend my existing product
        design experience into digital modelling, animation
        and cinematic product visualisation. It strengthened
        my understanding of how materials, lighting and
        movement influence the perception of a product.
      </p>

      <div className="eve-two-column">
        <div className="eve-text-item">
          <h3>Technical Development</h3>
          <p>
            Developing confidence in Autodesk Maya through
            modelling, material creation, lighting, camera
            animation and rendering.
          </p>
        </div>

        <div className="eve-text-item">
          <h3>Future Development</h3>
          <p>
            Continuing to refine rendering workflows,
            material realism and animation techniques
            for future product visualisation projects.
          </p>
        </div>
      </div>
    </section>

  </div>
);
}
