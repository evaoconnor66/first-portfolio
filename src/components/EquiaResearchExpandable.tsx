import type { ReactNode, ToggleEvent } from "react";

const categories = [
  { id: "secondary", number: "01", title: "Secondary research", description: "Anatomy, biomechanics and equine back health." },
  { id: "primary", number: "02", title: "Primary research", description: "Professional interviews, field observations and rider experiences." },
  { id: "market", number: "03", title: "Market research", description: "Existing products, comparisons and market opportunities." },
  { id: "synthesis", number: "04", title: "Research synthesis", description: "Translating research into design direction." },
] as const;

export type EquiaResearchCategoryId = (typeof categories)[number]["id"];

function SecondaryResearch() {
  return (
    <div className="equia-research-detail">
      <h3>Building the scientific foundation.</h3>
      <p className="equia-research-detail-introduction">My secondary research explored equine anatomy, injury mechanisms, muscle physiology and existing care practices to establish a foundation for the design process.</p>
      <div className="equia-research-topic-grid">
        <div><h4><span className="equia-detail-number">01</span> Equine anatomy &amp; development</h4><p>I focused on the thoracic and lumbar regions of the back, exploring how muscular development, rider weight and saddle contact influence movement and comfort.</p><span className="equia-research-key">Key finding</span><p>Changing anatomy makes regular assessment particularly relevant in young horses.</p></div>
        <div><h4><span className="equia-detail-number">02</span> Common injury mechanisms</h4><p>I investigated how repetitive loading, uneven saddle pressure and muscular fatigue can contribute to back discomfort, particularly during early training.</p><span className="equia-research-key">Key finding</span><p>Discomfort can develop gradually without obvious visible signs.</p></div>
        <div><h4><span className="equia-detail-number">03</span> Muscle physiology &amp; warm-up</h4><p>My research examined the relationship between muscle temperature, circulation, elasticity and physical preparation before exercise.</p><span className="equia-research-key">Key finding</span><p>Muscular preparation is an important consideration in preventative care.</p></div>
        <div><h4><span className="equia-detail-number">04</span> Recovery &amp; preventative care</h4><p>I explored post-exercise recovery, inflammation and existing yard practices to understand how more consistent care routines could be supported through design.</p><span className="equia-research-key">Key finding</span><p>There is a gap between scientific understanding and everyday practice.</p></div>
      </div>
      <div className="equia-research-implication">
        <span className="equia-research-key">What this meant for Equia</span>
        <p>The research established a direction centred on earlier awareness, routine monitoring and practical recovery support, rather than replacing professional assessment.</p>
      </div>
    </div>
  );
}

function PrimaryResearch() {
  return (
    <div className="equia-research-detail">
      <h3>Taking the research into the real world.</h3>
      <p className="equia-research-detail-introduction">I combined professional interviews, field observation and rider questionnaires to investigate how equine back discomfort is recognised and managed within everyday equestrian environments.</p>
      <h4 className="equia-research-subheading">Professional perspectives</h4>
      <div className="equia-research-topic-grid">
        <div><h4>Saddle designer</h4><p>Explored saddle structure, panel contact and pressure distribution, considering how equipment design influences the horse's movement.</p><span className="equia-research-key">Key finding</span><p>Equipment design must consider the horse in motion.</p></div>
        <div><h4>Saddle fitter</h4><p>Investigated static and dynamic saddle assessment, changing body shape and the practical challenges of working within yard environments.</p><span className="equia-research-key">Key finding</span><p>A balanced saddle at rest does not guarantee comfort during movement.</p></div>
        <div><h4>Veterinary lecturer</h4><p>Discussed musculoskeletal development, early indicators of discomfort and the limitations of recognising problems before clinical signs appear.</p><span className="equia-research-key">Key finding</span><p>Riders need accessible guidance to recognise subtle changes.</p></div>
        <div><h4>Riding instructor</h4><p>Explored how discomfort presents during training, including resistance, shortened stride, tension and changes in rhythm.</p><span className="equia-research-key">Key finding</span><p>Physical discomfort can be misinterpreted as a behavioural or training issue.</p></div>
      </div>
      <h4 className="equia-research-subheading">Field observation</h4>
      <p>I observed a professional saddle fitting session, documenting how fit, balance and movement were assessed in practice.</p>
      <span className="equia-research-key">Observed fitting process</span>
      <div className="equia-fitting-process">
        <ol className="equia-fitting-left">
          <li><span>1</span>Initial saddle placement</li>
          <li><span>2</span>Panel contact and balance</li>
          <li><span>3</span>Gullet clearance assessment</li>
        </ol>
        <ol className="equia-fitting-right" start={4}>
          <li><span>4</span>Ridden movement observation</li>
          <li><span>5</span>Shoulder freedom and back movement</li>
          <li><span>6</span>Post-ride assessment and feedback</li>
        </ol>
      </div>
      <span className="equia-research-key">Key finding</span><p>Observing the horse in motion provided insights that static assessment alone could not reveal.</p>
      <h4 className="equia-research-subheading">Rider questionnaires</h4>
      <p>A questionnaire formed part of my research methodology, exploring rider experiences, equipment priorities and approaches to recognising equine discomfort.</p>
      <div className="equia-research-implication"><span className="equia-research-key">What this meant for Equia</span><p>The primary research reinforced the importance of accessible feedback, practical usability and supporting riders within their existing care routines, while recognising the role of professional assessment.</p></div>
    </div>
  );
}

