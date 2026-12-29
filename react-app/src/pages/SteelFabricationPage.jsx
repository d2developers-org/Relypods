
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const STEEL_APPLICATIONS = [
  {
    image: '/assets/images/aframe-house.jpg',
    alt: 'A-Frame Houses and Architectural Homes',
    title: 'A-Frame Houses & Architectural Homes',
    description:
      'Precision steel framing for modern A-frame cabins, villas, resort stays, and contemporary residential structures designed for high visual appeal and structural stability.',
    cta: 'Inquire about A-Frame Houses',
  },
  {
    image: '/assets/images/warehouse-shed.jpg',
    alt: 'Warehouses and Industrial Sheds',
    title: 'Warehouses & Industrial Sheds',
    description:
      'Durable steel sheds, logistics storage bays, factory extensions, and clear-span industrial structures built for high clearance, operational efficiency, and long service life.',
    cta: 'Inquire about Warehouses & Sheds',
  },
  {
    image: '/assets/images/acoustic-cabin.jpg',
    alt: 'Commercial and Mixed-Use Steel Builds',
    title: 'Commercial & Mixed-Use Builds',
    description:
      'Custom steel frameworks, canopies, mezzanines, and architectural metal elements tailored for retail spaces, studios, and commercial facilities.',
    cta: 'Inquire about Commercial Steel',
  },
];

const STEEL_CAPABILITIES = [
  {
    image: '/assets/images/steel-pergola.webp',
    alt: 'Custom-engineered outdoor Steel Pergola',
    title: 'Steel Pergolas',
    text: 'Custom-engineered outdoor pergolas, patio shades, and architectural louver structures for homes, resorts, cafes, and commercial courtyards.',
  },
  {
    image: '/assets/images/steel-framework.jpg',
    alt: 'Load-bearing steel Structural Frameworks',
    title: 'Structural Frameworks',
    text: 'Load-bearing steel columns, beams, trusses, and framing systems fabricated for accuracy, alignment, and fast on-site erection.',
  },
  {
    image: '/assets/images/steel-roofing.jpg',
    alt: 'Weather-ready steel Roofing Structures',
    title: 'Roofing Structures',
    text: 'Weather-ready steel roof trusses, shed roofing systems, canopies, and structural supports engineered to handle wind, rain, and span requirements.',
  },
  {
    image: '/assets/images/steel-custom-metal.webp',
    alt: 'Custom Metal Fabrication steel staircase and assembly',
    title: 'Custom Metal Fabrication',
    text: 'Bespoke steel brackets, staircases, railings, mezzanines, and project-specific metal assemblies built to architectural or engineering drawings.',
  },
];

const STEEL_WHY = [
  {
    title: 'Precision & Structural Integrity',
    text: 'Accurate cutting, welding, alignment, and protective coatings that support long-term durability.',
  },
  {
    title: 'Residential to Industrial Versatility',
    text: 'Seamless capability across architectural home builds, commercial spaces, and heavy industrial sheds.',
  },
  {
    title: 'End-to-End Project Support',
    text: 'Practical guidance from design/drawing review and workshop fabrication to site delivery and installation readiness.',
  },
];

export default function SteelFabricationPage() {
  usePageMeta(
    'Steel Fabrication — RelyPods',
    'Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds, Steel Pergolas, Structural Frameworks, Roofing Structures, and Custom Metal Fabrication.'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Steel Fabrication"
        lead="Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds"
        sublead="We deliver precision structural and architectural steel fabrication for residential, commercial, and industrial projects. From distinctive steel A-frame houses and heavy-duty industrial sheds to custom steel pergolas and long-span roofing structures, our fabrication solutions combine load-bearing strength, clean geometry, and dependable site execution."
      />

      {/* Core Project Applications */}
      <section
        className="catalog-section"
        aria-labelledby="steel-apps-heading"
      >
        <div className="container">
          <div className="section-intro">
            <h2 id="steel-apps-heading">Core Project Applications</h2>
          </div>

          <div className="unit-catalog">
            {STEEL_APPLICATIONS.map((app) => (
              <article key={app.title} className="unit-row">
                <div className="unit-media">
                  <img src={app.image} alt={app.alt} loading="lazy" />
                </div>

                <div className="unit-body">
                  <h3>{app.title}</h3>
                  <p>{app.description}</p>

                  <Link
                    to={`/contact?service=${encodeURIComponent(
                      'Steel Fabrication'
                    )}&unit=${encodeURIComponent(app.title)}`}
                    className="btn btn-primary unit-quote-btn"
                  >
                    {app.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Steel Fabrication Capabilities */}
      <section
        className="why-home-section"
        aria-labelledby="steel-caps-heading"
      >
        <div className="container">
          <div className="section-intro">
            <h2 id="steel-caps-heading">
              Steel Fabrication Capabilities
            </h2>
          </div>

          <div className="capability-photo-grid">
            {STEEL_CAPABILITIES.map((cap) => (
              <article
                key={cap.title}
                className="why-card capability-card"
              >
                <div className="capability-media">
                  <img src={cap.image} alt={cap.alt} loading="lazy" />
                </div>

                <div className="capability-body">
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>


      {/* Why Choose Our Custom Steel Fabrication */}
      <section className="catalog-section" aria-labelledby="steel-why-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="steel-why-heading">
              Why Choose Our Custom Steel Fabrication
            </h2>
          </div>

          <div className="why-four-grid">
            {STEEL_WHY.map((item) => {
              return (
                <article key={item.title} className="why-card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}