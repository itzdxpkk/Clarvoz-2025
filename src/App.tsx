import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Careers from './components/Careers';
import Footer from './components/Footer';
import TermsModal from './components/TermsModal';
import TermsPage from './components/TermsPage';

function App() {
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);
  const [showTermsPage, setShowTermsPage] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('clarvoz-terms-accepted');
    if (!accepted) {
      setShowTermsModal(true);
    } else {
      setHasAcceptedTerms(true);
    }
  }, []);

  const handleAcceptTerms = () => {
    localStorage.setItem('clarvoz-terms-accepted', 'true');
    setShowTermsModal(false);
    setHasAcceptedTerms(true);
  };

  const handleDeclineTerms = () => {
    window.close();
  };

  const handleShowTermsPage = () => {
    setShowTermsPage(true);
  };

  const handleCloseTermsPage = () => {
    setShowTermsPage(false);
  };

  if (showTermsPage) {
    return <TermsPage onClose={handleCloseTermsPage} />;
  }

  return (
    <div className="min-h-screen bg-white">
      {showTermsModal && (
        <TermsModal
          onAccept={handleAcceptTerms}
          onDecline={handleDeclineTerms}
        />
      )}
      
      {hasAcceptedTerms && (
        <>
          <Header onShowTerms={handleShowTermsPage} />
          <Hero />
          <About />
          <Testimonials />
          <Projects />
          <Contact />
          <Careers />
          <Footer onShowTerms={handleShowTermsPage} />
        </>
      )}
    </div>
  );
}

export default App;