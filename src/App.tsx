import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Advantages from './components/Advantages';
import Services from './components/Services';
import Inventory from './components/Inventory';
import Pricing from './components/Pricing';
import AreaLayanan from './components/AreaLayanan';
import Steps from './components/Steps';
import Portfolio from './components/Portfolio';
import FAQ from './components/FAQ';
import BookingForm from './components/BookingForm';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  const [cartQuantities, setCartQuantities] = useState<Record<string, number> | undefined>(undefined);
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>(undefined);
  const [selectedUnit, setSelectedUnit] = useState<'Hari' | 'Minggu' | 'Bulan' | undefined>(undefined);

  const handleAddItemsToCart = (items: Record<string, number>) => {
    setCartQuantities(items);
  };

  const handleSelectPricePackage = (pkgName: string, unit: 'Hari' | 'Minggu' | 'Bulan') => {
    setSelectedPackage(pkgName);
    setSelectedUnit(unit);
  };

  return (
    <div id="landing-page-root" className="min-h-screen flex flex-col justify-between overflow-x-hidden antialiased bg-brand-dark selection:bg-brand-orange selection:text-white">
      {/* Dynamic Header / Nav bar */}
      <Header />

      {/* Main layout contents */}
      <main id="landing-main-content">
        {/* Hero Section */}
        <Hero />

        {/* Corporate Advantages Grid */}
        <Advantages />

        {/* Service Offerings */}
        <Services />

        {/* Warehouse Inventory Status Dashboard */}
        <Inventory onAddItemsToCart={handleAddItemsToCart} />

        {/* Pricing Packages & Cost Estimator Calculator */}
        <Pricing onSelectPricePackage={handleSelectPricePackage} />

        {/* Interactive Step-by-step Procedures Timeline */}
        <Steps />

        {/* Service Coverage Areas map list */}
        <AreaLayanan />

        {/* Masonry Project Portfolios Showcase */}
        <Portfolio />

        {/* Structured FAQ accordion */}
        <FAQ />

        {/* Core Checkout Booking Form */}
        <BookingForm
          prefilledQuantities={cartQuantities}
          prefilledPackage={selectedPackage}
          prefilledUnit={selectedUnit}
        />

        {/* Interactive Bottom Banner CTA */}
        <CTA />
      </main>

      {/* Professional Footer */}
      <Footer />
    </div>
  );
}
