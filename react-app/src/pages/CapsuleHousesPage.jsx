import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const CAPSULE_APPLICATIONS = [
  {
    label: 'Eco-Resorts & Glamping:',
    text: 'Standout staycation units with panoramic views and minimal site disruption.',
  },
  {
    label: 'Compact Homes & Guest Suites:',
    text: 'Insulated, move-in-ready living spaces for plots, farms, or backyard expansion.',
  },
  {
    label: 'Private Studios & Remote Offices:',
    text: 'Quiet, self-contained workspaces built for quick placement.',
  },
];

const CAPSULE_GALLERY = [
  {
    image: '/assets/images/capsule-pod-balcony.avif',
    alt: 'Panoramic Capsule House with curved glass balcony',
    caption: 'Eco-Resorts & Glamping',
  },
  {
    image: '/assets/images/capsule-pod-resort.jpg',
    alt: 'Prefabricated Capsule House installed on compact gravel pad',
    caption: 'Compact Homes & Guest Suites',
  },
  {
    image: '/assets/images/capsule-apple-cabin.webp',
    alt: 'Insulated Capsule Pod studio in outdoor setting',
    caption: 'Private Studios & Remote Offices',
  },
];

export default function CapsuleHousesPage() {
  usePageMeta(
    'Capsule Houses — RelyPods',
    'Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency: Eco-Resorts & Glamping, Compact Homes & Guest Suites, Private Studios & Remote Offices.'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Capsule Houses"
        lead="Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency."
      />

      <section className="catalog-section" aria-label="Capsule Houses applications">
        <div className="container">
          <div className="unit-catalog">
            <article className="unit-row">
              <div className="unit-media">
                <img
                  src="/assets/images/capsule-pod-balcony.avif"
                  alt="Prefabricated RelyPods Capsule House"
                  loading="lazy"
                />
              </div>
              <div className="unit-body">
                <h2>Capsule Houses</h2>
                <ul className="dim-list">
                  {CAPSULE_APPLICATIONS.map((item) => (
                    <li key={item.label}>
                      <strong>{item.label}</strong> {item.text}
                    </li>
                  ))}
                </ul>
                <div className="spec-card">
                  <h4>Why Capsule Houses</h4>
                  <p>
                    Factory-built precision, weather-tight insulation, modern interiors, and rapid on-site setup with minimal ground disturbance.
                  </p>
                </div>
                <Link
                  to={`/contact?service=${encodeURIComponent('Capsule Houses')}&unit=${encodeURIComponent('Capsule Houses')}`}
                  className="btn btn-primary unit-quote-btn"
                >
                  Inquire about Capsule Houses
                </Link>
              </div>
            </article>
          </div>

          <div className="media-trio-grid" aria-label="Capsule House designs">
            {CAPSULE_GALLERY.map((item) => (
              <figure key={item.image} className="media-trio-card">
                <img src={item.image} alt={item.alt} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
