import { useState } from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Footer from './components/Footer';
import InfoModal from './components/InfoModal';

export default function App() {
  const [modalTab, setModalTab] = useState(null);
  const [selectedService, setSelectedService] = useState(null);

  const handleOpenModal = (tab) => {
    setSelectedService(null);
    setModalTab(tab);
  };

  const handleSelectService = (service) => {
    setSelectedService(service);
    setModalTab('service');
  };

  const handleCloseModal = () => {
    setModalTab(null);
    setSelectedService(null);
  };

  return (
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
        selectedService={selectedService}
        onSelectTab={setModalTab}
        onClose={handleCloseModal}
      />
    </div>
  );
}
