import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import PageTransition from './components/PageTransition';
import LandingPage from './pages/LandingPage';
import PricingPage from './pages/PricingPage';
import Feature1Page from './pages/Feature1Page';
import Feature2Page from './pages/Feature2Page';
import Feature3Page from './pages/Feature3Page';
import Feature4Page from './pages/Feature4Page';
import ContactUsPage from './pages/ContactUsPage';
import AboutUsPage from './pages/AboutUsPage';
import FaqPage from './pages/FaqPage';
import BookDemoPage from './pages/BookDemoPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import WhyOraluxPage from './pages/WhyOraluxPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="popLayout">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><LandingPage /></PageTransition>} />
        <Route path="/pricing" element={<PageTransition><PricingPage /></PageTransition>} />
        <Route path="/feature1" element={<PageTransition><Feature1Page /></PageTransition>} />
        <Route path="/feature2" element={<PageTransition><Feature2Page /></PageTransition>} />
        <Route path="/feature3" element={<PageTransition><Feature3Page /></PageTransition>} />
        <Route path="/feature4" element={<PageTransition><Feature4Page /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactUsPage /></PageTransition>} />
        <Route path="/about" element={<PageTransition><AboutUsPage /></PageTransition>} />
        <Route path="/faq" element={<PageTransition><FaqPage /></PageTransition>} />
        <Route path="/book-demo" element={<PageTransition><BookDemoPage /></PageTransition>} />
        <Route path="/privacy-policy" element={<PageTransition><PrivacyPolicyPage /></PageTransition>} />
        <Route path="/why-oralux" element={<PageTransition><WhyOraluxPage /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen select-none drag-none">
        <Header />
        <AnimatedRoutes />
      </div>
    </BrowserRouter>
  )
}

export default App
