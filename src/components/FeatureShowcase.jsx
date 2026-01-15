import React, { useState, useEffect, useRef } from 'react';
import LazyImage from './LazyImage';
import { Link } from 'react-router-dom';

const FeatureShowcase = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const imageRefs = useRef([]);

    const features = [
        {
            title: "Patient Management",
            description: "Unlimited patient records, digital charting, medical history, treatment records, SOA, documents & prescriptions.",
            link: "#",
            path: "/images/pos_patients.png"
        },
        {
            title: "Appointments & Scheduling",
            description: "Online booking, smart calender, daily waitlist, SMS/Email notifications.",
            link: "#",
            path: "/images/product.png"
        },
        {
            title: "Finance & Inventory",
            description: "Billing, payments, expenses, financial reports, cash flow, inventory management, stock tracking.",
            link: "#",
            path: "/images/product.png"
        }
    ];

    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-40% 0px -40% 0px', // Trigger when image is in the middle of viewport
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Number(entry.target.getAttribute('data-index'));
                    setActiveIndex(index);
                }
            });
        }, observerOptions);

        imageRefs.current.forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => {
            imageRefs.current.forEach((ref) => {
                if (ref) observer.unobserve(ref);
            });
        };
    }, []);

    return (
        <section className="py-[60px] md:py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                {/* Main Heading - Full Width above columns */}
                <h2 className="text-[32px] lg:text-[64px] font-semibold text-[#1A1A1A] !leading-[1.2] md:!leading-tight mb-6 md:mb-20 text-left">
                    Simplify,<br />
                    collaborate, and<br />
                    grow your practice.
                </h2>

                {/* DESKTOP LAYOUT (Sticky Sidebar + Scroll Spy) */}
                <div className="hidden lg:flex flex-row">
                    {/* Left Column - Sticky Navigation */}
                    <div className="w-1/3 shrink-0">
                        <div className="sticky top-32">
                            <div className="space-y-8">
                                {features.map((feature, index) => (
                                    <div
                                        key={index}
                                        className={`transition-all duration-300 ${activeIndex === index
                                            ? 'py-2'
                                            : 'py-2 border-b border-gray-200 pb-6 opacity-60 hover:opacity-100 cursor-pointer'
                                            }`}
                                        onClick={() => {
                                            const element = imageRefs.current[index];
                                            if (element) {
                                                const y = element.getBoundingClientRect().top + window.scrollY - (window.innerHeight / 2) + (element.offsetHeight / 2);
                                                window.scrollTo({ top: y, behavior: 'smooth' });
                                            }
                                        }}
                                    >
                                        <h3 className={`text-[32px] font-semibold mb-3 ${activeIndex === index ? 'text-primary' : 'text-gray-400'
                                            }`}>
                                            {feature.title}
                                        </h3>

                                        {/* Show description only if active */}
                                        <div className={`overflow-hidden transition-all duration-300 ${activeIndex === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                                            }`}>
                                            <p className="text-gray-500 text-base lg:text-lg leading-relaxed mb-4">
                                                {feature.description}
                                            </p>
                                            {/* <Link to={feature.link} className="text-primary text-sm font-semibold inline-flex items-center hover:underline">
                                                Learn more
                                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </Link> */}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Scrolling Images */}
                    <div className="w-2/3 space-y-24 pt-8 relative lg:pl-24">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                ref={el => imageRefs.current[index] = el}
                                data-index={index}
                                className="relative"
                                style={{ width: 'calc(100% + 50vw - 50px)', maxWidth: 'calc(100% + 50vw - 50px)' }}
                            >
                                <div className="bg-gray-50 rounded-xl overflow-hidden border border-[#D7D7D7]">
                                    <img src={feature.path} alt="Dashboard Preview" className="w-full h-auto" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* MOBILE LAYOUT (Stacked Image -> Title -> Description) */}
                <div className="flex lg:hidden flex-col space-y-16">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col">
                            {/* Image - Full Width, No Overflow */}
                            <div className="w-full mb-6">
                                <div className="bg-gray-50 rounded-xl overflow-hidden border border-[#D7D7D7]">
                                    <LazyImage src="/images/product.png" alt={feature.title} className="w-full aspect-video" />
                                </div>
                            </div>

                            {/* Content */}
                            <h3 className="text-primary text-xl font-semibold mb-3">
                                {feature.title}
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                {feature.description}
                            </p>
                            <Link to={feature.link} className="text-primary text-sm font-semibold inline-flex items-center hover:underline">
                                Learn more
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default FeatureShowcase;
