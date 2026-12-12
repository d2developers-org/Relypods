import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const USE_CASES = [
  {
    title: 'Cold Storage',
    text: 'Reliable, insulated temperature control for perishables, dairy, produce, pharmaceuticals, chemicals, and seasonal inventory.',
  },
  {
    title: 'Logistics',
    text: 'Dependable reefer units built for regional and long-haul cold-chain transport and staging.',
  },
  {
    title: 'Commercial Use',
    text: 'Ready-to-deploy insulated enclosures for catering hubs, floral/beverage storage, processing sites, and temporary cold facilities.',
  },
];

const REEFER_UNITS = [
  {
    image: '/assets/images/container-reefer.jpg',
    alt: 'Reefer container fleet and refrigerated units',
    title: '20ft Reefer Container',
    external: '20′0″ × 8′0″ × 8′6″ (6.06 m × 2.44 m × 2.59 m)',
    internal: '~17′10″ × 7′6″ × 7′5″ (5.44 m × 2.29 m × 2.27 m)',
    capacity: '~28.3 m³ (1,000 cu ft) — compact footprint suited for tight sites, specialty cold storage, and high-value perishable batches.',
    cta: 'Inquire about 20ft Reefer',
  },
  {
    image: '/assets/images/reefer-stacked.jpg',
    alt: '40ft Refrigerated Reefer container',
    title: '40ft Reefer Container',
    external: '40′0″ × 8′0″ × 8′6″ (12.19 m × 2.44 m × 2.59 m)',
    internal: '~37′11″ × 7′6″ × 7′5″ (11.56 m × 2.29 m × 2.27 m)',
    capacity: '~59.3 m³ (2,094 cu ft) — high-volume standard-height cold storage for palletized goods and distribution hubs.',
    cta: 'Inquire about 40ft Reefer',
  },
  {
    image: '/assets/images/reefer-one.jpg',
    alt: '40ft High Cube Reefer container',
    title: '40ft High Cube (HC) Reefer Container',
    external: '40′0″ × 8′0″ × 9′6″ (12.19 m × 2.44 m × 2.89 m)',
    internal: '~37′11″ × 7′6″ × 8′5″ (11.56 m × 2.29 m × 2.57 m)',
    capacity:
      '~67.5 m³ (2,384 cu ft) — the industry cold-chain standard with extra vertical clearance while preserving required overhead air-circulation space above stacked cargo.',
    cta: 'Inquire about 40ft HC Reefer',
  },
];

const BUYER_NOTES = [
  {
    title: 'Power & Temperature Range',
    text: "Confirm your site's three-phase electrical supply (or generator/genset plan) and target temperature range (chilled vs. frozen) before ordering.",
  },
  {
    title: 'Airflow & Load Line',
    text: 'Keep cargo below the internal red/painted load line so cold air circulates properly across the T-bar floor and ceiling without starving the compressor.',
  },
];

export default function ReeferContainersPage() {
  usePageMeta(
    'Reefer Containers — RelyPods',
    'New and Used Reefer Containers for Cold Storage, Logistics & Commercial Use: 20ft Reefer, 40ft Reefer, and 40ft High Cube (HC) Reefer.'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Reefer Containers"
        lead="New and Used Reefer Containers for Cold Storage, Logistics & Commercial Use"
        sublead="We supply high-grade new (one-trip) and inspected used refrigerated (reefer) containers engineered for temperature-controlled storage, perishable freight logistics, and commercial cold-chain applications. Insulated walls and integrated cooling units maintain precise temperatures from deep-freeze to chilled ranges—making them ideal for mobile cold rooms, food and pharma distribution, and event or commercial operations."
      />

      <section className="why-home-section" aria-labelledby="reefer-usecases-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="reefer-usecases-heading">Key Use Cases</h2>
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

      <section className="catalog-section" aria-labelledby="reefer-sizes-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="reefer-sizes-heading">Reefer Container Sizes &amp; Dimensions</h2>
            <p className="section-subtitle">
              Reefer units have thicker insulated walls, T-bar flooring for airflow, and a refrigeration unit at one end—so internal dimensions are smaller than standard dry (GP) containers of the same nominal length. Measurements are nominal and can vary slightly by manufacturer and refrigeration model.
            </p>
          </div>

          <div className="unit-catalog">
            {REEFER_UNITS.map((unit) => (
              <article key={unit.title} className="unit-row">
                <div className="unit-media">
                  <img src={unit.image} alt={unit.alt} loading="lazy" />
                </div>
                <div className="unit-body">
                  <div className="unit-badges">
                    <span className="grade-badge grade-new">New (One-Trip)</span>
                    <span className="grade-badge grade-used">Inspected Used</span>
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
                    to={`/contact?service=${encodeURIComponent('Reefer Containers')}&unit=${encodeURIComponent(unit.title)}`}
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

      {/* Important Buyer Notes for Reefer Units */}
      <section className="why-home-section" aria-labelledby="reefer-notes-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="reefer-notes-heading">Important Buyer Notes for Reefer Units</h2>
          </div>
          <div className="why-four-grid">
            {BUYER_NOTES.map((note) => (
              <article key={note.title} className="why-card">
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
