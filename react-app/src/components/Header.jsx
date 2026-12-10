import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SERVICE_PATHS = [
  '/services',
  '/shipping-containers',
  '/reefer-containers',
  '/specialized-containers',
  '/capsule-houses',
  '/steel-fabrication',
];

export default function Header() {
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const headerRef = useRef(null);
  const dropdownRef = useRef(null);

  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const isServices = SERVICE_PATHS.includes(pathname);
  const isContact = pathname === '/contact';

  function closeNavDrawer() {
    setIsNavOpen(false);
    setIsDropdownOpen(false);
  }

  useEffect(() => {
    function updateHeaderScroll() {
      setIsScrolled(window.scrollY > 36);
    }

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    return () => {
      window.removeEventListener('scroll', updateHeaderScroll);
    };
  }, []);

  useEffect(() => {
    function handleDocumentClick(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        closeNavDrawer();
      } else if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        closeNavDrawer();
      }
    }

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  function handleNavToggle() {
    setIsNavOpen((prev) => {
      const next = !prev;
      if (!next) {
        setIsDropdownOpen(false);
      }
      return next;
    });
  }

  function handleSubtoggle(event) {
    event.stopPropagation();
    setIsDropdownOpen((prev) => !prev);
  }

  return (
    <header ref={headerRef} className={`site-header${isScrolled ? ' is-scrolled' : ''}`} id="top">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="RelyPods home" onClick={closeNavDrawer}>
          <img
            src="/assets/images/logo-navbar-light.png"
            alt="RelyPods logo"
            className="brand-logo"
            width="168"
            height="90"
          />
        </Link>

        <button
          className="nav-toggle"
          type="button"
          aria-expanded={isNavOpen}
          aria-controls="primary-nav"
          aria-label="Toggle navigation menu"
          onClick={handleNavToggle}
        >
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
          <span className="nav-toggle-bar"></span>
        </button>

        <nav
          className={`primary-nav${isNavOpen ? ' is-open' : ''}`}
          id="primary-nav"
          aria-label="Primary navigation"
        >
          <Link to="/" className={isHome ? 'is-current' : undefined} onClick={closeNavDrawer}>
            Home
          </Link>
          <Link to="/about" className={isAbout ? 'is-current' : undefined} onClick={closeNavDrawer}>
            About
          </Link>
          <div ref={dropdownRef} className={`nav-dropdown${isDropdownOpen ? ' is-open' : ''}`}>
            <div className="nav-dropdown-head">
              <Link
                to="/services"
                className={`nav-dropdown-trigger${isServices ? ' is-current' : ''}`}
                onClick={closeNavDrawer}
              >
                Our Services
              </Link>
              <button
                type="button"
                className="nav-subtoggle"
                aria-expanded={isDropdownOpen}
                aria-label="Show services menu"
                onClick={handleSubtoggle}
              >
                <span className="nav-caret" aria-hidden="true"></span>
              </button>
            </div>
            <div className="services-megamenu" aria-label="RelyPods services showcase">
              <div className="mega-header">
                <span>Our Services</span>
                <Link to="/services" onClick={closeNavDrawer}>
                  View all services
                </Link>
              </div>
              <div className="mega-grid">
                <Link to="/shipping-containers" className="mega-item" onClick={closeNavDrawer}>
                  <img src="/assets/images/container-20ft.jpg" alt="Shipping Container Sales" />
                  <div className="mega-item-body">
                    <strong>Shipping Container Sales</strong>
                    <span>New &amp; used 20ft GP, 40ft GP, and 40ft High Cube (HC) containers</span>
                  </div>
                </Link>
                <Link to="/reefer-containers" className="mega-item" onClick={closeNavDrawer}>
                  <img src="/assets/images/container-reefer.jpg" alt="Reefer Containers" />
                  <div className="mega-item-body">
                    <strong>Reefer Containers</strong>
                    <span>20ft, 40ft, and 40ft HC refrigerated containers for cold storage</span>
                  </div>
                </Link>
                <Link to="/specialized-containers" className="mega-item" onClick={closeNavDrawer}>
                  <img src="/assets/images/container-specialised.jpg" alt="Specialized Containers" />
                  <div className="mega-item-body">
                    <strong>Specialized Containers</strong>
                    <span>Open Top, Flat Rack, and Tank freight containers</span>
                  </div>
                </Link>
                <Link to="/capsule-houses" className="mega-item" onClick={closeNavDrawer}>
                  <img src="/assets/images/capsule-house.jpg" alt="Capsule Houses" />
                  <div className="mega-item-body">
                    <strong>Capsule Houses</strong>
                    <span>Eco-Resorts &amp; Glamping, Compact Homes, and Private Studios</span>
                  </div>
                </Link>
                <Link to="/steel-fabrication" className="mega-item" onClick={closeNavDrawer}>
                  <img src="/assets/images/warehouse-shed.jpg" alt="Steel Fabrication" />
                  <div className="mega-item-body">
                    <strong>Steel Fabrication</strong>
                    <span>A-Frame Houses, Warehouses, Industrial Sheds &amp; Steel Pergolas</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
          <Link
            to="/contact"
            className={`btn btn-ochre nav-cta${isContact ? ' is-current' : ''}`}
            onClick={closeNavDrawer}
          >
            Contact us
          </Link>
        </nav>
      </div>
    </header>
  );
}
