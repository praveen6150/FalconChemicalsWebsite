import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ClientDashboard } from './components/ClientDashboard';
import { ProductCatalog } from './components/ProductCatalog';
import { CompanyOverview } from './components/CompanyOverview';
import { Footer } from './components/Footer';
import { SDSViewerModal } from './components/SDSViewerModal';
import { QuoteModal } from './components/QuoteModal';
import { RegisterPage } from './components/RegisterPage';
import { AdminDashboard } from './components/AdminDashboard';
import { BackgroundAudioPlayer } from './components/BackgroundAudioPlayer';

function MainApp() {
  const [sdsModalOpen, setSdsModalOpen] = useState(false);
  const [selectedCasForSds, setSelectedCasForSds] = useState<string | undefined>(undefined);
  
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedProductForQuote, setSelectedProductForQuote] = useState<string | undefined>(undefined);

  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);

  const handleOpenSdsModal = (casNumber?: string) => {
    setSelectedCasForSds(casNumber);
    setSdsModalOpen(true);
  };

  const handleOpenQuoteModal = (productName?: string) => {
    setSelectedProductForQuote(productName);
    setQuoteModalOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Header Bar */}
      <Header
        onOpenSdsModal={() => handleOpenSdsModal()}
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenRegisterModal={() => setRegisterModalOpen(true)}
        onOpenAdminDashboard={() => setAdminDashboardOpen(true)}
        onNavigate={scrollToSection}
      />

      {/* Main Content Area */}
      <main>
        {/* 1. Hero Section with Prominent Embedded Hero Login Card */}
        <HeroSection
          onNavigate={scrollToSection}
          onOpenSdsModal={() => handleOpenSdsModal()}
        />

        {/* 2. Client Portal / Dashboard View */}
        <ClientDashboard
          onOpenQuoteModal={() => handleOpenQuoteModal()}
          onOpenSdsModal={() => handleOpenSdsModal()}
        />

        {/* 3. Specialty Chemical Product Catalog */}
        <ProductCatalog
          onOpenSdsModal={handleOpenSdsModal}
          onOpenQuoteModal={handleOpenQuoteModal}
        />

        {/* 4. Company Infrastructure & Logistics Overview */}
        <CompanyOverview />
      </main>

      {/* Footer */}
      <Footer
        onOpenSdsModal={() => handleOpenSdsModal()}
        onNavigate={scrollToSection}
      />

      {/* Background Audio Player Floating Widget */}
      <BackgroundAudioPlayer />

      {/* Modals */}
      <SDSViewerModal
        isOpen={sdsModalOpen}
        onClose={() => setSdsModalOpen(false)}
        selectedCasNumber={selectedCasForSds}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        prefillProductName={selectedProductForQuote}
      />

      <RegisterPage
        isOpen={registerModalOpen}
        onClose={() => setRegisterModalOpen(false)}
        onSuccess={() => setRegisterModalOpen(false)}
      />

      <AdminDashboard
        isOpen={adminDashboardOpen}
        onClose={() => setAdminDashboardOpen(false)}
      />

    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
