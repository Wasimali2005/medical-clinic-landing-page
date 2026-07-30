import React, { useState, useEffect } from 'react';
import hero1 from '../../assets/images/hero-slide-1.png';
import hero2 from '../../assets/images/hero-slide-2.jpg';
import hero3 from '../../assets/images/hero-slide-3.jpg';

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [hero1, hero2, hero3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <header className="relative min-h-[70vh] lg:min-h-[75vh] max-h-[720px] flex items-center overflow-hidden bg-white" id="home">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0 bg-white">
        {slides.map((slideImg, index) => (
          <div
            key={index}
            className={`hero-slide w-full h-full bg-cover bg-center ${
              index === currentSlide ? 'active' : ''
            }`}
            style={{ backgroundImage: `url('${slideImg}')` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/30"></div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-container-max mx-auto px-4 sm:px-6 md:px-8 w-full py-10 md:py-14">
        <div className="max-w-2xl space-y-5">
          <span className="inline-block bg-primary/10 text-primary font-label-md text-xs sm:text-sm px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider">
            Trust in Every Step
          </span>
          <h1 className="font-headline-display text-3xl sm:text-4xl md:text-5xl text-[#061d32] leading-tight font-extrabold tracking-tight">
            Advanced Healthcare Solutions for a <span className="text-primary">Healthier Life</span>
          </h1>
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-on-surface-variant max-w-xl leading-relaxed">
            Experience world-class medical expertise tailored to your individual needs. We combine precision technology with compassionate care for every stage of your life.
          </p>
          <div className="flex flex-wrap gap-3.5 pt-2">
            <a
              href="#booking"
              className="bg-primary text-on-primary font-label-md text-sm px-7 py-3.5 rounded-lg btn-center-expand btn-center-expand-dark font-bold shadow-md shadow-primary/20"
            >
              Book an Appointment
            </a>
            <a
              href="#departments"
              className="border border-[#4c6078] text-[#4c6078] font-label-md text-sm px-7 py-3.5 rounded-lg btn-center-expand hover:bg-gray-50 font-semibold"
            >
              Our Services
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
