import { useEffect, useState } from 'react';

const WHATSAPP_NUMBER = '919500307824';

const QUICK_TOPICS = [
  '20ft / 40ft Shipping Containers',
  'Reefer Containers',
  'Container Fabrication',
  'Capsule Houses',
  'Steel Fabrication & Sheds',
];

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState(
    'Hello RelyPods, I would like to inquire about containers / modular structures.'
  );

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message.trim() || 'Hello RelyPods, I would like to request details.'
  )}`;

  function handleMessageKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <div className="whatsapp-widget" aria-label="WhatsApp quick inquiry chat">
      {isOpen && (
        <div className="whatsapp-panel" role="dialog" aria-label="WhatsApp RelyPods chat">
          <div className="whatsapp-panel-header">
            <div className="whatsapp-panel-title">
              <span className="whatsapp-badge-icon" aria-hidden="true">
                <svg viewBox="0 0 32 32" width="18" height="18" fill="currentColor">
                  <path d="M16 3C8.82 3 3 8.82 3 16c0 2.31.6 4.56 1.75 6.55L3 29l6.62-1.73A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.58 18.23c-.32.9-1.86 1.72-2.59 1.83-.67.1-1.51.14-2.44-.15-.56-.18-1.29-.42-2.22-.82-3.91-1.69-6.46-5.63-6.65-5.89-.19-.26-1.59-2.12-1.59-4.04s1.01-2.87 1.37-3.26c.36-.39.78-.49 1.04-.49h.75c.24 0 .56-.09.88.67.32.78 1.11 2.72 1.21 2.92.1.2.16.43.03.69-.13.26-.2.43-.39.66-.19.23-.41.51-.59.69-.2.19-.4.4-.17.79.23.39 1.03 1.7 2.22 2.75 1.53 1.36 2.82 1.78 3.21 1.98.39.2.62.17.85-.1.23-.26.99-1.15 1.26-1.55.26-.39.53-.33.88-.2.36.13 2.28 1.07 2.67 1.27.39.2.65.29.75.46.1.16.1.94-.22 1.84z" />
                </svg>
              </span>
              <div>
                <strong>RelyPods WhatsApp</strong>
                <span>Type a message to start chatting</span>
              </div>
            </div>
            <button
              type="button"
              className="whatsapp-close"
              aria-label="Close WhatsApp chat"
              onClick={() => setIsOpen(false)}
            >
              &times;
            </button>
          </div>

          <div className="whatsapp-panel-body">
            <div className="whatsapp-topics">
              {QUICK_TOPICS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className="whatsapp-topic-btn"
                  onClick={() =>
                    setMessage(`Hello RelyPods, I would like details and pricing for ${topic}.`)
                  }
                >
                  {topic}
                </button>
              ))}
            </div>
            <textarea
              className="whatsapp-input"
              rows={3}
              aria-label="Type your WhatsApp message"
              placeholder="Type your message..."
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleMessageKeyDown}
            />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-send-btn"
            >
              Send on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        className="whatsapp-fab"
        aria-expanded={isOpen}
        aria-label="Open WhatsApp chat"
        title="Chat on WhatsApp"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true">
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.31.6 4.56 1.75 6.55L3 29l6.62-1.73A12.94 12.94 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm7.58 18.23c-.32.9-1.86 1.72-2.59 1.83-.67.1-1.51.14-2.44-.15-.56-.18-1.29-.42-2.22-.82-3.91-1.69-6.46-5.63-6.65-5.89-.19-.26-1.59-2.12-1.59-4.04s1.01-2.87 1.37-3.26c.36-.39.78-.49 1.04-.49h.75c.24 0 .56-.09.88.67.32.78 1.11 2.72 1.21 2.92.1.2.16.43.03.69-.13.26-.2.43-.39.66-.19.23-.41.51-.59.69-.2.19-.4.4-.17.79.23.39 1.03 1.7 2.22 2.75 1.53 1.36 2.82 1.78 3.21 1.98.39.2.62.17.85-.1.23-.26.99-1.15 1.26-1.55.26-.39.53-.33.88-.2.36.13 2.28 1.07 2.67 1.27.39.2.65.29.75.46.1.16.1.94-.22 1.84z" />
        </svg>
      </button>
    </div>
  );
}
