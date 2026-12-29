import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const SERVICE_DIVISIONS = [
  {
    image: '/assets/images/container-40ft-gp.avif',
    alt: 'New and Used Shipping Containers',
    title: 'Shipping Container',
    description:
      'New and Used Shipping Containers for Storage, Logistics & Commercial Use — 20ft General Purpose (GP), 40ft General Purpose (GP), and 40ft High Cube (HC).',
    to: '/shipping-containers',
    cta: 'Open Shipping Container',
  },
  {
    image: '/assets/images/reefer-20ft.avif',
    alt: 'Reefer Containers',
    title: 'Reefer Containers',
    description:
      'New and Used Reefer Containers for Cold Storage, Logistics & Commercial Use — 20ft Reefer, 40ft Reefer, and 40ft High Cube (HC) Reefer containers.',
    to: '/reefer-containers',
    cta: 'Open Reefer Containers',
  },
  {
    image: '/assets/images/container-specialised.jpg',
    alt: 'Specialized Containers',
    title: 'Specialized Containers',
    description:
      'Built for oversized, top-loaded, and bulk liquid freight — Open Top, Flat Rack, and Tank containers.',
    to: '/specialized-containers',
    cta: 'Open Specialized Containers',
  },
  {
    image: '/assets/images/converted-pod.jpg',
    alt: 'Container Fabrication',
    title: 'Container Fabrication',
    description:
      'Custom Container Fabrication for Commercial, Industrial & Modular Spaces — site offices, retail kiosks, cafes, workshops, and modular living pods.',
    to: '/container-fabrication',
    cta: 'Open Container Fabrication',
  },
  {
    image: '/assets/images/capsule-pod-balcony.avif',
    alt: 'Capsule Houses',
    title: 'Capsule Houses',
    description:
      'Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency.',
    to: '/capsule-houses',
    cta: 'Open Capsule Houses',
  },
  {
    image: '/assets/images/warehouse-shed.jpg',
    alt: 'Steel Fabrication',
    title: 'Steel Fabrication',
    description:
      'Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds, Steel Pergolas, Structural Frameworks, Roofing Structures, and Custom Metal Fabrication.',
    to: '/steel-fabrication',
    cta: 'Open Steel Fabrication',
  },
];

const POPULAR_APPLICATIONS = [
  {
    title: 'Site Offices, Cabins & Control Rooms',
    text: 'Climate-ready workspaces with insulated walls, acoustic comfort, window openings, workstations, and clean power distribution for construction sites, factories, and logistics hubs.',
  },
  {
    title: 'Retail Kiosks, Cafes & Pop-Up Spaces',
    text: 'Eye-catching commercial shells featuring serving hatches, bi-fold or shuttered openings, custom cladding, lighting, and brand-ready exteriors.',
  },
  {
    title: 'Workshops, Labs & Equipment Enclosures',
    text: 'Heavy-duty operational bays outfitted with reinforced floors, ventilation/exhaust provisions, task lighting, and dedicated power circuits.',
  },
  {
    title: 'Modular Living, Accommodation & Amenities',
    text: 'Compact housing pods, staff quarters, restrooms, or washroom units built for remote sites, resorts, and rapid modular expansion.',
  },
];

const CORE_CAPABILITIES = [
  {
    title: 'Structural Modifications',
    text: 'Precision cutting and steel framing for doors, windows, serving counters, ventilation louvers, roll-up shutters, or multi-container joining.',
  },
  {
    title: 'Insulation & Interior Finishes',
    text: 'Thermal and sound insulation paired with clean wall/ceiling linings, durable flooring, anti-corrosive marine/industrial coatings, and custom cabinetry or fixtures.',
  },
  {
    title: 'Electrical, HVAC & Utility Readiness',
    text: 'Concealed conduit wiring, distribution boards, lighting, AC mounting/ducting provisions, and plumbing/water points configured to your layout.',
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

      {/* 5 Individual Red-Headline Service Pages Overview */}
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
                  {service.cta}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Container Fabrication Section */}
      <section className="custom-fab-section" id="custom-fabrication" aria-labelledby="custom-fab-heading">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-copy">
              <h2 id="custom-fab-heading">Container Fabrication for Commercial, Industrial &amp; Modular Spaces</h2>
              <p>
                We transform standard and high-cube shipping containers into durable, turnkey structures tailored to your exact functional and aesthetic requirements. Every fabrication project starts with structurally sound base units commonly 20ft GP, 40ft GP, and 40ft High Cube (HC) containers and applies precision structural steelwork, thermal insulation, electrical/MEP integration, and custom interior finishes for fast deployment and long-term performance.
              </p>
            </div>
            <figure className="story-photo">
              <img
                src="/assets/images/converted-pod.jpg"
                alt="Container Fabrication for Commercial, Industrial and Modular Spaces"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="fab-columns">
            <div className="fab-group">
              <h3>Popular Fabrication Applications</h3>
              <div className="why-four-grid">
                {POPULAR_APPLICATIONS.map((app) => (
                  <article key={app.title} className="why-card">
                    <h4>{app.title}</h4>
                    <p>{app.text}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="fab-group">
              <h3>Core Fabrication &amp; Fit-Out Capabilities</h3>
              <div className="why-four-grid">
                {CORE_CAPABILITIES.map((cap) => (
                  <article key={cap.title} className="why-card">
                    <h4>{cap.title}</h4>
                    <p>{cap.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
