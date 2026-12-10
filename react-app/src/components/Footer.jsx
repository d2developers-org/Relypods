import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img
            src="/assets/images/logo-transparent.png"
            alt="RelyPods"
            className="footer-logo"
            width="144"
            height="78"
          />
          <p>
            Think Modular. Build Smarter. A RelyPearl Brand. Built on the container sales and branding roots of RelyStudio.
          </p>
          <p className="footer-address">
            Relypods, Erikarai Street, Nerkundaram, Chennai. | Call: 9500307824
            <br />
            Our Branches: Coimbatore, Tuticorin &amp; Cochin
          </p>
        </div>

        <div className="footer-col">
          <h3>Services</h3>
          <ul>
            <li>
              <Link to="/shipping-containers">Shipping Container Sales</Link>
            </li>
            <li>
              <Link to="/reefer-containers">Reefer Containers</Link>
            </li>
            <li>
              <Link to="/specialized-containers">Specialized Containers</Link>
            </li>
            <li>
              <Link to="/capsule-houses">Capsule Houses</Link>
            </li>
            <li>
              <Link to="/steel-fabrication">Steel Fabrication</Link>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Pages</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/services">Our Services</Link>
            </li>
            <li>
              <Link to="/contact">Contact us</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
