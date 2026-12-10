import { Link } from 'react-router-dom';

export default function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-heading">
      <div className="container contact-band-grid">
        <div>
          <h2 id="contact-band-heading">Contact us</h2>
          <p>
            Relypods, Erikarai Street, Nerkundaram, Chennai. — Call <a href="tel:9500307824">9500307824</a>
          </p>
          <p className="branch-line">Our Branches: Coimbatore, Tuticorin &amp; Cochin</p>
        </div>
        <Link to="/contact" className="btn btn-ochre">
          Open Contact Page
        </Link>
      </div>
    </section>
  );
}
