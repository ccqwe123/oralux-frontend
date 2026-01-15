import React from 'react';
import Footer from '../components/Footer';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import usePageTitle from '../hooks/usePageTitle';

const Feature3Page = () => {
    usePageTitle('Patient Records');
    return (
        <div className="min-h-screen">
            <section className="pt-16 md:pt-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Header Content */}
                    <div className="text-center mb-12">
                        <div className="text-center mb-8">
                            <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                                ORALUX FLAGSHIP FEATURES
                            </div>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-[64px] max-w-2xl mx-auto font-semibold text-[#1A1A1A] mb-6 leading-[36px] md:leading-[64px]">
                            Online Appointment possible With Oralux
                        </h1>
                        <p className="text-[#2E2E2E] text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                            Fast, easy, and organized online booking for your patients.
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

            {/* Convenient Booking Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black !leading-[1.2] lg:leading-[40px] mb-4">
                            Convenient Booking Anytime
                        </h2>
                        <p className="text-black/70 text-base md:text-lg">
                            Patients can book instantly using real-time available schedules.
                        </p>
                    </div>

                    {/* Feature Rows with Border */}
                    <div className="space-y-8">
                        {/* Row 1: Quick Scheduling */}
                        <div className="border border-gray-200 rounded-2xl overflow-hidden">
                            <div className="flex flex-col md:flex-row">
                                <div className="flex-1 p-6 lg:p-8 flex flex-col justify-start">
                                    <h3 className="text-xl md:text-[24px] font-semibold text-black !leading-[100%] tracking-[-3%] mb-5">
                                        Quick Scheduling
                                    </h3>
                                    <p className="text-black text-lg !leading-[100%] font-normal">
                                        A simple interface for choosing preferred dates and times.
                                    </p>
                                </div>
                                <div className="w-full md:w-1/2 flex-shrink-0">
                                    <div className="bg-[#E5E5E5] h-64 md:h-full">
                                        <img src="/images/heroplaceholder.png" draggable={false} alt="Quick Scheduling" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Row 2: Automated Reminders */}
                        <div className="border border-gray-200 rounded-2xl overflow-hidden">
                            <div className="flex flex-col md:flex-row">
                                <div className="flex-1 p-6 lg:p-8 flex flex-col justify-start">
                                    <h3 className="text-xl md:text-[24px] font-semibold text-black !leading-[100%] tracking-[-3%] mb-5">
                                        Automated Reminders
                                    </h3>
                                    <p className="text-black text-lg !leading-[100%] font-normal">
                                        Automatic reminders keep patients updated and your schedule on track.
                                    </p>
                                </div>
                                <div className="w-full md:w-1/2 flex-shrink-0">
                                    <div className="bg-[#E5E5E5] h-64 md:h-full">
                                        <img src="/images/heroplaceholder.png" draggable={false} alt="Automated Reminders" className="w-full h-full object-cover" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Row 3: Instant Confirmations */}
                        <div className="border border-gray-200 rounded-2xl overflow-hidden">
                            <div className="flex flex-col md:flex-row">
                                <div className="flex-1 p-6 lg:p-8 flex flex-col justify-start">
                                    <h3 className="text-xl md:text-[24px] font-semibold text-black !leading-[100%] tracking-[-3%] mb-5">
                                        Instant Confirmations
                                    </h3>
                                    <p className="text-black text-lg !leading-[100%] font-normal">
                                        Patients get instant booking confirmation, and your clinic sees all appointments clearly organized.
                                    </p>
                                </div>
                                <div className="w-full md:w-1/2 flex-shrink-0">
                                    <div className="bg-[#E5E5E5] h-64 md:h-full">
                                        <img src="/images/heroplaceholder.png" draggable={false} alt="Instant Confirmations" className="w-full h-full object-cover" />
                                    </div>
                                </div>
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
};

export default Feature3Page;
