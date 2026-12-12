import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const SPECIALIZED_UNITS = [
  {
    image: '/assets/images/container-opentop.jpg',
    alt: 'Open Top shipping container with removable tarpaulin roof',
    title: 'Open Top',
    description: 'Removable tarpaulin or hard roof for fast overhead crane loading of tall cargo.',
    cta: 'Inquire about Open Top',
  },
  {
    image: '/assets/images/container-specialised.jpg',
    alt: 'Flat Rack shipping containers for machinery and oversized loads',
    title: 'Flat Rack',
    description: 'Heavy-duty frame with collapsible or fixed ends for machinery, vehicles, and oversized loads.',
    cta: 'Inquire about Flat Rack',
  },
  {
    image: '/assets/images/container-tank.jpg',
    alt: 'ISO Tank container for bulk liquid freight',
    title: 'Tank',
    description: 'ISO-frame bulk liquid vessels for safe transport of liquids, chemicals, and food-grade fluids.',
    cta: 'Inquire about Tank Units',
  },
];

export default function SpecializedContainersPage() {
  usePageMeta(
    'Specialized Containers — RelyPods',
    'Specialized Containers built for oversized, top-loaded, and bulk liquid freight: Open Top, Flat Rack, Tank, and custom-sourced containers.'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Specialized Containers"
        lead="Built for oversized, top-loaded, and bulk liquid freight."
      />

      <section className="catalog-section" aria-label="Specialized container types">
        <div className="container">
          <div className="unit-catalog">
            {SPECIALIZED_UNITS.map((unit) => (
              <article key={unit.title} className="unit-row">
                <div className="unit-media">
                  <img src={unit.image} alt={unit.alt} loading="lazy" />
                </div>
                <div className="unit-body">
                  <div className="unit-badges">
                    <span className="cat-badge">Specialised Units</span>
                  </div>
                  <h2>{unit.title}</h2>
                  <p>{unit.description}</p>
                  <Link
                    to={`/contact?service=${encodeURIComponent('Specialized Containers')}&unit=${encodeURIComponent(unit.title)}`}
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
