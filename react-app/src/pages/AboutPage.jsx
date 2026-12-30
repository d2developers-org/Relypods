import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const WHAT_WE_DO = [
  'New & Used Shipping Containers',
  'Customized Container Conversions',
  'Portable Offices & Site Cabins',
  'Modular Structures & Capsule Homes',
  'Container Cafés, Kiosks & Showrooms',
  'Commercial & Industrial Structures',
  'Custom Steel Fabrication',
  'Prefabricated Buildings & Solutions',
];

const WHY_CARDS = [
  {
    title: 'Experience That Builds Confidence',
    text: 'Building on our experience in container sales, branding and customer requirements.',
  },
  {
    title: 'Solutions Beyond Containers',
    text: 'Expanding from standard shipping containers to customized modular spaces and industrial structures.',
  },
  {
    title: 'Designed Around Your Needs',
    text: 'Practical, flexible and cost-effective solutions tailored to individual project requirements.',
  },
  {
    title: 'Quality That Lasts',
    text: 'A commitment to structural strength, dependable materials and professional execution.',
  },
];

export default function AboutPage() {
  usePageMeta(
    'About — RelyPods',
    'RelyPods is a dedicated modular construction and industrial fabrication brand from RelyPearl, building on our experience in container sales and branding through RelyStudio.'
  );

  return (
    <>
      <PageBanner
        backTo="/"
        backLabel="Back to Home"
        title="ABOUT RELYPODS"
        lead="RELYPODS — Modular Spaces. Industrial Solutions. Endless Possibilities."
      />

      {/* Story Section */}
      <section className="catalog-section" aria-labelledby="story-heading">
        <div className="container about-story-grid">
          <div className="about-story-copy">
            <h2 id="story-heading">A New Brand. A Bigger Vision. Built on Experience.</h2>
            <p>
              <strong>RelyPods</strong> is a dedicated modular construction and industrial fabrication brand from <strong>RelyPearl</strong>, established to expand our capabilities and bring a wider range of container-based and customized structural solutions under one focused identity.
            </p>
            <p>
              Our journey began with container sales, branding and promotional initiatives through <strong>RelyStudio</strong>. Building on that experience, market understanding and customer relationships, <strong>RelyPearl</strong> now introduces <strong>RelyPods</strong> as the next step in our business expansion.
            </p>
            <p>
              Today, <strong>RelyPods</strong> goes beyond conventional shipping containers. We specialize in shipping containers, customized container conversions, portable offices, modular buildings, capsule homes, commercial spaces and custom steel fabrication.
            </p>
            <p>
              From a single container to a fully customized modular structure, we combine practical engineering, functional design and quality craftsmanship to deliver solutions that meet evolving business and industrial needs.
            </p>
            <p className="story-closing">
              <strong>Backed by RelyPearl. Built on Experience. Moving Forward with RelyPods.</strong>
            </p>
          </div>

          <figure className="story-photo">
            <img
              src="/assets/images/about-relypods.jpg"
              alt="RelyPods shipping container yard and modular fabrication facility"
            />
            <figcaption>
              <strong>Think Modular. Build Smarter.</strong> A <strong>RelyPearl</strong> Brand.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="whatwedo-section" aria-labelledby="whatwedo-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="whatwedo-heading">WHAT WE DO</h2>
          </div>

          <ul className="whatwedo-grid">
            {WHAT_WE_DO.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* WHY RELYPODS? */}
      <section className="why-home-section" aria-labelledby="why-about-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="why-about-heading">WHY RELYPODS?</h2>
          </div>

          <div className="why-four-grid">
            {WHY_CARDS.map((card) => (
              <article key={card.title} className="why-card">
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OUR VISION & OUR MISSION */}
      <section className="about-section" aria-labelledby="vm-heading">
        <div className="container about-grid">
          <div className="about-statement">
            <h2 id="vm-heading">RELYPODS</h2>
            <p>
              <strong>Think Modular. Build Smarter.</strong>
            </p>
          </div>

          <div className="about-pillars">
            <article className="pillar-block pillar-vision">
              <h3>OUR VISION</h3>
              <p>
                To establish <strong>RelyPods</strong> as a trusted name in modular construction and industrial fabrication through innovation, quality and customer-focused solutions.
              </p>
            </article>

            <article className="pillar-block pillar-mission">
              <h3>OUR MISSION</h3>
              <p>
                To transform ideas into reliable, functional and cost-effective modular spaces through thoughtful design, engineering and customization.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
