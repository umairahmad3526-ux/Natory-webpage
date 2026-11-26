import { LanguageProvider } from './context/LanguageContext';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import DocumentSubmission from './components/DocumentSubmission';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <LanguageProvider>
      <div className="app-wrapper">
        <TopBar />
        <Navbar />
        <main>
          <Hero />
          <Services />
          <DocumentSubmission />
          <WhyChooseUs />
          <Testimonials />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
