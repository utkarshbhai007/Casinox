import React, { useState } from 'react';
import { useCheckout } from '../context/CheckoutContext';
import { useReveal } from '../hooks/useReveal';

export default function ContactPage() {
  useReveal();
  const { openCheckout } = useCheckout();

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: 'launch',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  // FAQ state
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <main id="main">
      <section className="page-hero" aria-labelledby="contact-page-title">
        <div className="page-hero-inner reveal">
          <p className="eyebrow eyebrow-light">
            <span></span>Client Concierge
          </p>
          <h1 id="contact-page-title">
            At Your Service.<br />
            <em>Direct Dialogue.</em>
          </h1>
          <p className="page-hero-copy">
            Whether you have questions regarding the Casinox Signature Series, require assistance
            with bulk or developer orders, or wish to connect with our design team, we welcome your message.
          </p>
          <div className="page-hero-meta" aria-label="Response metrics">
            <div>
              <strong>&lt; 4 Hours</strong>
              <span>Typical Response Time</span>
            </div>
            <div>
              <strong>Global</strong>
              <span>Shipping Inquiries</span>
            </div>
            <div>
              <strong>B2B &amp; Trade</strong>
              <span>Dedicated Account Team</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-label reveal">
          <span>01</span>
          <p>Get in Touch</p>
        </div>

        <div className="contact-layout">
          <div className="contact-cards reveal">
            <article className="contact-card">
              <span className="card-kicker">Client Care</span>
              <h3>General &amp; Order Support</h3>
              <p>For product questions, shipping updates, and order availability.</p>
              <a className="card-link" href="mailto:concierge@casinox.com">
                concierge@casinox.com <span>→</span>
              </a>
            </article>

            <article className="contact-card">
              <span className="card-kicker">Commercial &amp; Trade</span>
              <h3>Architectural &amp; Wholesale</h3>
              <p>Specialized volume pricing for real estate developers, interior designers, and distributors.</p>
              <a className="card-link" href="mailto:trade@casinox.com">
                trade@casinox.com <span>→</span>
              </a>
            </article>

            <article className="contact-card">
              <span className="card-kicker">Headquarters</span>
              <h3>Studio &amp; Showroom</h3>
              <p>
                Casinox Design Atelier, Suite 400<br />
                Metro Tower, Business District
              </p>
              <span style={{ fontSize: '13px', color: '#777' }}>Hours: Monday – Friday, 09:00 – 18:00</span>
            </article>
          </div>

          <div className="contact-form-panel reveal reveal-delay">
            <h2>Send a Message</h2>
            <p className="form-desc">Complete the details below and our team will get back to you promptly.</p>

            {!formSubmitted ? (
              <form id="contact-form" onSubmit={handleSubmit}>
                <div className="form-two-col">
                  <div className="form-field-group">
                    <label htmlFor="contact-first-name">First name *</label>
                    <input
                      id="contact-first-name"
                      name="firstName"
                      type="text"
                      placeholder="Jane"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field-group">
                    <label htmlFor="contact-last-name">Last name *</label>
                    <input
                      id="contact-last-name"
                      name="lastName"
                      type="text"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-two-col">
                  <div className="form-field-group">
                    <label htmlFor="contact-email">Email address *</label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      placeholder="jane.doe@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-field-group">
                    <label htmlFor="contact-phone">Phone number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-field-group">
                  <label htmlFor="contact-subject">Inquiry type *</label>
                  <select
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="order">Order, Shipping &amp; Payment Support</option>
                    <option value="launch">Purchase &amp; Product Pricing</option>
                    <option value="wholesale">Wholesale &amp; Retail Dealership</option>
                    <option value="architecture">Architectural &amp; Interior Design Projects</option>
                    <option value="press">Press &amp; Media Requests</option>
                    <option value="general">Other Inquiries</option>
                  </select>
                </div>

                <div className="form-field-group">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="How can we assist you with Casinox products?"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button className="button button-light button-full" type="submit">
                  Submit inquiry <span>→</span>
                </button>
              </form>
            ) : (
              <div className="contact-form-feedback">
                <span>✓</span>
                <h3>Inquiry Received.</h3>
                <p>
                  Thank you for contacting Casinox. A client advisor has been assigned to your request
                  and will follow up shortly.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-label reveal">
          <span>02</span>
          <p>Direct Support</p>
        </div>
        <div className="faq-layout">
          <div className="faq-intro reveal">
            <h2>Frequently Asked<br />Support Questions.</h2>
            <p>Immediate answers to common logistical and service inquiries.</p>
          </div>
          <div className="faq-list reveal reveal-delay">
            {[
              {
                q: 'How quickly can I expect a response?',
                a: 'Our concierge team responds to all inquiries within 4 business hours during standard operating days (Monday through Friday).',
              },
              {
                q: 'Do you offer custom wholesale quantities for real estate developments?',
                a: 'Yes. We partner with architects, interior consultants, and residential builders to supply custom batches with scheduled phased site deliveries.',
              },
              {
                q: 'Where can I inspect the Casinox stand in person?',
                a: 'In-person showroom demonstrations can be arranged by appointment at our design studio. Please submit a request above with your preferred date and time.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                open={openFaq === idx}
                onClick={(e) => {
                  e.preventDefault();
                  toggleFaq(idx);
                }}
              >
                <summary>
                  {faq.q}
                  <span>{openFaq === idx ? '−' : '+'}</span>
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="launch-cta section-pad">
        <div className="launch-orbit" aria-hidden="true"></div>
        <p className="eyebrow eyebrow-light reveal">
          <span></span>Direct Purchase
        </p>
        <h2 className="reveal">
          Experience Casinox<br />
          <em>in your home.</em>
        </h2>
        <p className="reveal">Order the Casinox 3-Tier Luxury Stand today with secure Razorpay checkout.</p>
        <button
          className="button button-light reveal"
          type="button"
          onClick={() => openCheckout(1)}
        >
          Buy Now — ₹4,499 <span>→</span>
        </button>
      </section>
    </main>
  );
}
