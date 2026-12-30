import { Link } from 'react-router-dom';

export default function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-heading">
      <div className="container contact-band-grid">
        <div className="contact-band-copy">
          <h2 id="contact-band-heading">Contact us</h2>
          <p>
            <strong>Relypods</strong>, Pettukola Towers, 4th Floor, #190A, Poonamalle High Road, Kilpauk, Chennai – 600 010, India.
          </p>
          <p>
            Call: <a href="tel:+919500307824">+91 95003 07824</a>
          </p>
          <p>
            Email: <a href="mailto:info@relypods.com">info@relypods.com</a>
          </p>
          <p className="branch-line">Our Branches: Tuticorin &amp; Cochin</p>
        </div>
        <Link to="/contact" className="btn btn-ochre">
          Contact us
        </Link>
      </div>
    </section>
  );
}
