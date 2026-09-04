import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCheckout } from '../context/CheckoutContext';
import { useReveal } from '../hooks/useReveal';

export default function HomePage() {
  useReveal();
  const { openCheckout } = useCheckout();

  // Gallery state for home product section
  const [galleryImg, setGalleryImg] = useState({
    src: '/assets/casinox-lifestyle.webp',
    alt: 'Casinox drying stand in a contemporary balcony',
  });

  const thumbnails = [
    {
      src: '/assets/casinox-lifestyle.webp',
      alt: 'Casinox drying stand in a contemporary balcony',
    },
    {
      src: '/assets/casinox-hero.webp',
      alt: 'Casinox three-tier stand in a premium interior',
    },
    {
      src: '/assets/casinox-detail.webp',
      alt: 'Close-up of the Casinox stainless-steel frame and wheel',
    },
    {
      src: '/assets/casinox-foldable.webp',
      alt: 'Foldable Casinox drying stand design',
    },
  ];

  // FAQ state
  const [openFaq, setOpenFaq] = useState(null);
  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-glow" aria-hidden="true"></div>
        <div className="hero-copy reveal">
          <p className="eyebrow">
            <span></span>A new standard in everyday living
          </p>
          <h1 id="hero-title">
            Drying,<br />
            <em>redefined.</em>
          </h1>
          <p className="hero-intro">
            A three-tier stainless-steel drying stand engineered to carry more,
            move effortlessly and disappear neatly when the work is done.
          </p>
          <div className="hero-actions">
            <button
              className="button button-light"
              type="button"
              onClick={() => openCheckout(1)}
            >
              Buy Now — ₹4,499 <span>→</span>
            </button>
            <Link className="button button-ghost" to="/product">
              View Specifications
            </Link>
          </div>
          <div className="hero-proof" aria-label="Key product features">
            <div>
              <strong>50 kg</strong>
              <span>Load capacity</span>
            </div>
            <div>
              <strong>58 ft</strong>
              <span>Drying space</span>
            </div>
            <div>
              <strong>360°</strong>
              <span>Locking wheels</span>
            </div>
          </div>
        </div>

        <div className="hero-visual reveal reveal-delay">
          <div className="hero-frame">
            <img
              src="/assets/casinox-hero.webp"
              alt="Casinox three-tier stainless-steel cloth drying stand"
            />
            <span className="frame-index">01 / 05</span>
            <span className="frame-note">Luxury 3-tier stand</span>
          </div>
          <div className="metal-orbit" aria-hidden="true"></div>
          <div className="floating-card floating-card-top">
            <span>Material</span>
            <strong>Stainless steel</strong>
          </div>
          <div className="floating-card floating-card-bottom">
            <span>Footprint</span>
            <strong>Folds in seconds</strong>
          </div>
        </div>
      </section>

      <section className="marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Stainless strength</span>
          <b>✦</b>
          <span>Refined living</span>
          <b>✦</b>
          <span>Effortless utility</span>
          <b>✦</b>
          <span>Stainless strength</span>
          <b>✦</b>
          <span>Refined living</span>
          <b>✦</b>
          <span>Effortless utility</span>
          <b>✦</b>
        </div>
      </section>

      <section className="statement section-pad" id="features">
        <div className="section-label reveal">
          <span>01</span>
          <p>Why Casinox</p>
        </div>
        <div className="statement-grid">
          <h2 className="reveal">
            More room for life.<br />
            <em>Less room for laundry.</em>
          </h2>
          <div className="statement-copy reveal reveal-delay">
            <p>
              Casinox turns an everyday necessity into a considered object—strong
              enough for family-sized loads, refined enough to belong in a modern home.
            </p>
            <Link className="inline-link" to="/about">
              Read our design philosophy <span>→</span>
            </Link>
          </div>
        </div>

        <div className="feature-grid">
          <article className="feature-card reveal">
            <span className="feature-number">01</span>
            <div className="feature-glyph glyph-layers" aria-hidden="true">
              <i></i><i></i><i></i>
            </div>
            <h3>Three tiers. One compact footprint.</h3>
            <p>Generous vertical drying space without taking over your balcony or utility area.</p>
          </article>
          <article className="feature-card reveal reveal-delay">
            <span className="feature-number">02</span>
            <div className="feature-glyph glyph-wheel" aria-hidden="true">
              <i></i>
            </div>
            <h3>Move it, without lifting it.</h3>
            <p>Smooth 360° locking wheels make sun, shade and indoor drying easy to navigate.</p>
          </article>
          <article className="feature-card reveal reveal-delay-2">
            <span className="feature-number">03</span>
            <div className="feature-glyph glyph-fold" aria-hidden="true">
              <i></i><i></i>
            </div>
            <h3>Open wide. Fold away.</h3>
            <p>Independent foldable wings give you flexible capacity and effortless storage.</p>
          </article>
        </div>
      </section>

      <section className="product-section section-pad" id="product">
        <div className="section-label reveal">
          <span>02</span>
          <p>The stand</p>
        </div>
        <div className="product-layout">
          <div className="product-gallery reveal">
            <div className="gallery-stage">
              <img id="gallery-image" src={galleryImg.src} alt={galleryImg.alt} />
              <div className="gallery-chip">Designed for indoor &amp; outdoor living</div>
            </div>
            <div className="gallery-thumbs" aria-label="Product image gallery">
              {thumbnails.map((thumb, idx) => (
                <button
                  key={idx}
                  className={`thumb ${galleryImg.src === thumb.src ? 'active' : ''}`}
                  type="button"
                  onClick={() => setGalleryImg(thumb)}
                >
                  <img src={thumb.src} alt={thumb.alt} />
                </button>
              ))}
            </div>
          </div>

          <div className="product-panel reveal reveal-delay">
            <p className="product-kicker">Casinox Signature Series</p>
            <h2>3-Tier Luxury Stainless-Steel Drying Stand</h2>
            <p className="product-description">
              Strong where it matters, smooth where it moves and beautifully
              proportioned for the way homes live today.
            </p>

            <div className="product-status">
              <div>
                <span>Availability</span>
                <strong style={{ color: '#0b7e3e' }}>
                  <i></i> In Stock (Dispatched in 24h)
                </strong>
              </div>
              <div>
                <span>Special Price</span>
                <strong>
                  ₹4,499{' '}
                  <small style={{ fontSize: '13px', textDecoration: 'line-through', color: '#888', fontWeight: 400 }}>
                    ₹7,999
                  </small>
                </strong>
              </div>
            </div>

            <ul className="product-points">
              <li>
                <span>01</span>
                <p><strong>55 stainless-steel rods</strong> for organised, high-capacity drying.</p>
              </li>
              <li>
                <span>02</span>
                <p><strong>14 dedicated hanger slots</strong> for shirts, dresses and delicate garments.</p>
              </li>
              <li>
                <span>03</span>
                <p><strong>Heavy-duty 50 kg capacity</strong> designed for everyday family loads.</p>
              </li>
              <li>
                <span>04</span>
                <p><strong>Rust-resistant Grade 304</strong> with 5-year anti-corrosion assurance.</p>
              </li>
            </ul>

            <button
              className="button button-solid button-full"
              type="button"
              onClick={() => openCheckout(1)}
            >
              Buy Now with Razorpay (₹4,499) <span>→</span>
            </button>
            <p className="microcopy">Free Express Insured Shipping across India • 7-Day Replacement Guarantee.</p>
          </div>
        </div>
      </section>

      <section className="engineering section-pad" id="engineering">
        <div className="section-label section-label-light reveal">
          <span>03</span>
          <p>Engineered details</p>
        </div>
        <div className="engineering-head">
          <h2 className="reveal">
            Built tall.<br />
            <em>Folds small.</em>
          </h2>
          <p className="reveal reveal-delay">
            Every proportion is designed to create maximum usable drying space,
            while the folding frame keeps storage effortless.
          </p>
        </div>

        <div className="engineering-grid">
          <div className="engineering-image reveal">
            <img src="/assets/casinox-specs.webp" alt="Casinox stand dimensions and bearing capacity" />
            <span>Dimensions shown for product reference</span>
          </div>
          <div className="spec-stack reveal reveal-delay">
            <div className="spec-row">
              <span>Maximum load</span>
              <strong>50 <small>kg</small></strong>
            </div>
            <div className="spec-row">
              <span>Total drying space</span>
              <strong>58 <small>ft</small></strong>
            </div>
            <div className="spec-row">
              <span>Stainless-steel rods</span>
              <strong>55</strong>
            </div>
            <div className="spec-row">
              <span>Hanger positions</span>
              <strong>14</strong>
            </div>
            <div className="spec-row">
              <span>Wheel rotation</span>
              <strong>360<small>°</small></strong>
            </div>
          </div>
        </div>
      </section>

      <section className="lifestyle-banner">
        <img src="/assets/casinox-lifestyle.webp" alt="Casinox stand in a modern balcony setting" />
        <div className="lifestyle-overlay"></div>
        <div className="lifestyle-copy reveal">
          <p className="eyebrow eyebrow-light">
            <span></span>Made for real homes
          </p>
          <h2>
            Sun when you want it.<br />
            <em>Space when you need it.</em>
          </h2>
          <Link className="button button-light" to="/product">
            Explore the Signature Series <span>→</span>
          </Link>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-label reveal">
          <span>04</span>
          <p>Common questions</p>
        </div>
        <div className="faq-layout">
          <div className="faq-intro reveal">
            <h2>Everything you<br />need to know.</h2>
            <p>Clear answers for a considered purchase.</p>
          </div>
          <div className="faq-list reveal reveal-delay">
            {[
              {
                q: 'Is the Casinox stand suitable for balconies?',
                a: 'Yes. Its vertical design, foldable wings and locking wheels make it ideal for balconies, utility areas and indoor spaces.',
              },
              {
                q: 'How much weight can it carry?',
                a: 'The heavy-duty frame is designed for loads up to 50 kg when weight is distributed evenly across the tiers.',
              },
              {
                q: 'Can the stand be folded for storage?',
                a: 'Yes. The wings fold inward to create a compact footprint when the stand is not in use.',
              },
              {
                q: 'Does it move while fully loaded?',
                a: 'The 360° castor wheels allow smooth movement, while the locking mechanism helps keep the stand securely in place.',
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
          Make room for<br />
          <em>better living.</em>
        </h2>
        <p className="reveal">Experience unmatched durability. Order your Casinox 3-Tier Stand today with Razorpay.</p>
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
