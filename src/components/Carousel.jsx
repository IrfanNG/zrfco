import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import slide1 from '../assets/carousel/carousel1.png';
import slide2 from '../assets/carousel/carousel2.png';
import slide3 from '../assets/carousel/carousel3.png';
import './Carousel.css';

const slides = [slide1, slide2, slide3];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const reducedMotion = typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const goTo = (index) => {
    setCurrent((index + slides.length) % slides.length);
  };

  const next = () => setCurrent(c => (c + 1) % slides.length);
  const prev = () => setCurrent(c => (c - 1 + slides.length) % slides.length);

  useEffect(() => {
    if (reducedMotion) return;
    timerRef.current = setInterval(next, 5000);
    return () => clearInterval(timerRef.current);
  }, [reducedMotion]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        clearInterval(timerRef.current);
      } else if (!reducedMotion) {
        timerRef.current = setInterval(next, 5000);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, [reducedMotion]);

  return (
    <section
      className="carousel"
      aria-roledescription="carousel"
      aria-label="Featured promotions"
    >
      <div className="carousel-inner">
      <div className="carousel-viewport">
        {slides.map((src, i) => (
          <div
            key={i}
            className={`carousel-slide ${i === current ? 'active' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${i + 1} of ${slides.length}`}
            aria-hidden={i !== current}
          >
            <img src={src} alt="" />
          </div>
        ))}
      </div>

      <button
        className="carousel-btn carousel-btn-prev"
        onClick={prev}
        aria-label="Previous slide"
        type="button"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        className="carousel-btn carousel-btn-next"
        onClick={next}
        aria-label="Next slide"
        type="button"
      >
        <ChevronRight size={24} />
      </button>

      <div className="carousel-dots" role="tablist" aria-label="Slides">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`carousel-dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            role="tab"
            aria-selected={i === current}
            aria-label={`Go to slide ${i + 1}`}
            type="button"
          />
        ))}
      </div>
      </div>
    </section>
  );
}
