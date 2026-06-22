import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

const HERO_IMAGE_SVG = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
  <defs>
    <linearGradient id="hbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#F5EFE8"/>
      <stop offset="100%" stop-color="#F0EBE3"/>
    </linearGradient>
    <linearGradient id="boxGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F8F6F2"/>
    </linearGradient>
    <linearGradient id="helix" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9A5B2E"/>
      <stop offset="100%" stop-color="#B87A4A"/>
    </linearGradient>
  </defs>

  <!-- Background -->
  <rect width="800" height="600" fill="url(#hbg)"/>

  <!-- Botanical leaf shadows -->
  <g opacity="0.06">
    <path d="M50 100 Q80 50 150 80 Q120 130 50 100Z" fill="#1C120D"/>
    <path d="M720 450 Q750 520 680 550 Q650 480 720 450Z" fill="#1C120D"/>
    <path d="M30 400 Q60 350 100 380 Q70 430 30 400Z" fill="#1C120D"/>
    <path d="M700 80 Q730 40 760 70 Q730 110 700 80Z" fill="#1C120D"/>
  </g>

  <!-- Product box -->
  <rect x="200" y="120" width="340" height="340" rx="16" fill="url(#boxGrad)" stroke="#E8DFD6" stroke-width="1"/>
  <rect x="210" y="130" width="320" height="320" rx="12" fill="none" stroke="#E8DFD6" stroke-width="0.5"/>

  <!-- Box top flap hint -->
  <rect x="220" y="150" width="100" height="4" rx="2" fill="#9A5B2E" opacity="0.15"/>
  <rect x="220" y="165" width="80" height="4" rx="2" fill="#9A5B2E" opacity="0.1"/>

  <!-- Copper ZRFCO logo on box -->
  <text x="370" y="270" text-anchor="middle" font-family="Cormorant Garamond, Georgia, serif" font-size="32" font-weight="700" fill="#9A5B2E" letter-spacing="4">ZRFCO</text>
  <line x1="310" y1="290" x2="430" y2="290" stroke="#9A5B2E" stroke-width="0.5" opacity="0.3"/>

  <!-- DNA helix on right side of box -->
  <g opacity="0.12" transform="translate(440, 140)">
    <path d="M0 20 Q20 10 0 0" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <path d="M0 40 Q20 30 0 20" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <path d="M0 60 Q20 50 0 40" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <path d="M0 80 Q20 70 0 60" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <path d="M0 100 Q20 90 0 80" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <path d="M0 120 Q20 110 0 100" fill="none" stroke="#9A5B2E" stroke-width="2"/>
    <line x1="0" y1="0" x2="0" y2="120" stroke="#9A5B2E" stroke-width="0.5" opacity="0.3"/>
  </g>

  <!-- Small supplement bottle in front -->
  <rect x="480" y="280" width="40" height="70" rx="8" fill="#FFFFFF" stroke="#E8DFD6" stroke-width="0.8"/>
  <rect x="490" y="270" width="20" height="15" rx="3" fill="#9A5B2E" opacity="0.2"/>
  <rect x="487" y="295" width="26" height="4" rx="2" fill="#9A5B2E" opacity="0.08"/>
  <rect x="487" y="310" width="26" height="4" rx="2" fill="#9A5B2E" opacity="0.08"/>
  <rect x="487" y="325" width="26" height="4" rx="2" fill="#9A5B2E" opacity="0.08"/>

  <!-- Small bottle cap -->
  <rect x="494" y="265" width="12" height="8" rx="2" fill="#9A5B2E" opacity="0.3"/>

  <!-- Shadow under product -->
  <ellipse cx="370" cy="475" rx="180" ry="12" fill="#1C120D" opacity="0.06"/>
</svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
})();

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-bg-leaves" aria-hidden="true">
          <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M40 30 Q70 10 110 40 Q80 80 40 30Z" fill="#1C120D" opacity="0.04"/>
            <path d="M160 160 Q180 140 190 170 Q160 190 160 160Z" fill="#1C120D" opacity="0.04"/>
          </svg>
        </div>
        <div className="hero-content-col">
          <h1 className="hero-heading">
            In A Class<br />
            <span className="hero-heading-rest">Of Its Own.</span>
          </h1>
          <p className="hero-paragraph">
            Premium research peptides and supplements for strength, performance and everyday wellness.
          </p>
          <a href="/#products" className="btn btn-primary hero-cta">
            SHOP PRODUCTS
            <ArrowRight size={18} className="btn-arrow" />
          </a>
        </div>
        <div className="hero-visual-col">
          <div className="hero-visual-wrap">
            <img
              src={HERO_IMAGE_SVG}
              alt="ZRFCO Premium Supplement Product"
              className="hero-visual-img"
              loading="eager"
              width="800"
              height="600"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
