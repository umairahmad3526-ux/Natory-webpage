import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';
import FloatingLanguageSwitcher from './components/FloatingLanguageSwitcher';

export default function App() {
  const [modalTab, setModalTab] = useState(null);
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const handleOpenModal = (tab) => {
    setSelectedServiceId(null);
    setModalTab(tab);
  };

  const handleSelectService = (service) => {
    setSelectedServiceId(service.id);
    setModalTab('service');
  };

  const handleCloseModal = () => {
    setModalTab(null);
    setSelectedServiceId(null);
  };

  return (
    <LanguageProvider>
      <div className="app-wrapper">
        <TopBar onOpenModal={handleOpenModal} />
        <Navbar
          onOpenModal={handleOpenModal}
          onSelectService={handleSelectService}
        />
        <main>
          <Hero />
          <Services onSelectService={handleSelectService} />
          <WhyChooseUs onOpenModal={handleOpenModal} />
        </main>
        <Footer onOpenModal={handleOpenModal} />
        <InfoModal
          activeTab={modalTab}
          selectedServiceId={selectedServiceId}
          onSelectTab={setModalTab}
          onClose={handleCloseModal}
        />
        <FloatingLanguageSwitcher />
      </div>
    </LanguageProvider>
  );
}
