import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AnimatePresence, motion } from 'framer-motion';

// Components
import Header from './components/Header';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';
import ArtsPage from './pages/ArtsPage';
import EnterprisesPage from './pages/EnterprisesPage';

// Animation configurations
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.4, ease: [0.43, 0.13, 0.23, 0.96] }
  }
};

/**
 * SEO Component (React 19 Native Metadata)
 */
const MetaTags = ({ title, description, keywords, path = "" }) => {
  const canonicalUrl = `https://ripra.co${path}`;
  
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content="index, follow" />
      
      {/* Open Graph / Facebook */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content="website" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      
      {/* Canonical */}
      <link rel="canonical" href={canonicalUrl} />
    </>
  );
};

/**
 * Main App Component
 */
function AppContent() {
  const location = useLocation();
  
  // SEO configurations for each route
  const seoConfigurations = {
    "/": {
      title: "Ripra - Creative Art & Design Studio | Pune",
      description: "Premier creative studio specializing in visual arts, branding, murals and digital design services in Pune.",
      keywords: "art studio pune, branding design, digital artwork, ripra studio"
    },
    "/about": {
      title: "About Ripra - Our Creative Philosophy",
      description: "Discover Ripra's mission to blend imagination with innovation through transformative visual storytelling.",
      keywords: "about ripra, creative team pune, art studio vision"
    },
    "/work": {
      title: "Our Portfolio - Ripra's Creative Works",
      description: "Explore our collection of branding projects, murals and digital designs that bring ideas to life.",
      keywords: "ripra portfolio, design projects pune, creative works"
    },
    "/artspage": {
      title: "Visual Arts Services - Custom Artworks | Ripra",
      description: "Professional illustration, murals and creative design services tailored to your vision.",
      keywords: "custom artwork pune, illustration services, mural artists"
    },
    "/enterprisespage": {
      title: "Enterprise Design Solutions | Ripra Studio",
      description: "Comprehensive branding and packaging design solutions for businesses in Pune and beyond.",
      keywords: "branding agency pune, packaging design, corporate identity"
    },
    "/contact": {
      title: "Contact Ripra - Creative Studio in Pune",
      description: "Get in touch with our team for collaborative projects and creative consultations.",
      keywords: "contact ripra, art studio pune, design inquiries"
    }
  };

  return (
    <ThemeProvider>
      <div className="app">
        <Header />
        <Navbar />
        <ScrollToTop />
        <WhatsAppButton />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route 
              path="/" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <HomePage />
                  </motion.div>
                </>
              } 
            />
            <Route 
              path="/about" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/about"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <AboutPage />
                  </motion.div>
                </>
              } 
            />
            <Route 
              path="/work" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/work"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <WorkPage />
                  </motion.div>
                </>
              } 
            />
            <Route 
              path="/artspage" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/artspage"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <ArtsPage />
                  </motion.div>
                </>
              } 
            />
            <Route 
              path="/enterprisespage" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/enterprisespage"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <EnterprisesPage />
                  </motion.div>
                </>
              } 
            />
            <Route 
              path="/contact" 
              element={
                <>
                  <MetaTags {...seoConfigurations["/contact"]} />
                  <motion.div
                    variants={pageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                  >
                    <ContactPage />
                  </motion.div>
                </>
              } 
            />
          </Routes>
        </AnimatePresence>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;