import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import PageBanner from '../components/PageBanner';

const SERVICE_OPTIONS = [
  'Shipping Container Sales',
  'Reefer Containers',
  'Specialized Containers',
  'Container Fabrication',
  'Capsule Houses',
  'Steel Fabrication',
];

const BRANCH_OPTIONS = [
  'Chennai',
  'Coimbatore',
  'Tuticorin',
  'Cochin',
  'Other location',
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialServiceParam = searchParams.get('service') || '';
  const initialUnitParam = searchParams.get('unit') || '';

  const [service, setService] = useState(() =>
    SERVICE_OPTIONS.includes(initialServiceParam) ? initialServiceParam : SERVICE_OPTIONS[0]
  );
  const [unit, setUnit] = useState(initialUnitParam);
  const [branch, setBranch] = useState(BRANCH_OPTIONS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (SERVICE_OPTIONS.includes(initialServiceParam)) {
      setService(initialServiceParam);
    }
    if (initialUnitParam) {
      setUnit(initialUnitParam);
    }
  }, [initialServiceParam, initialUnitParam]);

  usePageMeta(
    'Contact us — RelyPods',
    'Contact RelyPods at Erikarai Street, Nerkundaram, Chennai. Call 9500307824. Branches in Coimbatore, Tuticorin & Cochin.'
  );

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedUnit = unit.trim();
    const trimmedNotes = notes.trim();

    if (website) {
      setStatus('success');
      setFeedback(`Inquiry sent for ${trimmedName || 'your project'}.`);
      return;
    }

    const endpoint = (import.meta.env.VITE_INQUIRY_ENDPOINT || '').trim();
    if (!endpoint) {
      setStatus('error');
      setFeedback(
        'Email delivery is not connected yet (set VITE_INQUIRY_ENDPOINT). Please call 9500307824 for direct support.'
      );
      return;
    }

    setStatus('submitting');
    setFeedback('Sending your inquiry...');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          service,
          unit: trimmedUnit,
          branch,
          name: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          notes: trimmedNotes,
          website,
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
      }

      let result = null;
      const text = await response.text();
      if (text) {
        try {
          result = JSON.parse(text);
        } catch {
          result = { ok: true };
        }
      }

      if (result && result.ok === false) {
        throw new Error(result.error || 'Could not send inquiry.');
      }

      setStatus('success');
      setFeedback(
        `Inquiry sent for ${trimmedName} — ${service}. We will reach out shortly, or call 9500307824.`
      );
      setName('');
      setPhone('');
      setEmail('');
      setNotes('');
    } catch {
      setStatus('error');
      setFeedback(
        'Could not send automatically right now. Please call 9500307824 for immediate assistance.'
      );
    }
  }

  const feedbackClass =
    status === 'error'
      ? 'form-feedback is-error'
      : status === 'success'
        ? 'form-feedback is-success'
        : 'form-feedback';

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
            <div className="sr-honeypot" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>

            <div className="form-split">
              <div className="form-row">
                <label htmlFor="service-select">Service</label>
                <select
                  id="service-select"
                  name="service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label htmlFor="branch-select">Preferred Branch / Hub</label>
                <select
                  id="branch-select"
                  name="branch"
                  value={branch}
                  onChange={(event) => setBranch(event.target.value)}
                >
                  {BRANCH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="contact-unit">Unit, Size, or Grade (optional)</label>
              <input
                id="contact-unit"
                name="unit"
                type="text"
                placeholder="e.g. 40ft High Cube (HC), New (One-Trip), or A-Frame House"
                value={unit}
                onChange={(event) => setUnit(event.target.value)}
              />
            </div>

            <div className="form-split">
              <div className="form-row">
                <label htmlFor="contact-name">Name or company</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name or business"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>

              <div className="form-row">
                <label htmlFor="contact-phone">Phone / WhatsApp</label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <label htmlFor="contact-email">Email address</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="project-notes">Project requirements</label>
              <textarea
                id="project-notes"
                name="notes"
                rows="4"
                placeholder="Share your required unit, size, or custom steel fabrication requirements."
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              ></textarea>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? 'Sending...' : 'Send inquiry'}
              </button>
              <p className={feedbackClass} id="form-feedback" role="status" aria-live="polite">
                {feedback}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
