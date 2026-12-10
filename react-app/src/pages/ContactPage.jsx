import { useState } from 'react';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const SERVICE_OPTIONS = [
  'Shipping Container Sales',
  'Reefer Containers',
  'Specialized Containers',
  'Custom Container Fabrication',
  'Capsule Houses',
  'Steel Fabrication',
];

export default function ContactPage() {
  const [feedback, setFeedback] = useState('');

  usePageMeta(
    'Contact us — RelyPods',
    'Contact RelyPods at Erikarai Street, Nerkundaram, Chennai. Call 9500307824. Branches in Coimbatore, Tuticorin & Cochin.'
  );

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = (formData.get('name') || '').toString().trim();
    const service = (formData.get('service') || '').toString();
    setFeedback(
      `Inquiry received for ${name || 'your project'} — ${service}. Call 9500307824 for direct support.`
    );
  }

  return (
    <>
      <PageBanner
        backTo="/"
        backLabel="Back to Home"
        title="Contact us"
        lead="Relypods — Chennai Head Office &amp; Branches in Coimbatore, Tuticorin &amp; Cochin."
      />

      <section className="contact-section" id="contact" aria-labelledby="contact-details-heading">
        <div className="container contact-grid">
          <div className="contact-copy">
            <h2 id="contact-details-heading">Relypods</h2>

            <div className="address-cards">
              <div className="why-card">
                <h3>Head Office</h3>
                <p>
                  Relypods,
                  <br />
                  Erikarai Street,
                  <br />
                  Nerkundaram,
                  <br />
                  Chennai.
                </p>
              </div>

              <div className="why-card">
                <h3>Phone</h3>
                <p>
                  <a href="tel:9500307824">Call 9500307824</a>
                </p>
              </div>

              <div className="why-card">
                <h3>Our Branches</h3>
                <p>Coimbatore, Tuticorin &amp; Cochin</p>
              </div>
            </div>
          </div>

          <form className="contact-form" id="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="service-select">Service</label>
              <select id="service-select" name="service">
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-split">
              <div className="form-row">
                <label htmlFor="contact-name">Name or company</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name or business"
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="contact-email">Email address</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="project-notes">Project requirements</label>
              <textarea
                id="project-notes"
                name="notes"
                rows="4"
                placeholder="Share your required unit, size, or custom steel fabrication requirements."
              ></textarea>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Send inquiry
              </button>
              <p className="form-feedback" id="form-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
