import React from 'react';
import { TopInfoBar } from './components/layout/TopInfoBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSlider } from './components/sections/HeroSlider';
import { AboutUs } from './components/sections/AboutUs';
import { WhyChooseUs } from './components/sections/WhyChooseUs';
import { Departments } from './components/sections/Departments';
import { OurDoctors } from './components/sections/OurDoctors';
import { AppointmentBooking } from './components/sections/AppointmentBooking';
import { Testimonials } from './components/sections/Testimonials';
import { LatestNews } from './components/sections/LatestNews';

export function App() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <TopInfoBar />
      <Navbar />
      <main className="flex-grow">
        <HeroSlider />
        <AboutUs />
        <WhyChooseUs />
        <Departments />
        <OurDoctors />
        <AppointmentBooking />
        <Testimonials />
        <LatestNews />
      </main>
      <Footer />
    </div>
  );
}

export default App;
