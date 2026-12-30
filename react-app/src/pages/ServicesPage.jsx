import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';
import ArrowIcon from '../components/ArrowIcon';

const SERVICE_DIVISIONS = [
  {
    image: '/assets/images/container-40ft-gp.avif',
    alt: 'New and Used Shipping Containers',
    title: 'Shipping Container',
    description:
      'New and Used Shipping Containers for Storage, Logistics & Commercial Use — 20ft General Purpose (GP), 40ft General Purpose (GP), and 40ft High Cube (HC).',
    to: '/shipping-containers',
    cta: 'Shipping Container',
  },
  {
    image: '/assets/images/reefer-20ft.avif',
    alt: 'Reefer Containers',
    title: 'Reefer Containers',
    description:
      'New and Used Reefer Containers for Cold Storage, Logistics & Commercial Use — 20ft Reefer, 40ft Reefer, and 40ft High Cube (HC) Reefer containers.',
    to: '/reefer-containers',
    cta: 'Reefer Containers',
  },
  {
    image: '/assets/images/container-specialised.jpg',
    alt: 'Specialized Containers',
    title: 'Specialized Containers',
    description:
      'Built for oversized, top-loaded, and bulk liquid freight — Open Top, Flat Rack, and Tank containers.',
    to: '/specialized-containers',
    cta: 'Specialized Containers',
  },
  {
    image: '/assets/images/converted-pod.jpg',
    alt: 'Container Fabrication',
    title: 'Container Fabrication',
    description:
      'Custom Container Fabrication for Commercial, Industrial & Modular Spaces — site offices, retail kiosks, cafes, workshops, and modular living pods.',
    to: '/container-fabrication',
    cta: 'Container Fabrication',
  },
  {
    image: '/assets/images/capsule-pod-balcony.avif',
    alt: 'Capsule Houses',
    title: 'Capsule Houses',
    description:
      'Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency.',
    to: '/capsule-houses',
    cta: 'Capsule Houses',
  },
  {
    image: '/assets/images/warehouse-shed.jpg',
    alt: 'Steel Fabrication',
    title: 'Steel Fabrication',
    description:
      'Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds, Steel Pergolas, Structural Frameworks, Roofing Structures, and Custom Metal Fabrication.',
    to: '/steel-fabrication',
    cta: 'Steel Fabrication',
  },
];

export default function ServicesPage() {
  usePageMeta(
    'Our Services — RelyPods',
    'RelyPods services: Shipping Container, Reefer Containers, Specialized Containers, Container Fabrication, Capsule Houses, and Steel Fabrication.'
  );

  return (
    <>
      <PageBanner
        backTo="/"
        backLabel="Back to Home"
        title="OUR SERVICES"
        lead="Shipping Container, Reefer Containers, Specialized Containers, Container Fabrication, Capsule Houses, and Steel Fabrication."
      />

      {/* Service Divisions Overview */}
      <section className="catalog-section" aria-label="Service divisions">
        <div className="container unit-catalog">
          {SERVICE_DIVISIONS.map((service) => (
            <article key={service.to} className="unit-row">
              <div className="unit-media">
                <img src={service.image} alt={service.alt} loading="lazy" />
              </div>
              <div className="unit-body">
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <Link to={service.to} className="btn btn-primary unit-quote-btn">
                  <span>{service.cta}</span>
                  <ArrowIcon />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