function MarketResearch() {
  return (
    <div className="equia-research-detail">
      <h3>Identifying opportunities for innovation.</h3>
      <p className="equia-research-detail-introduction">I investigated existing equine monitoring and recovery products to understand their intended benefits, approaches to treatment and limitations within everyday equestrian care.</p>
      <h4 className="equia-research-subheading">Competitor analysis</h4>
      <div className="equia-market-table-wrap">
        <table className="equia-market-table">
          <thead><tr><th>Product</th><th>Approach</th><th>Identified limitation</th></tr></thead>
          <tbody>
            <tr><td>Back on Track Therapeutic Rug</td><td>Heat-reflective textiles</td><td>Passive support without monitoring feedback.</td></tr>
            <tr><td>Equilibrium Massage Pad</td><td>Mechanical massage</td><td>Relies on rider judgement and placement.</td></tr>
            <tr><td>Ice-Vibe Boots</td><td>Cooling and vibration</td><td>Primarily designed for lower limb recovery.</td></tr>
            <tr><td>Premier Equine Magnetic Therapy Rug</td><td>Magnetic therapy</td><td>Limited accessible feedback on measurable outcomes.</td></tr>
          </tbody>
        </table>
      </div>
      <p className="equia-market-caption">Market review conducted during 2025–2026.</p>
      <h4 className="equia-research-subheading">Identifying the gaps</h4>
      <div className="equia-gap-grid">
        <div><h4><span className="equia-detail-number">01</span> Limited monitoring</h4><p>The products reviewed focused primarily on recovery rather than identifying changes in back condition.</p></div>
        <div><h4><span className="equia-detail-number">02</span> Limited feedback</h4><p>Therapeutic applications often relied on rider judgement rather than measurable information.</p></div>
        <div><h4><span className="equia-detail-number">03</span> Integration into routine</h4><p>Opportunities existed to better integrate monitoring and recovery into pre- and post-ride routines.</p></div>
        <div><h4><span className="equia-detail-number">04</span> Science versus practice</h4><p>Scientific understanding was not always translated into accessible, practical tools for riders.</p></div>
      </div>
      <div className="equia-research-implication"><span className="equia-research-key">Design opportunity</span><h3>Connecting monitoring with recovery.</h3><p>The market review identified an opportunity to explore a more connected approach to equine back care, combining accessible monitoring, practical recovery support and clearer guidance within a single experience.</p></div>
    </div>
  );
}

