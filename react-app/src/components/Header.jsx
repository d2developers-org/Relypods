import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const SERVICE_LINKS = [
  { to: '/shipping-containers', label: 'Shipping Container' },
  { to: '/reefer-containers', label: 'Reefer Containers' },
  { to: '/specialized-containers', label: 'Specialized Containers' },
  { to: '/container-fabrication', label: 'Container Fabrication' },
  { to: '/capsule-houses', label: 'Capsule Houses' },
  { to: '/steel-fabrication', label: 'Steel Fabrication' },
];

const SERVICE_PATHS = ['/services', ...SERVICE_LINKS.map((item) => item.to)];

export default function Header() {
  const { pathname } = useLocation();
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const headerRef = useRef(null);
  const dropdownRef = useRef(null);

  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const isServices = SERVICE_PATHS.includes(pathname);
  const isContact = pathname === '/contact';

  function closeNavDrawer(event) {
    if (event?.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
    setIsNavOpen(false);
    setIsDropdownOpen(false);
  }

  useEffect(() => {
    setIsNavOpen(false);
    setIsDropdownOpen(false);
  }, [pathname]);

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
    <header ref={headerRef} className="site-header" id="top">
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
          <div
            ref={dropdownRef}
            className={`nav-dropdown${isDropdownOpen ? ' is-open' : ''}`}
            onMouseEnter={() => {
              if (window.innerWidth > 820) setIsDropdownOpen(true);
            }}
            onMouseLeave={() => {
              if (window.innerWidth > 820) setIsDropdownOpen(false);
            }}
          >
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
            <div className="services-subbar" aria-label="RelyPods service categories">
              <div className="services-subbar-inner">
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={pathname === item.to ? 'is-current' : undefined}
                    onClick={closeNavDrawer}
                  >
                    {item.label}
                  </Link>
                ))}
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
