import React, { useState } from 'react';
import VideoModal from '../components/VideoModal';
import PricingCards from '../components/PricingCards';
import CompareFeatures from '../components/CompareFeatures';
import Partners from '../components/Partners';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';
import { Link } from 'react-router-dom';

const PricingPage = () => {
    usePageTitle('Pricing');
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const handleOpenVideo = () => setIsVideoOpen(true);
    const handleCloseVideo = () => setIsVideoOpen(false);

    return (
        <div className="min-h-screen">
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="text-center mb-16 max-w-4xl mx-auto">
                        <span className="text-[#2E2E2E99] text-xs font-normal uppercase mb-4 block">
                            PLANS & PRICING
                        </span>
                        <h1 className="text-4xl md:text-[64px] font-semibold text-[#2E2E2E] mb-6 md:leading-[64px] tracking-[0%]">
                            Affordable pricing<br />made for you
                        </h1>
                        <p className="text-[#2E2E2E] mb-8 text-lg max-w-4xl mx-auto">
                            Pay only for what you need. Choose a plan that fits your clinic today and scale effortlessly as you grow.
                        </p>

                        {/* Rating */}
                        <div className="flex justify-center items-center gap-2 mb-8">
                            <div className="flex text-[#e75757] gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4 text-[#979797]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-[#979797] text-sm font-normal">1,020+ Reviews</span>
                        </div>

                        <button onClick={() => document.getElementById('compare').scrollIntoView({ behavior: 'smooth' })} className="bg-[#0780AA] text-white px-8 py-3 rounded-full font-medium text-lg flex items-center gap-4 hover:bg-[#066c90] transition-colors mx-auto">
                            Compare plan features
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 8L8 15M8 15L15 8M8 15V1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>

                        </button>
                    </div>

                    <PricingCards showPopularBorder={false} />
                </div>
            </section>

            <Partners />

            <section>
                <div className="py-16 md:py-28 bg-[#F8FAFC] text-center px-6 flex-1 flex flex-col justify-center">
                    <div className="max-w-3xl mx-auto">
                        <h2 className="text-2xl md:text-5xl font-semibold text-[#2E2E2E] leading-tight md:leading-[48px] mb-4">
                            Explore Oralux your way: live or on demand!
                        </h2>
                        <p className="text-[#2E2E2E] text-base md:text-lg mb-8 md:mb-10 max-w-[441px] mx-auto">
                            Get a closer look at how Oralux helps streamline your workflow and improve patient care.
                        </p>
                        <div className="flex justify-center flex-col md:flex-row gap-3 md:gap-4">
                            <Link to="/book-demo" className="bg-primary text-white py-3 px-6 rounded-full font-medium flex items-center justify-center gap-2 hover:bg-[#066c90] transition-all text-base md:text-lg">
                                Book a demo
                            </Link>
                            <button
                                onClick={handleOpenVideo}
                                className="bg-transparent border border-primary text-primary px-6 md:px-8 py-3 rounded-full hover:bg-primary hover:text-white transition flex items-center justify-center gap-2 shadow-lg text-base md:text-lg"
                            >
                                Watch How Oralux Works
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10" strokeWidth="2"></circle>
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8l6 4-6 4V8z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <CompareFeatures />

            <Footer />

            <VideoModal
                isOpen={isVideoOpen}
                onClose={handleCloseVideo}
                videoSrc="/videos/oralux.mp4"
            />
        </div>
    );
};

export default PricingPage;
