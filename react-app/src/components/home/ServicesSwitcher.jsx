import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const CATEGORY_TABS = [
  {
    key: 'shipping',
    letter: 'A',
    title: 'Shipping Container Sales',
    subtitle: '20ft GP, 40ft GP, and 40ft High Cube (HC)',
  },
  {
    key: 'reefer',
    letter: 'B',
    title: 'Reefer Containers',
    subtitle: '20ft, 40ft, and 40ft HC refrigerated units',
  },
  {
    key: 'specialized',
    letter: 'C',
    title: 'Specialized Containers',
    subtitle: 'Open Top, Flat Rack, and Tank units',
  },
  {
    key: 'fabrication',
    letter: 'D',
    title: 'Custom Container Fabrication',
    subtitle: 'Offices, cafes, workshops & modular pods',
  },
  {
    key: 'capsule',
    letter: 'E',
    title: 'Capsule Houses',
    subtitle: 'Eco-Resorts, Compact Homes & Remote Offices',
  },
  {
    key: 'steel',
    letter: 'F',
    title: 'Steel Fabrication',
    subtitle: 'A-Frame Houses, Warehouses & Industrial Sheds',
  },
];

const CATEGORIES = {
  shipping: {
    badge: 'New & Used Containers',
    title: 'Shipping Container Sales',
    description:
      'We supply high-grade new (one-trip) and inspected used shipping containers engineered for dependable on-site storage, freight and supply chain logistics, and commercial applications.',
    image: '/assets/images/container-20ft.jpg',
    imageAlt: '20ft and 40ft Shipping Container Sales',
    cropTruss: false,
    pageUrl: '/shipping-containers',
    specs: [
      {
        label: '20ft General Purpose (GP)',
        text: 'External: 20\'0" × 8\'0" × 8\'6" | Capacity: ~33.2 m³ (1,172 cu ft)',
      },
      {
        label: '40ft General Purpose (GP)',
        text: 'External: 40\'0" × 8\'0" × 8\'6" | Capacity: ~67.7 m³ (2,390 cu ft)',
      },
      {
        label: '40ft High Cube (HC)',
        text: 'External: 40\'0" × 8\'0" × 9\'6" | Capacity: ~76.4 m³ (2,700 cu ft)',
      },
    ],
  },
  reefer: {
    badge: 'Cold Storage & Logistics',
    title: 'Reefer Containers',
    description:
      'New (one-trip) and inspected used refrigerated containers engineered for temperature-controlled storage, perishable freight logistics, and commercial cold-chain applications.',
    image: '/assets/images/container-reefer.jpg',
    imageAlt: 'Refrigerated Reefer Containers',
    cropTruss: false,
    pageUrl: '/reefer-containers',
    specs: [
      {
        label: '20ft Reefer Container',
        text: 'Internal: ~17\'10" × 7\'6" × 7\'5" | Capacity: ~28.3 m³ (1,000 cu ft)',
      },
      {
        label: '40ft Reefer Container',
        text: 'Internal: ~37\'11" × 7\'6" × 7\'5" | Capacity: ~59.3 m³ (2,094 cu ft)',
      },
      {
        label: '40ft High Cube (HC) Reefer',
        text: 'Internal: ~37\'11" × 7\'6" × 8\'5" | Capacity: ~67.5 m³ (2,384 cu ft)',
      },
    ],
  },
  specialized: {
    badge: 'Oversized & Bulk Freight',
    title: 'Specialized Containers',
    description: 'Built for oversized, top-loaded, and bulk liquid freight, plus custom-sourced containers.',
    image: '/assets/images/container-specialised.jpg',
    imageAlt: 'Specialized Open Top and Flat Rack Containers',
    cropTruss: false,
    pageUrl: '/specialized-containers',
    specs: [
      {
        label: 'Open Top',
        text: 'Removable tarpaulin or hard roof for fast overhead crane loading of tall cargo.',
      },
      {
        label: 'Flat Rack',
        text: 'Heavy-duty frame with collapsible or fixed ends for machinery, vehicles, and oversized loads.',
      },
      {
        label: 'Tank',
        text: 'ISO-frame bulk liquid vessels for safe transport of liquids, chemicals, and food-grade fluids.',
      },
    ],
  },
  fabrication: {
    badge: 'Commercial, Industrial & Modular',
    title: 'Custom Container Fabrication',
    description:
      'We transform standard and high-cube shipping containers into durable, turnkey structures tailored to your exact functional and aesthetic requirements.',
    image: '/assets/images/converted-pod.jpg',
    imageAlt: 'Custom Container Fabrication pod',
    cropTruss: false,
    pageUrl: '/services#custom-fabrication',
    specs: [
      {
        label: 'Site Offices, Cabins & Control Rooms',
        text: 'Climate-ready workspaces with insulated walls, acoustic comfort, and power distribution.',
      },
      {
        label: 'Retail Kiosks, Cafes & Pop-Up Spaces',
        text: 'Commercial shells with serving hatches, custom cladding, lighting, and brand-ready exteriors.',
      },
      {
        label: 'Workshops, Labs & Modular Living',
        text: 'Operational bays, staff quarters, restrooms, and compact housing pods.',
      },
    ],
  },
  capsule: {
    badge: 'Fast Installation',
    title: 'Capsule Houses',
    description:
      'Sleek, prefabricated living and workspace pods designed for fast installation and smart space efficiency.',
    image: '/assets/images/capsule-house.jpg',
    imageAlt: 'Prefabricated Capsule House',
    cropTruss: false,
    pageUrl: '/capsule-houses',
    specs: [
      {
        label: 'Eco-Resorts & Glamping',
        text: 'Standout staycation units with panoramic views and minimal site disruption.',
      },
      {
        label: 'Compact Homes & Guest Suites',
        text: 'Insulated, move-in-ready living spaces for plots, farms, or backyard expansion.',
      },
      {
        label: 'Private Studios & Remote Offices',
        text: 'Quiet, self-contained workspaces built for quick placement.',
      },
    ],
  },
  steel: {
    badge: 'Structural & Architectural Steel',
    title: 'Steel Fabrication',
    description:
      'Custom Steel Fabrication for A-Frame Houses, Warehouses & Industrial Sheds, Steel Pergolas, Structural Frameworks, Roofing Structures, and Custom Metal Fabrication.',
    image: '/assets/images/warehouse-shed.jpg',
    imageAlt: 'Warehouses, Industrial Sheds and Steel Fabrication',
    cropTruss: false,
    pageUrl: '/steel-fabrication',
    specs: [
      {
        label: 'A-Frame Houses & Architectural Homes',
        text: 'Precision steel framing for modern A-frame cabins, villas, and resort stays.',
      },
      {
        label: 'Warehouses & Industrial Sheds',
        text: 'Durable steel sheds, logistics storage bays, factory extensions, and clear-span structures.',
      },
      {
        label: 'Pergolas, Frameworks & Roofing',
        text: 'Steel pergolas, structural frameworks, roofing structures, and bespoke metal assemblies.',
      },
    ],
  },
};

