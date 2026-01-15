import React from 'react';
import Footer from '../components/Footer';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import usePageTitle from '../hooks/usePageTitle';

const Feature2Page = () => {
    usePageTitle('Inventory Management');
    const features = [
        {
            title: "Real-Time Expense Tracking",
            description: "Monitor all supply costs as they happen to stay on top of your clinic's spending."
        },
        {
            title: "Automated Cost Reports",
            description: "Get instant summaries of expenses —no manual computation needed."
        },
        {
            title: "Budget & Usage Forecasting",
            description: "Predict upcoming supply costs based on actual usage trends for smarter financial planning."
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="pt-16 md:pt-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Header Content */}
                    <div className="text-center mb-12">
                        <div className="text-center mb-8">
                            <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                                ORALUX FLAGSHIP FEATURES
                            </div>
                        </div>
                        <h1 className="text-4xl lg:text-[64px] font-semibold text-[#1A1A1A] mb-6 !leading-[1.2] lg:leading-[64px]">
                            Smarter Financial Management<br className="hidden md:block" /> With Oralux
                        </h1>
                        <p className="text-[#2E2E2E] text-base lg:text-lg max-w-3xl mx-auto !leading-[1.2] lg:leading-[100%]">
                            Make smarter financial decisions with clear expense summaries and daily cost insights that show exactly where your clinic's money is going.
                        </p>
                    </div>

                    {/* Image Placeholder - Full width on mobile */}
                    <div className="mb-16 md:mb-20 -mx-6 md:mx-0">
                        <div className="bg-[#E5E5E5] md:rounded-3xl aspect-video flex items-center justify-center relative overflow-hidden">
                            <img src="/images/heroplaceholder.png" draggable={false} className="w-full h-full object-cover" alt="Financial Management" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Cost-Efficient Operations Section */}
            <section className="pb-16 md:pb-20">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Section Header */}
                    <div className="mb-12">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black !leading-[1.2] lg:leading-[40px] mb-8">
                            A Complete System for Cost-Efficient Clinic Operations
                        </h2>
                        <p className="text-black text-base lg:text-[24px] !leading-[120%] max-w-[1100px]">
                            Oralux gives you a clear overview of where every peso goes, making it easy to keep your clinic's finances organized and under control.
                        </p>
                    </div>

                    {/* Feature List */}
                    <div className="space-y-8">
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-4">
                                {/* Icon */}
                                <div className="flex-shrink-0 w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-[0_0px_4px_0px_rgba(0,0,0,0.25)]">
                                    <svg className="w-6 h-6 text-[#0780AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                    </svg>
                                </div>
                                {/* Content */}
                                <div>
                                    <h3 className="text-primary font-semibold text-base !leading-[100%] mb-3 lg:text-lg">{feature.title}</h3>
                                    <p className="text-[#2E2E2E99] text-base !leading-[100%] lg:text-[24px]">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alternating Image/Text Rows Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="space-y-16 md:space-y-32">
                        {/* Row 1: Image Left, Text Right */}
                        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-36">
                            <div className="w-full md:w-auto flex-shrink-0">
                                <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:w-[553px] h-auto md:h-[436px]">
                                    <img src="/images/heroplaceholder.png" draggable={false} alt="Expense Visibility" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-[24px] !leading-[100%] font-semibold text-black mb-4">
                                    Expense Visibility at a Glance
                                </h3>
                                <p className="text-black text-base md:text-lg !leading-[130%] font-normal max-w-lg">
                                    Oralux provides clear breakdowns of supply costs per procedure or per period, making expense monitoring simple and accurate.
                                </p>
                            </div>
                        </div>

                        {/* Row 2: Text Left, Image Right */}
                        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-24">
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-[24px] !leading-[100%] font-semibold text-black mb-4">
                                    Automated Financial Summaries
                                </h3>
                                <p className="text-black text-base md:text-lg !leading-[130%] font-normal max-w-lg">
                                    View weekly or monthly expense reports instantly—no more manual computation or checking logs one by one.
                                </p>
                            </div>
                            <div className="w-full md:w-auto flex-shrink-0">
                                <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:w-[553px] h-auto md:h-[436px]">
                                    <img src="/images/heroplaceholder.png" draggable={false} alt="Automated Summaries" className="w-full h-full object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* Row 3: Image Left, Text Right */}
                        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-24">
                            <div className="w-full md:w-auto flex-shrink-0">
                                <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:w-[553px] h-auto md:h-[436px]">
                                    <img src="/images/heroplaceholder.png" draggable={false} alt="Cost Forecasting" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-2xl md:text-[24px] !leading-[100%] font-semibold text-black mb-4">
                                    Cost Forecasting for Smarter Planning
                                </h3>
                                <p className="text-black text-base md:text-lg !leading-[130%] font-normal max-w-lg">
                                    Oralux analyzes usage trends to help you forecast future expenses and avoid overspending.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <PricingSection />
            <FAQSection />
            <Footer />
        </div>
    );
}

export default Feature2Page;
