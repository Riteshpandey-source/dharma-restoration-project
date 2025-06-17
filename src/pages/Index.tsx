
import React from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Mission from '../components/Mission';
import ProgramsPreview from '../components/ProgramsPreview';
import TemplesPreview from '../components/TemplesPreview';
import GetInvolved from '../components/GetInvolved';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      <Header />
      <Hero />
      <Mission />
      <ProgramsPreview />
      <TemplesPreview />
      <GetInvolved />
      <Footer />
    </div>
  );
};

export default Index;
