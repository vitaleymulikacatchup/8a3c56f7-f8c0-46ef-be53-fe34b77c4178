import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import CaseStudies from './components/CaseStudies';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CookieModal from './components/CookieModal';
import MobileMenu from './components/MobileMenu';

function App() {
  const [showCookieModal, setShowCookieModal] = useState(true);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem('cookieAccepted');
    if (cookieAccepted) {
      setShowCookieModal(false);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem('cookieAccepted', 'true');
    setShowCookieModal(false);
  };

  const handleDenyCookies = () => {
    setShowCookieModal(false);
  };

  return (
    <div className="App">
      <Header 
        showMobileMenu={showMobileMenu}
        setShowMobileMenu={setShowMobileMenu}
      />
      
      <main>
        <Hero />
        <Stats />
        <Services />
        <CaseStudies />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      
      <Footer />
      
      {showCookieModal && (
        <CookieModal 
          onAccept={handleAcceptCookies}
          onDeny={handleDenyCookies}
        />
      )}
      
      {showMobileMenu && (
        <MobileMenu 
          onClose={() => setShowMobileMenu(false)}
        />
      )}
    </div>
  );
}

export default App;