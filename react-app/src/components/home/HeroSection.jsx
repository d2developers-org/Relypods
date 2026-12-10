import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

const SLIDE_IMAGES = [
  '/assets/images/container-20ft.jpg',
  '/assets/images/container-40hc.jpg',
  '/assets/images/container-reefer.jpg',
  '/assets/images/converted-pod.jpg',
];

const HERO_SLIDES = [
  {
    grade: 'New & Used',
    size: '20ft GP',
    title: '20ft General Purpose (GP)',
    desc: 'Ideal for tight sites, dense cargo, and secure storage.',
    to: '/shipping-containers',
    linkText: 'View Shipping Container Sales',
    dotLabel: '20ft',
  },
  {
    grade: 'New & Used',
    size: '40ft GP & 40ft HC',
    title: '40ft GP & 40ft High Cube (HC)',
    desc: 'Extra vertical clearance for tall cargo, racking, or commercial conversions.',
    to: '/shipping-containers',
    linkText: 'View 40ft Dimensions',
    dotLabel: '40ft',
  },
  {
    grade: 'New & Used',
    size: '20ft & 40ft Reefer',
    title: 'Reefer Containers',
    desc: 'Temperature-controlled storage, perishable freight logistics, and cold-chain applications.',
    to: '/reefer-containers',
    linkText: 'View Reefer Containers',
    dotLabel: 'Reefer',
  },
  {
    grade: 'Custom Fabrication',
    size: '20ft & 40ft Units',
    title: 'Custom Container Fabrication',
    desc: 'Turnkey structures for site offices, retail kiosks, cafes, workshops, and modular living.',
    to: '/services#custom-fabrication',
    linkText: 'View Custom Fabrication',
    dotLabel: 'Custom',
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

  const activeSlide = HERO_SLIDES[activeSlideIndex];

  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="hero-slideshow" id="hero-slideshow" aria-hidden="true">
        {SLIDE_IMAGES.map((src, idx) => (
          <div
            key={src}
            className={`hero-slide${idx === activeSlideIndex ? ' is-active' : ''}`}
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

          <div className="hero-vision-strip">
            <div className="hv-block">
              <strong>Vision</strong>
              <span>Lead in modular construction and industrial fabrication with innovative, cost-effective spaces.</span>
            </div>
            <div className="hv-block">
              <strong>Mission</strong>
              <span>Deliver reliable, quality-driven container and steel solutions tailored to your exact project needs.</span>
            </div>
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
                  const isCurrent = idx === activeSlideIndex;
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