export default function ServicesSwitcher() {
  const [activeKey, setActiveKey] = useState('shipping');
  const stageRef = useRef(null);

  const item = CATEGORIES[activeKey];

  function handleSelectCategory(key) {
    setActiveKey(key);
    const stage = stageRef.current;
    if (stage) {
      stage.classList.remove('is-animating');
      void stage.offsetWidth;
      stage.classList.add('is-animating');
    }
  }

  return (
    <section className="services-section" id="services" aria-labelledby="services-heading">
      <div className="container">
        <div className="section-header-split">
          <div className="section-intro">
            <h2 id="services-heading">OUR SERVICES</h2>
            <p className="section-subtitle">
              New and Used Shipping Containers, Reefer Units, Specialized Freight, Capsule Houses &amp; Steel Fabrication
            </p>
          </div>
          <Link to="/services" className="btn btn-secondary">
            All Services Overview
          </Link>
        </div>

        <div className="category-matrix">
          <div className="category-rail" role="tablist" aria-label="RelyPods service categories">
            {CATEGORY_TABS.map((tab) => {
              const isSelected = tab.key === activeKey;
              return (
                <button
                  key={tab.key}
                  type="button"
                  className={`category-btn${isSelected ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={isSelected}
                  data-category={tab.key}
                  onClick={() => handleSelectCategory(tab.key)}
                >
                  <span className="category-letter">{tab.letter}</span>
                  <span className="category-meta">
                    <strong>{tab.title}</strong>
                    <span>{tab.subtitle}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div ref={stageRef} className="category-stage" id="category-stage" role="tabpanel" aria-live="polite">
            <figure className="category-media">
              <img
                id="category-image"
                src={item.image}
                alt={item.imageAlt}
                className={item.cropTruss ? 'crop-truss' : undefined}
              />
              <figcaption className="category-image-bar">
                <span id="category-badge">{item.badge}</span>
                <span id="category-caption">{item.title}</span>
              </figcaption>
            </figure>

            <div className="category-content">
              <h3 id="category-title">{item.title}</h3>
              <p id="category-description">{item.description}</p>

              <div className="category-spec-grid" id="category-specs">
                {item.specs.map((spec) => (
                  <div key={spec.label} className="spec-card">
                    <h4>{spec.label}</h4>
                    <p>{spec.text}</p>
                  </div>
                ))}
              </div>

              <div className="category-actions">
                <Link to={item.pageUrl} className="btn btn-primary" id="category-page-link">
                  Open page
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
