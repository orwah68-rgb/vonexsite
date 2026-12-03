import React from 'react';
import About from '../components/About';
import ServiceArea from '../components/ServiceArea';
import Testimonials from '../components/Testimonials';
import CtaBand from '../components/CtaBand';

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <About />
      <ServiceArea />
      <Testimonials />
      <CtaBand title="Let's Talk About Your Office" />
    </div>
  );
}