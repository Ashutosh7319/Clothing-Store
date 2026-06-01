import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

const SLIDES = [
  {
    category: 'T-Shirts',
    title: 'Essential Tees',
    description: 'Minimal. Bold. Designed for everyday confidence.',
    image: 'images/slidenew.png',
  },
  {
    category: 'Shoes',
    title: 'Move With Power',
    description: 'Performance, precision, and unmatched style.',
    image: 'images/shoes.png',
  },
  {
    category: 'Pants',
    title: 'Built For Motion',
    description: 'Crafted for movement. Styled for presence.',
    image: 'images/slide3new.png',
  },
];

const Hero = () => {
  const { setCurrentPage } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoPlayRef = useRef(null);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  const startAutoPlay = () => {
    autoPlayRef.current = setInterval(nextSlide, 5000);
  };

  const stopAutoPlay = () => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  const handleDotClick = (index) => {
    stopAutoPlay();
    setCurrentSlide(index);
    startAutoPlay();
  };

  return (
    <section
      className="hero"
      id="home"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
        >
          <div className="hero-content">
            <span className="hero-category">{slide.category}</span>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button onClick={() => setCurrentPage('collection')} className="btn">
                See All Collections
              </button>
              <a href="#clothes" className="btn" style={{ background: 'transparent', border: '1px solid var(--border)', color: 'var(--text)' }}>
                Explore Shop
              </a>
            </div>
          </div>

          <div className="hero-image">
            <div className="glow"></div>
            <img src={slide.image} alt={slide.title} />
          </div>
        </div>
      ))}

      <div className="hero-pagination">
        {SLIDES.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>
    </section>
  );
};

export default Hero;
