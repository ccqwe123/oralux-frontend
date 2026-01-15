import React, { useState } from 'react';
import VideoModal from './VideoModal';

const HeroSection = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const handleOpenVideo = () => setIsVideoOpen(true);
    const handleCloseVideo = () => setIsVideoOpen(false);
    return (
        <>
            {/* Hero Content with Gradient Background - Full Width */}
            <section className="py-16 md:pt-24 pb-2 cursor-default">
                <div className="w-full px-4">
                    {/* Badge */}
                    <div className="flex justify-center mb-8">
                        <div className="inline-block border border-[#C0C0C0] rounded-full px-4 py-1.5 bg-white/80 backdrop-blur-sm font-normal">
                            <span className="text-sm">Trusted by 1000+ clinic all over the Philippines!</span>
                        </div>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-[64px] text-center !leading-[1.2] text-gray-900 mb-6 font-semibold tracking-[%0] max-w-[300px] md:max-w-[840px] mx-auto">
                        Smart Dentistry Starts with Oralux
                    </h1>

                    {/* Subheading */}
                    <p className="text-center text-[#2E2E2E] text-lg mb-4 max-w-2xl mx-auto font-normal">
                        Simplify your workflow and focus on what matters most, <strong>your patients</strong>.
                    </p>
                    {/* Reviews */}
                    <div className="flex justify-center items-center text-gray-500 text-sm">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, index) => (
                                <svg key={index} className="w-4 h-4 text-gray-400 fill-current" viewBox="0 0 20 20">
                                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                                </svg>
                            ))}
                            <span className="ml-2">1,020+ Reviews</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Hero Image - White Background, Full Width */}
            <section className="hero-gradient bg-white py-0 md:py-12 px-4 relative">
                {/* Top Gradient Overlay */}
                <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-white via-white/50 to-transparent pointer-events-none z-10"></div>


                {/* CTA Button */}
                <div className="flex justify-center py-8">
                    <button
                        onClick={handleOpenVideo}
                        className="bg-primary text-white z-10 px-8 py-3 rounded-full hover:bg-[#066c90] transition flex items-center gap-2 shadow-lg"
                    >
                        Watch How Oralux Works
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="10" strokeWidth="2" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 8l6 4-6 4V8z" />
                        </svg>
                    </button>
                </div>
                <div className="flex justify-center relative z-0">
                    <div className="relative w-full max-w-5xl">
                        <img
                            src="/images/hero.png"
                            alt="Oralux Dashboard Preview"
                            className="w-full rounded-lg"
                            draggable={false}
                        />
                    </div>
                </div>

                {/* Bottom Gradient Overlay */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white via-white/50 to-transparent pointer-events-none z-10"></div>
            </section>


            <VideoModal
                isOpen={isVideoOpen}
                onClose={handleCloseVideo}
                videoSrc="/videos/oralux.mp4"
            />
        </>
    );
};

export default HeroSection;
