import React from 'react';
import HeroSection from '../components/HeroSection';
import Partners from '../components/Partners';
import FeaturesSection from '../components/FeaturesSection';
import FeatureShowcase from '../components/FeatureShowcase';
import EfficiencySection from '../components/EfficiencySection';
import PlatformSection from '../components/PlatformSection';
import EmpowermentSection from '../components/EmpowermentSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

const LandingPage = () => {
    usePageTitle('Home');
    return (
        <>
            <HeroSection />
            <Partners />
            <FeaturesSection />
            <FeatureShowcase />
            <EfficiencySection />
            <PlatformSection />
            <EmpowermentSection />
            <PricingSection />
            <FAQSection />
            <Footer />
        </>
    );
};

export default LandingPage;
