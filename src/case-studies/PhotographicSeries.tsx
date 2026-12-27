import { useState } from "react";
export default function PhotographicSeries() {
const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
return (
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
);
}
