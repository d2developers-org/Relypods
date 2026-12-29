import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDE_IMAGES = [
  '/assets/images/hero-banner-1.png',
  '/assets/images/hero-banner-2.png',
  '/assets/images/hero-banner-3.png',
  '/assets/images/hero-banner-4.png',
];

const HERO_SLIDES = [
  {
    grade: 'New & Used',
    size: '20ft GP & 40ft HC',
    title: 'Shipping Container',
    desc: 'High-grade new (one-trip) and inspected used 20ft GP, 40ft GP, and 40ft High Cube (HC) containers.',
    to: '/shipping-containers',
    linkText: 'View Shipping Container',
    dotLabel: 'Containers',
  },
  {
    grade: 'Custom Build',
    size: 'Exterior & Interior',
    title: 'Container Fabrication',
    desc: 'Turnkey container offices, control rooms, retail kiosks, workshops, and modular spaces with finished interiors.',
    to: '/container-fabrication',
    linkText: 'View Container Fabrication',
    dotLabel: 'Fabrication',
  },
  {
    grade: 'Modular Living',
    size: 'Capsule & A-Frame',
    title: 'Capsule Houses & A-Frame Homes',
    desc: 'Prefabricated capsule living pods and architectural A-frame homes built for fast setup and smart space efficiency.',
    to: '/capsule-houses',
    linkText: 'View Capsule Houses',
    dotLabel: 'Living Pods',
  },
  {
    grade: 'Steel Structures',
    size: 'Warehouse · Pergola · Steel',
    title: 'Steel Fabrication',
    desc: 'Warehouses and industrial sheds, outdoor steel pergolas, structural frameworks, and long-span roofing.',
    to: '/steel-fabrication',
    linkText: 'View Steel Fabrication',
    dotLabel: 'Steel',
  },
];

export default function HeroSection() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const timerRef = useRef(null);

  function clearSlideTimer() {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function startSlideTimer() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;
    clearSlideTimer();
    timerRef.current = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
  }

  useEffect(() => {
    startSlideTimer();
    return clearSlideTimer;
  }, []);

  function handleDotClick(index) {
    setActiveSlideIndex(index);
    startSlideTimer();
  }

  const safeSlideIndex = ((activeSlideIndex % HERO_SLIDES.length) + HERO_SLIDES.length) % HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[safeSlideIndex];

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-slideshow" id="hero-slideshow" aria-hidden="true">
        {SLIDE_IMAGES.map((src, idx) => (
          <div
            key={src}
            className={`hero-slide${idx === safeSlideIndex ? ' is-active' : ''}`}
            style={{ backgroundImage: `url('${src}')` }}
          ></div>
        ))}
      </div>
      <div className="hero-scrim" aria-hidden="true"></div>
      <div className="hero-backdrop-grid" aria-hidden="true"></div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-badge">
            <span className="badge-bars" aria-hidden="true">
              <i className="b-ochre"></i>
              <i className="b-moss"></i>
              <i className="b-white"></i>
            </span>
            <span>Modular Spaces. Industrial Solutions. Endless Possibilities.</span>
          </div>

          <h1 id="hero-heading">Practical Modular Spaces &amp; Custom Industrial Fabrication</h1>

          <p className="hero-lead">
            RelyPods is a dedicated expansion brand under RelyPearl, building on the container sales and branding roots of RelyStudio. We deliver shipping containers, reefer units, specialised freight containers, capsule homes, I-capsules, and custom steel structures built for durability and fast deployment.
          </p>

          <div className="hero-actions">
            <Link to="/services" className="btn btn-ochre">
              Our Services
            </Link>
            <Link to="/contact" className="btn btn-ghost-light">
              Contact us
            </Link>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-slide-card" aria-live="polite">
            <div className="slide-card-meta">
              <span className="slide-grade-pill" id="hero-slide-grade">
                {activeSlide.grade}
              </span>
              <span className="slide-size-pill" id="hero-slide-size">
                {activeSlide.size}
              </span>
            </div>
            <h2 id="hero-slide-title">{activeSlide.title}</h2>
            <p id="hero-slide-desc">{activeSlide.desc}</p>
            <div className="slide-card-footer">
              <div className="slide-dots" role="tablist" aria-label="Choose featured container">
                {HERO_SLIDES.map((slide, idx) => {
                  const isCurrent = idx === safeSlideIndex;
                  return (
                    <button
                      key={slide.dotLabel}
                      type="button"
                      className={`slide-dot${isCurrent ? ' is-active' : ''}`}
                      role="tab"
                      aria-selected={isCurrent}
                      data-slide={idx}
                      onClick={() => handleDotClick(idx)}
                    >
                      {slide.dotLabel}
                    </button>
                  );
                })}
              </div>
              <Link to={activeSlide.to} className="slide-view-link" id="hero-slide-link">
                {activeSlide.linkText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
