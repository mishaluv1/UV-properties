import { useState, useEffect } from 'react';
import { useToast } from './hooks/useToast';
import { navLinks } from './data/data';
import Preloader from './components/Preloader';
import Toast from './components/Toast';
import BackToTop from './components/BackToTop';
import Header from './components/Header';
import Hero from './components/Hero';
import MobileNav from './components/MobileNav';
import Partners from './components/Partners';
import Properties from './components/Properties';
import About from './components/About';
import Stats from './components/Stats';
import Agents from './components/Agents';
import Testimonials from './components/Testimonials';
import Blog from './components/Blog';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import QuickViewModal from './components/QuickViewModal';
import './App.css';

function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickViewProperty, setQuickViewProperty] = useState(null);
  const { toast, showToast } = useToast();
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (typeof window.AOS !== 'undefined') {
      window.AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-out-expo',
        offset: 60,
        disable: 'mobile',
      });
    }

    const sectionIds = navLinks.map((l) => l.href.substring(1));
    const handleScroll = () => {
      let current = 'home';
      const offset = 120;
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.pageYOffset >= el.offsetTop - offset) {
          current = id;
        }
      });
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openMobileNav = () => setMobileNavOpen(true);
  const closeMobileNav = () => setMobileNavOpen(false);
  const openQuickView = (property) => setQuickViewProperty(property);
  const closeQuickView = () => setQuickViewProperty(null);

  return (
    <>
      <Preloader />
      <Toast toast={toast} />
      <BackToTop />

      <Header activeSection={activeSection} onMobileOpen={openMobileNav} />
      <MobileNav isOpen={mobileNavOpen} onClose={closeMobileNav} />

      <main>
        <Hero />
        <Partners />
        <Properties onQuickView={openQuickView} showToast={showToast} />
        <About />
        <Stats />
        <Agents />
        <Testimonials />
        <Blog />
        <Newsletter showToast={showToast} />
      </main>

      <Footer />
      <QuickViewModal property={quickViewProperty} onClose={closeQuickView} />
    </>
  );
}

export default App;
