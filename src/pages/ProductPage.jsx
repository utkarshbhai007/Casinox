import React, { useState } from 'react';
import { useCheckout } from '../context/CheckoutContext';
import { useReveal } from '../hooks/useReveal';

export default function ProductPage() {
  useReveal();
  const { openCheckout } = useCheckout();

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
      <section className="page-hero" aria-labelledby="product-page-title">
        <div className="page-hero-inner reveal">
          <p className="eyebrow eyebrow-light">
            <span></span>Casinox Signature Series
          </p>
          <h1 id="product-page-title">
            The 3-Tier Stand.<br />
            <em>Form Meets Pure Utility.</em>
          </h1>
          <p className="page-hero-copy">
            Engineered from solid grade-304 stainless steel to carry massive family loads,
            glide silently with 360° locking wheels, and fold completely flat when not in use.
          </p>
          <div className="page-hero-meta" aria-label="Stand specifications">
            <div>
              <strong>50 kg</strong>
              <span>Load Capacity</span>
            </div>
            <div>
              <strong>58 ft</strong>
              <span>Total Drying Space</span>
            </div>
            <div>
              <strong>55</strong>
              <span>Stainless Steel Rods</span>
            </div>
            <div>
              <strong>14</strong>
              <span>Hanger Positions</span>
            </div>
          </div>
        </div>
      </section>

      <section className="product-hero-wrap">
        <div className="product-hero-grid">
          <div className="product-gallery reveal">
            <div className="gallery-stage">
              <img id="gallery-image" src={galleryImg.src} alt={galleryImg.alt} />
              <div className="gallery-chip">Grade 304 Stainless Steel</div>
            </div>
            <div className="gallery-thumbs" aria-label="Product image angles">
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
            <div className="product-badges">
              <span className="badge badge-highlight">● In Stock (Batch 01)</span>
              <span className="badge">Dispatched within 24h</span>
              <span className="badge">Free Delivery</span>
            </div>
            <h2>3-Tier Luxury Stainless-Steel Stand</h2>
            <p className="product-description">
              A considered architectural response to domestic laundry. Built without plastic joints
              or lightweight wire mesh, offering unmatched structural resilience for discerning homes.
            </p>

            <div className="product-pricing-card">
              <div>
                <span>Stock Status</span>
                <strong style={{ color: '#0b7e3e' }}>In Stock — Ready to Ship</strong>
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
                <p><strong>55 precision stainless-steel rods</strong> designed with smooth radii to prevent fabric creasing.</p>
              </li>
              <li>
                <span>02</span>
                <p><strong>14 dedicated garment hanger points</strong> ideal for shirts, evening wear, and delicates.</p>
              </li>
              <li>
                <span>03</span>
                <p><strong>360° silent nylon-core castor wheels</strong> with individual foot-activated locks.</p>
              </li>
              <li>
                <span>04</span>
                <p><strong>Independent folding tiers</strong> allow half-load drying against walls or full capacity expansion.</p>
              </li>
            </ul>

            <button
              className="button button-solid button-full"
              type="button"
              onClick={() => openCheckout(1)}
            >
              Buy Now with Razorpay (₹4,499) <span>→</span>
            </button>
            <p className="microcopy">Free Express Insured Shipping across India • 5-Year Anti-Rust Warranty • 7-Day Replacement.</p>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-label reveal">
          <span>01</span>
          <p>Wing Configurations</p>
        </div>
        <div className="statement-grid">
          <h2 className="reveal">
            Three modes.<br />
            <em>Infinite adaptability.</em>
          </h2>
          <div className="statement-copy reveal reveal-delay">
            <p>
              Whether dealing with whole-family linen loads, compact balcony spaces, or post-laundry
              storage, Casinox reconfigures smoothly in seconds.
            </p>
          </div>
        </div>

        <div className="modes-grid">
          <article className="mode-card reveal">
            <span className="mode-tag">Mode 01</span>
            <h3>Full Capacity</h3>
            <p>
              Both wings deployed across all 3 tiers. Offers the full 58 linear feet of drying space
              and 50 kg capacity for heavy bed linens, towels, and family washes.
            </p>
          </article>
          <article className="mode-card reveal reveal-delay">
            <span className="mode-tag">Mode 02</span>
            <h3>Balcony Half-Wing</h3>
            <p>
              Fold one side down to place the stand flush against a wall or balcony balustrade,
              preserving precious floor passage without sacrificing stability.
            </p>
          </article>
          <article className="mode-card reveal reveal-delay-2">
            <span className="mode-tag">Mode 03</span>
            <h3>Flat Wall Storage</h3>
            <p>
              Wings collapse completely inward to an ultra-thin 12 cm profile, sliding effortlessly
              behind doors, into utility closets, or between appliances.
            </p>
          </article>
        </div>
      </section>

      <section className="engineering section-pad">
        <div className="section-label section-label-light reveal">
          <span>02</span>
          <p>Technical Blueprint</p>
        </div>
        <div className="engineering-head">
          <h2 className="reveal">
            Specifications &amp;<br />
            <em>Dimensions.</em>
          </h2>
          <p className="reveal reveal-delay">
            Every millimeter is measured to maximize internal air circulation and clothes separation.
          </p>
        </div>

        <div className="engineering-grid">
          <div className="engineering-image reveal">
            <img src="/assets/casinox-specs.webp" alt="Casinox stand technical dimensions blueprint" />
            <span>Structural dimension reference</span>
          </div>

          <div className="spec-table-wrap reveal reveal-delay">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>Casinox Standard</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Material Formulation</td>
                  <td>Premium Austenitic Stainless Steel (Grade 304)</td>
                </tr>
                <tr>
                  <td>Max Distributed Load</td>
                  <td>50 kg (Independently certified)</td>
                </tr>
                <tr>
                  <td>Total Drying Length</td>
                  <td>58 linear feet (17.6 meters)</td>
                </tr>
                <tr>
                  <td>Stainless Rod Count</td>
                  <td>55 solid welded bars</td>
                </tr>
                <tr>
                  <td>Dedicated Hanger Slots</td>
                  <td>14 side garment brackets</td>
                </tr>
                <tr>
                  <td>Mobility System</td>
                  <td>4 x 360° silent castors with dual brake locks</td>
                </tr>
                <tr>
                  <td>Folded Depth</td>
                  <td>12 cm (Flat compact storage)</td>
                </tr>
                <tr>
                  <td>Corrosion Immunity</td>
                  <td>Tested for humid indoor and high-salinity outdoor air</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-label reveal">
          <span>03</span>
          <p>Unboxing</p>
        </div>
        <div className="statement-grid">
          <h2 className="reveal">
            What arrives<br />
            <em>in the package.</em>
          </h2>
          <div className="statement-copy reveal reveal-delay">
            <p>Pre-assembled core components designed for tool-less setup in under five minutes.</p>
          </div>
        </div>

        <div className="in-box-grid">
          <div className="in-box-card reveal">
            <span>Item 01</span>
            <h4>Core Frame</h4>
            <p>Pre-aligned 3-tier stainless-steel structural mast with fold-assist hinges.</p>
          </div>
          <div className="in-box-card reveal reveal-delay">
            <span>Item 02</span>
            <h4>6 x Wing Tiers</h4>
            <p>Independently adjustable stainless drying wings with quick-click locks.</p>
          </div>
          <div className="in-box-card reveal reveal-delay-2">
            <span>Item 03</span>
            <h4>4 x Castor Wheels</h4>
            <p>Heavy-duty smooth-gliding wheels with integrated foot brakes.</p>
          </div>
          <div className="in-box-card reveal reveal-delay-3">
            <span>Item 04</span>
            <h4>Certificate &amp; Guide</h4>
            <p>Authenticity register card, care cloth, and lifetime guarantee guide.</p>
          </div>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-label reveal">
          <span>04</span>
          <p>Product FAQs</p>
        </div>
        <div className="faq-layout">
          <div className="faq-intro reveal">
            <h2>Frequently Asked<br />Questions.</h2>
            <p>Key information regarding setup, materials, and delivery.</p>
          </div>
          <div className="faq-list reveal reveal-delay">
            {[
              {
                q: 'Will the stand rust if kept outside in the rain?',
                a: 'No. Casinox is constructed from genuine grade-304 stainless steel with superior chromium and nickel content that naturally resists oxidation, moisture, and outdoor weathering.',
              },
              {
                q: 'Does it require tools to assemble?',
                a: 'No specialized tools are required. The main frame arrives pre-configured; attaching the castor wheels and snapping the wing brackets takes less than five minutes.',
              },
              {
                q: 'Can it hold wet heavy blankets and duvets?',
                a: 'Yes. The stand is certified for up to 50 kg of distributed weight. When folding down upper tiers, you can drape king-size comforters and heavy quilts with complete stability.',
              },
              {
                q: 'How easily does it move on carpet or tiles?',
                a: 'The 360° castor wheels feature ball-bearing rotation and non-marking tread, allowing smooth transitions across floor tiles, hardwood, and low-pile carpets.',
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
          Secure your<br />
          <em>Casinox Stand.</em>
        </h2>
        <p className="reveal">Experience pure utility and craftsmanship. Order your Casinox 3-Tier Stand today.</p>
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