function ResearchSynthesis() {
  return (
    <div className="equia-research-detail">
      <h3>Turning insights into design direction.</h3>
      <p className="equia-research-detail-introduction">I used thematic analysis to identify recurring patterns across my research, translating these into design opportunities and requirements before exploring potential solutions.</p>
      <h4 className="equia-research-subheading">From research to design</h4>
      <div className="equia-timeline">
        {[
          ["01", "Collect", "Investigate the problem."],
          ["02", "Connect", "Identify recurring themes."],
          ["03", "Define", "Translate insights into needs."],
          ["04", "Develop", "Establish design criteria."],
        ].map(([number, title, description]) => (
          <div className="equia-timeline-stage" key={number}>
            <span className="equia-timeline-number">{number}</span>
            <span className="equia-timeline-marker" />
            <h4>{title}</h4>
            <p>{description}</p>
          </div>
        ))}
      </div>
      <p>Findings were grouped through thematic analysis and translated into an Opportunities, Problems and Needs (OPN) framework, establishing criteria to guide concept development.</p>
      <h4 className="equia-research-subheading">Establishing design criteria</h4>
      <p>The initial design criteria reflected the wider problem space explored during research, before the final product directions were selected.</p>
      <div className="equia-criteria-grid">
        <div>
          <span className="equia-research-key">Must have</span>
          <ul className="equia-criteria-must">{["Support comfort during movement.","Allow natural shoulder and back movement.","Consider even pressure distribution.","Withstand everyday yard conditions.","Be quick and simple to use.","Integrate with existing equipment.","Remain accessible and affordable."].map(item => <li key={item}>{item}</li>)}</ul>
        </div>
        <div>
          <span className="equia-research-key">Nice to have</span>
          <ul className="equia-criteria-nice">{["Provide intuitive feedback.","Adapt to changing equine anatomy.","Support airflow and heat management.","Communicate information clearly.","Allow modular or replaceable components.","Complement traditional equestrian equipment."].map(item => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
      <h4 className="equia-research-subheading">How research shaped Equia</h4>
      <span className="equia-research-key">From insight to innovation</span>
      <div className="equia-insight-rows">
        {[
          ["01", "Equia Sense", "Early signs of discomfort can be subtle and difficult to interpret.", "Explore a handheld monitoring tool that supports more regular assessment."],
          ["02", "Equia Restore", "Existing recovery practices can be inconsistent and dependent on rider judgement.", "Explore a practical recovery product that integrates into everyday care."],
          ["03", "Equia App", "Riders need accessible information to recognise and understand changes over time.", "Explore a connected digital experience that presents information clearly and supports informed decisions."],
        ].map(([number, product, insight, response]) => (
          <div className="equia-insight-row" key={number}>
            <span className="equia-insight-number">{number}</span>
            <h4>{product}</h4>
            <div><span className="equia-research-key">Research insight</span><p>{insight}</p></div>
            <div><span className="equia-research-key">Design response</span><p>{response}</p></div>
          </div>
        ))}
      </div>
      <div className="equia-ideation">
        <span className="equia-research-key">Moving into ideation</span>
        <h3>Designing around needs, not assumptions.</h3>
        <p>Rather than beginning with a predetermined product, these criteria allowed me to explore multiple approaches to equine comfort, monitoring and recovery before selecting a final design direction.</p>
      </div>
    </div>
  );
}

const detailComponents: Record<EquiaResearchCategoryId, () => ReactNode> = {
  secondary: SecondaryResearch,
  primary: PrimaryResearch,
  market: MarketResearch,
  synthesis: ResearchSynthesis,
};

export function EquiaResearchDetail({ category }: { category: EquiaResearchCategoryId }) {
  const Detail = detailComponents[category];
  return <Detail />;
}

type EquiaResearchExpandableProps = {
  mainOpen: boolean;
  activeCategory: EquiaResearchCategoryId | null;
  onMainToggle: (open: boolean) => void;
  onCategoryChange: (category: EquiaResearchCategoryId | null) => void;
};

export default function EquiaResearchExpandable({
  mainOpen,
  activeCategory,
  onMainToggle,
  onCategoryChange,
}: EquiaResearchExpandableProps) {
  return (
    <details
      className="portfolio-expandable equia-research-expandable"
      open={mainOpen}
      onToggle={(event: ToggleEvent<HTMLDetailsElement>) => onMainToggle(event.currentTarget.open)}
    >
      <summary aria-expanded={mainOpen}>
        <span className="portfolio-expandable-copy">
          <strong>{mainOpen ? "Read less" : "Explore my research process"}</strong>
          <small>Explore the methods and findings behind the research.</small>
        </span>
        <span className="expandable-disclosure-icon" aria-hidden="true">{mainOpen ? "−" : "+"}</span>
      </summary>
      <div className="equia-research-expandable-content">
        <div className="equia-research-method-grid">
          {categories.map(category => (
            <button
              type="button"
              key={category.id}
              aria-expanded={activeCategory === category.id}
              onClick={() => onCategoryChange(activeCategory === category.id ? null : category.id)}
            >
              <span>
                <strong><span className="equia-detail-number">{category.number}</span> {category.title}</strong>
                <small>{category.description}</small>
              </span>
              <span aria-hidden="true">{activeCategory === category.id ? "−" : "+"}</span>
            </button>
          ))}
        </div>
      </div>
    </details>
  );
}
