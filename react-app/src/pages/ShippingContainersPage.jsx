import { useState } from 'react';
import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const CONDITION_OPTIONS = [
  { key: 'all', label: 'All (New & Used)' },
  { key: 'new', label: 'New (One-Trip)' },
  { key: 'used', label: 'Inspected Used' },
];

const CONDITION_SUMMARIES = {
  all: 'Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.',
  new: 'Showing New (one-trip) shipping containers. Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.',
  used: 'Showing inspected Used shipping containers. Standard ISO dimensions are nominal; actual measurements can vary slightly by manufacturer and build grade.',
};

const USE_CASES = [
  {
    title: 'Storage',
    text: 'Secure, weather-resistant space for inventory, tools, equipment, and seasonal overflow.',
  },
  {
    title: 'Logistics',
    text: 'Durable freight and supply chain units built to handle demanding transport conditions.',
  },
  {
    title: 'Commercial Use',
    text: 'Versatile structural shells suited for retail pop-ups, site offices, workshops, and modular spaces.',
  },
];

const CONTAINER_UNITS = [
  {
    image: '/assets/images/container-20ft.jpg',
    alt: '20ft General Purpose (GP) shipping container',
    title: '20ft General Purpose (GP)',
    external: '20′0″ × 8′0″ × 8′6″ (6.06 m × 2.44 m × 2.59 m)',
    internal: '~19′4″ × 7′9″ × 7′10″ (5.90 m × 2.35 m × 2.39 m)',
    capacity: '~33.2 m³ (1,172 cu ft) — ideal for tight sites, dense cargo, and secure storage.',
    cta: 'Inquire about 20ft GP',
  },
  {
    image: '/assets/images/container-40ft.jpg',
    alt: '40ft General Purpose (GP) shipping container',
    title: '40ft General Purpose (GP)',
    external: '40′0″ × 8′0″ × 8′6″ (12.19 m × 2.44 m × 2.59 m)',
    internal: '~39′6″ × 7′9″ × 7′10″ (12.03 m × 2.35 m × 2.39 m)',
    capacity: '~67.7 m³ (2,390 cu ft) — suited for bulk storage, pallets, and high-volume logistics.',
    cta: 'Inquire about 40ft GP',
  },
  {
    image: '/assets/images/container-40hc.jpg',
    alt: '40ft High Cube (HC) shipping container',
    title: '40ft High Cube (HC)',
    external: '40′0″ × 8′0″ × 9′6″ (12.19 m × 2.44 m × 2.89 m)',
    internal: '~39′6″ × 7′9″ × 8′10″ (12.03 m × 2.35 m × 2.70 m)',
    capacity:
      '~76.4 m³ (2,700 cu ft) — adds roughly 1 ft (30 cm) of vertical clearance for tall cargo, racking, or commercial conversions.',
    cta: 'Inquire about 40ft HC',
  },
];

export default function ShippingContainersPage() {
  const [condition, setCondition] = useState('all');

  usePageMeta(
    'Shipping Container Sales — RelyPods',
    'New and Used Shipping Containers for Storage, Logistics & Commercial Use: 20ft GP, 40ft GP, and 40ft High Cube (HC).'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Shipping Container Sales"
        lead="New and Used Shipping Containers for Storage, Logistics & Commercial Use"
        sublead="We supply high-grade new (one-trip) and inspected used shipping containers engineered for dependable on-site storage, freight and supply chain logistics, and commercial applications. From compact 20ft GP units to extra-tall 40ft High Cube (HC) containers, every option is built for weatherproof security, structural durability, and rapid deployment."
      >
        <div className="condition-bar" role="group" aria-label="Filter container inventory by grade">
          <span className="condition-label">Grade availability:</span>
          {CONDITION_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              className={`condition-btn${condition === opt.key ? ' is-active' : ''}`}
              data-condition={opt.key}
              onClick={() => setCondition(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </PageBanner>

      {/* Key Use Cases */}
      <section className="why-home-section" aria-labelledby="usecases-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="usecases-heading">Key Use Cases</h2>
          </div>
          <div className="why-four-grid">
            {USE_CASES.map((item) => (
              <article key={item.title} className="why-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Container Sizes & Dimensions */}
      <section className="catalog-section" aria-labelledby="sizes-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="sizes-heading">Container Sizes &amp; Dimensions</h2>
            <p className="section-subtitle" id="condition-summary">
              {CONDITION_SUMMARIES[condition]}
            </p>
          </div>

          <div className="unit-catalog">
            {CONTAINER_UNITS.map((unit) => (
              <article key={unit.title} className="unit-row">
                <div className="unit-media">
                  <img src={unit.image} alt={unit.alt} loading="lazy" />
                </div>
                <div className="unit-body">
                  <div className="unit-badges">
                    <span className={`grade-badge grade-new${condition === 'new' ? ' is-highlighted' : ''}`}>
                      New (One-Trip)
                    </span>
                    <span className={`grade-badge grade-used${condition === 'used' ? ' is-highlighted' : ''}`}>
                      Inspected Used
                    </span>
                  </div>
                  <h3>{unit.title}</h3>
                  <ul className="dim-list">
                    <li>
                      <strong>External (L × W × H):</strong> {unit.external}
                    </li>
                    <li>
                      <strong>Internal (L × W × H):</strong> {unit.internal}
                    </li>
                    <li>
                      <strong>Capacity:</strong> {unit.capacity}
                    </li>
                  </ul>
                  <Link
                    to={`/contact?service=${encodeURIComponent('Shipping Container Sales')}&unit=${encodeURIComponent(
                      condition === 'new'
                        ? `${unit.title} — New (One-Trip)`
                        : condition === 'used'
                          ? `${unit.title} — Inspected Used`
                          : unit.title
                    )}`}
                    className="btn btn-primary unit-quote-btn"
                  >
                    {unit.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
