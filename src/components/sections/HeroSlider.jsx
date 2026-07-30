import React, { useState, useEffect } from 'react';
import hero1 from '../../assets/images/hero-slide-1.jpg';
import hero2 from '../../assets/images/hero-slide-2.jpg';
import hero3 from '../../assets/images/hero-slide-3.jpg';

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [hero1, hero2, hero3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <header className="relative min-h-[870px] flex items-center overflow-hidden" id="home">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0 bg-surface">
        {slides.map((slideImg, index) => (
          <div
            key={index}
            className={`hero-slide w-full h-full bg-cover bg-center ${
              index === currentSlide ? 'active' : ''
            }`}
            style={{ backgroundImage: `url('${slideImg}')` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-surface/95 via-surface/60 to-transparent"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-gutter w-full py-20">
        <div className="max-w-2xl space-y-stack-lg">
          <span className="inline-block bg-primary-container/20 text-primary font-label-md text-label-md px-4 py-1.5 rounded-full font-bold">
            Trust in Every Step
          </span>
          <h1 className="font-headline-display text-headline-display text-on-surface leading-tight font-extrabold">
            Advanced Healthcare Solutions for a <span className="text-primary">Healthier Life</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl leading-relaxed">
            Experience world-class medical expertise tailored to your individual needs. We combine precision technology with compassionate care for every stage of your life.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#booking"
              className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-lg hover-lift font-bold shadow-lg shadow-primary/20"
            >
              Book an Appointment
            </a>
            <a
              href="#departments"
              className="border border-secondary text-secondary font-label-md text-label-md px-8 py-4 rounded-lg hover:bg-surface-container-low transition-all font-semibold"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
