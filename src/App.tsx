import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CoreOutcome from './components/CoreOutcome';
import CoreBenefits from './components/CoreBenefits';
import ProblemsAvoid from './components/ProblemsAvoid';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import FeatureOverview from './components/FeatureOverview';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white font-['Inter',sans-serif]">
      <Header />
      <Hero />
      <CoreOutcome />
      <CoreBenefits />
      <ProblemsAvoid />
      <HowItWorks />
      <Pricing />
      <FeatureOverview />
      <Testimonials />
      <About />
      <Footer />
    </div>
  );
}

export default App;