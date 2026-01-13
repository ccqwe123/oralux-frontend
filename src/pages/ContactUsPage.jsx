import React from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

const Contact = () => {
    usePageTitle('Contact Us');
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="pt-16 md:pt-20 pb-12 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="mb-6">
                        <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-medium px-3 py-2 rounded-full uppercase tracking-wider">
                            TRANSFORM YOUR DENTAL CLINIC TODAY
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-[56px] max-w-4xl font-semibold text-[#1A1A1A] mb-6 leading-tight">
                        Let's Connect and Find the Right Solutions for Your Clinic
                    </h1>
                    <p className="text-[#2E2E2E] text-base md:text-lg max-w-1xl font-normal !leading-[120%]">
                        Contact us for tailored solutions, demos, or to learn how Oralux can transform your clinic's operations.
                    </p>
                </div>
            </section>

            {/* Contact Info Section */}
            <section className="py-12 md:py-16 bg-white text-lg">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Socials Row */}
                    <div className="grid grid-cols-1 md:grid-cols-[500px_1fr] gap-4 md:gap-8 py-8 border-t border-gray-200">
                        <div className="text-[#1A1A1A] font-medium">Socials</div>
                        {/* Desktop: inline with slashes, Mobile: stacked */}
                        <div className="hidden md:flex items-center gap-2 text-[#1A1A1A]">
                            <a href="#" className="hover:text-[#0780AA] transition">Facebook</a>
                            <span className="text-gray-400">/</span>
                            <a href="#" className="hover:text-[#0780AA] transition">Instagram</a>
                            <span className="text-gray-400">/</span>
                            <a href="#" className="hover:text-[#0780AA] transition">Tiktok</a>
                        </div>
                        <div className="md:hidden flex flex-col gap-3 text-[#1A1A1A]">
                            <a href="#" className="hover:text-[#0780AA] transition">Facebook</a>
                            <a href="#" className="hover:text-[#0780AA] transition">Instagram</a>
                            <a href="#" className="hover:text-[#0780AA] transition">Tiktok</a>
                        </div>
                    </div>

                    {/* Phone / Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-[500px_1fr] gap-4 md:gap-8 py-8 border-t border-gray-200">
                        <div className="text-[#1A1A1A] font-medium">Phone / Email</div>
                        <div className="grid grid-cols-1 gap-6 md:gap-8">
                            {/* Phone Numbers Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 border-b border-gray-200 pb-6 md:pb-8">
                                <div>
                                    <div className="text-gray-400 text-sm mb-1">Main Office</div>
                                    <div className="text-[#1A1A1A] font-medium">(02) 1234 5678</div>
                                </div>
                                <div>
                                    <div className="text-gray-400 text-sm mb-1">Sales & Marketing</div>
                                    <div className="text-[#1A1A1A] font-medium">(02) 1234 5678</div>
                                </div>
                            </div>
                            {/* Email Addresses Row */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                                <div>
                                    <div className="text-gray-400 text-sm mb-1">General Questions</div>
                                    <div className="text-[#1A1A1A] font-medium">oralux@reach.com</div>
                                </div>
                                <div>
                                    <div className="text-gray-400 text-sm mb-1">Public Relations</div>
                                    <div className="text-[#1A1A1A] font-medium">oralux@business.com</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Working Hours Row */}
                    <div className="grid grid-cols-1 md:grid-cols-[500px_1fr] gap-4 md:gap-8 py-8 border-t border-gray-200">
                        <div className="text-[#1A1A1A] font-medium">Working Hours</div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                            <div>
                                <div className="text-gray-400 text-sm mb-1">Mon - Fri</div>
                                <div className="text-[#1A1A1A] font-medium">9:00 AM - 6:00 PM</div>
                            </div>
                            <div>
                                <div className="text-gray-400 text-sm mb-1">Sat</div>
                                <div className="text-[#1A1A1A] font-medium">9:00 AM - 3:00 PM</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default Contact;