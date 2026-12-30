import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const FABRICATION_APPLICATIONS = [
  {
    image: '/assets/images/fab-site-office.jpg',
    alt: 'Fabricated container site office cabin and control room with interior workstations',
    title: 'Site Offices, Cabins & Control Rooms',
    text: 'Climate-ready workspaces with insulated walls, acoustic comfort, window openings, workstations, and clean power distribution for construction sites, factories, and logistics hubs.',
  },
  {
    image: '/assets/images/fab-cafe-kiosk.jpg',
    alt: 'Converted shipping container retail kiosk and pop-up cafe',
    title: 'Retail Kiosks, Cafes & Pop-Up Spaces',
    text: 'Eye-catching commercial shells featuring serving hatches, bi-fold or shuttered openings, custom cladding, lighting, and brand-ready exteriors.',
  },
  {
    image: '/assets/images/warehouse-shed.jpg',
    alt: 'Industrial workshop bay and enclosed equipment bay',
    title: 'Workshops, Labs & Equipment Enclosures',
    text: 'Heavy-duty operational bays outfitted with reinforced floors, ventilation/exhaust provisions, task lighting, and dedicated power circuits.',
  },
  {
    image: '/assets/images/fab-modular-living.jpg',
    alt: 'Modular container living and staff accommodation unit with deck and sliding glass doors',
    title: 'Modular Living, Accommodation & Amenities',
    text: 'Compact housing pods, staff quarters, restrooms, or washroom units built for remote sites, resorts, and rapid modular expansion.',
  },
];

const FABRICATION_CAPABILITIES = [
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

export default function ContainerFabricationPage() {
  usePageMeta(
    'Container Fabrication — RelyPods',
    'Custom Container Fabrication for Commercial, Industrial & Modular Spaces tailored from 20ft GP, 40ft GP, and 40ft High Cube (HC) containers.'
  );

  return (
    <>
      <PageBanner
        backTo="/services"
        backLabel="Back to Our Services"
        title="Container Fabrication"
        lead="Custom Container Fabrication for Commercial, Industrial & Modular Spaces"
        sublead="We transform standard and high-cube shipping containers into durable, turnkey structures tailored to your exact functional and aesthetic requirements. Every fabrication project starts with structurally sound base units commonly 20ft GP, 40ft GP, and 40ft High Cube (HC) containers and applies precision structural steelwork, thermal insulation, electrical/MEP integration, and custom interior finishes for fast deployment and long-term performance."
      />

      <section className="catalog-section" aria-label="Container Fabrication overview">
        <div className="container unit-catalog">
          <article className="unit-row">
            <div className="unit-media">
              <img
                src="/assets/images/converted-pod.jpg"
                alt="Custom Container Fabrication for Commercial, Industrial and Modular Spaces"
                loading="lazy"
              />
            </div>
            <div className="unit-body">
              <h2>Custom Container Fabrication for Commercial, Industrial &amp; Modular Spaces</h2>
              <p>
                We transform standard and high-cube shipping containers into durable, turnkey structures tailored to your exact functional and aesthetic requirements. Every fabrication project starts with structurally sound base units commonly 20ft GP, 40ft GP, and 40ft High Cube (HC) containers and applies precision structural steelwork, thermal insulation, electrical/MEP integration, and custom interior finishes for fast deployment and long-term performance.
              </p>
              <Link
                to={`/contact?service=${encodeURIComponent('Container Fabrication')}&unit=${encodeURIComponent('Custom Container Fabrication')}`}
                className="btn btn-primary unit-quote-btn"
              >
                Inquire about Container Fabrication
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="why-home-section" aria-labelledby="fab-apps-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="fab-apps-heading">Popular Fabrication Applications</h2>
          </div>
          <div className="capability-photo-grid">
            {FABRICATION_APPLICATIONS.map((app) => (
              <article key={app.title} className="why-card capability-card">
                <div className="capability-media">
                  <img src={app.image} alt={app.alt} loading="lazy" />
                </div>
                <div className="capability-body">
                  <h3>{app.title}</h3>
                  <p>{app.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="fab-caps-heading">
        <div className="container">
          <div className="section-intro">
            <h2 id="fab-caps-heading">Core Fabrication &amp; Fit-Out Capabilities</h2>
          </div>
          <div className="why-four-grid">
            {FABRICATION_CAPABILITIES.map((cap) => (
              <article key={cap.title} className="why-card">
                <h3>{cap.title}</h3>
                <p>{cap.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
