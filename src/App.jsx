import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import LandingHero from './components/LandingHero';
import ProductSection from './components/ProductSection';
import AboutShowcase from './components/AboutShowcase';
import ContactFooter from './components/ContactFooter';
import ProductModal from './components/ProductModal';
import EnquiryModal from './components/EnquiryModal';
import { resolveRoute, applySeoForRoute } from './data/seo';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState(null);
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? resolveRoute(window.location.pathname) : resolveRoute('/')
  );

  useEffect(() => {
    applySeoForRoute(route);
  }, [route]);

  useEffect(() => {
    const scrollToSection = (sectionId) => {
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };

    if (route.sectionId) {
      const timer = setTimeout(() => scrollToSection(route.sectionId), 60);
      return () => clearTimeout(timer);
    }
  }, [route.path, route.sectionId]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path) => {
    const nextRoute = resolveRoute(path);
    if (typeof window !== 'undefined' && window.location.pathname !== nextRoute.path) {
      window.history.pushState({}, '', nextRoute.path);
    }
    setRoute(nextRoute);
    if (!nextRoute.sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(nextRoute.sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenEnquiryModal = (product = null) => {
    setEnquiryProduct(product);
    setIsEnquiryModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      {/* Navigation */}
      <Navbar
        onOpenEnquiryModal={() => handleOpenEnquiryModal(null)}
        onNavigate={navigate}
      />

      <main>
        {/* Hero Section with floating objects animation */}
        <LandingHero
          onOpenEnquiryModal={() => handleOpenEnquiryModal(null)}
          onExploreProducts={() => navigate('/products')}
        />

        {/* Product Catalog */}
        <ProductSection
          onOpenEnquiryModal={handleOpenEnquiryModal}
          activeProductId={route.type === 'product' ? route.product.id : null}
          onSelectProduct={(product) => navigate(`/products/${product.id}`)}
          onCloseProduct={() => navigate('/products')}
        />

        {/* About Us with video */}
        <AboutShowcase />
      </main>

      {/* Footer */}
      <ContactFooter
        onOpenEnquiryModal={() => handleOpenEnquiryModal(null)}
        onNavigate={navigate}
      />

      {/* Product Image Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      {/* Enquiry Form Modal */}
      <EnquiryModal
        isOpen={isEnquiryModalOpen}
        onClose={() => setIsEnquiryModalOpen(false)}
        defaultProduct={enquiryProduct}
      />
    </div>
  );
}
