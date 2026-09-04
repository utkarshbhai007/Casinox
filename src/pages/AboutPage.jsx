import React from 'react';
import { Link } from 'react-router-dom';
import { useCheckout } from '../context/CheckoutContext';
import { useReveal } from '../hooks/useReveal';

export default function AboutPage() {
  useReveal();
  const { openCheckout } = useCheckout();

  return (
    <main id="main">
      <section className="page-hero" aria-labelledby="about-title">
        <div className="page-hero-inner reveal">
          <p className="eyebrow eyebrow-light">
            <span></span>Our Story &amp; Philosophy
          </p>
          <h1 id="about-title">
            Crafted for Longevity.<br />
            <em>Built Without Compromise.</em>
          </h1>
          <p className="page-hero-copy">
            Casinox was founded on a singular conviction: everyday utility objects should
            possess the same architectural precision, enduring strength, and refined beauty
            as the modern spaces they inhabit.
          </p>
          <div className="page-hero-meta" aria-label="Key brand metrics">
            <div>
              <strong>SS 304</strong>
              <span>Austenitic Alloy</span>
            </div>
            <div>
              <strong>50 kg</strong>
              <span>Load Certified</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Zero Disposable Plastic</span>
            </div>
            <div>
              <strong>360°</strong>
              <span>Silent Precision Castors</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="section-label reveal">
          <span>01</span>
          <p>The Origin</p>
        </div>
        <div className="editorial-story">
          <div className="editorial-lead reveal">
            “Why should one of the most frequently used objects in the home be the most disposable and fragile?”
          </div>
          <div className="editorial-body reveal reveal-delay">
            <p>
              For decades, domestic drying racks have been treated as cheap consumables—flimsy
              powder-coated wires that chip, rattle under the weight of wet linen, and inevitably
              succumb to rust within seasons.
            </p>
            <p>
              We approached the problem not as domestic manufacturers, but as structural designers.
              By replacing thin hollow stampings with heavy-gauge austenitic stainless steel and
              integrating precision ball-bearing castors, Casinox elevates laundry utility into an enduring
              modern fixture.
            </p>
            <p>
              Every contour, hinge joint, and weld seam is meticulously finished to ensure effortless
              folding and absolute resistance to humid balconies, coastal sea air, and heavy family loads.
            </p>
          </div>
        </div>

        <div className="values-grid">
          <article className="value-card reveal">
            <span className="value-num">01 / PILLAR</span>
            <h3>Architectural Minimalism</h3>
            <p>
              Designed to look composed even when fully open in a sunlit living space or balcony,
              folding flush in seconds when work is completed.
            </p>
          </article>
          <article className="value-card reveal reveal-delay">
            <span className="value-num">02 / PILLAR</span>
            <h3>Metallurgical Integrity</h3>
            <p>
              Crafted from premium stainless steel with superior chromium-nickel composition to eliminate
              rusting, flaking, or corrosion over years of continuous exposure.
            </p>
          </article>
          <article className="value-card reveal reveal-delay-2">
            <span className="value-num">03 / PILLAR</span>
            <h3>Smooth Ergonomic Utility</h3>
            <p>
              Glides smoothly across hardwood, Italian marble, and balcony tile alike with whisper-quiet,
              floor-protective 360° locking wheel mechanisms.
            </p>
          </article>
        </div>
      </section>

      <section className="engineering section-pad">
        <div className="section-label section-label-light reveal">
          <span>02</span>
          <p>Craft &amp; Metallurgy</p>
        </div>
        <div className="engineering-head">
          <h2 className="reveal">
            Built to withstand.<br />
            <em>Engineered to endure.</em>
          </h2>
          <p className="reveal reveal-delay">
            Our material selection process subjects every grade of steel to accelerated salt-spray
            and high-stress fatigue tests to ensure unmatched performance.
          </p>
        </div>

        <div className="engineering-grid">
          <div className="engineering-image reveal">
            <img src="/assets/casinox-detail.webp" alt="Close up view of Casinox stainless steel joint and wheel assembly" />
            <span>Precision-machined joint and wheel hub detail</span>
          </div>
          <div className="spec-stack reveal reveal-delay">
            <div className="spec-row">
              <span>Alloy formulation</span>
              <strong>Grade 304</strong>
            </div>
            <div className="spec-row">
              <span>Rod finishing</span>
              <strong>Hand-Polished</strong>
            </div>
            <div className="spec-row">
              <span>Load distribution</span>
              <strong>Uniform 50 kg</strong>
            </div>
            <div className="spec-row">
              <span>Castor bearings</span>
              <strong>Sealed Steel</strong>
            </div>
            <div className="spec-row">
              <span>Corrosion rating</span>
              <strong>All-Weather</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-highlight reveal">
        <blockquote>
          “True luxury is not ornament. True luxury is an object that works flawlessly every single morning for a decade.”
        </blockquote>
        <cite>Casinox Engineering Principles</cite>
      </section>

      <section className="lifestyle-banner">
        <img src="/assets/casinox-lifestyle.webp" alt="Casinox stand in contemporary home setting" />
        <div className="lifestyle-overlay"></div>
        <div className="lifestyle-copy reveal">
          <p className="eyebrow eyebrow-light">
            <span></span>Explore the Collection
          </p>
          <h2>
            Discover the Signature Stand.<br />
            <em>Redefine your routine.</em>
          </h2>
          <Link className="button button-light" to="/product">
            View product specifications <span>→</span>
          </Link>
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
        <p className="reveal">Built to last a lifetime. Order the Signature 3-Tier Stand today with Razorpay.</p>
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
