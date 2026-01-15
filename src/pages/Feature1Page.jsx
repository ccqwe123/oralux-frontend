import React from 'react';
import Footer from '../components/Footer';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import usePageTitle from '../hooks/usePageTitle';

const Feature1Page = () => {
    usePageTitle('User Management');
    const features = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth={2} />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                </svg>
            ),
            title: "User Roles Overview",
            description: "See all user categories at a glance—including Dentists, Admins, Patients, and Staff."
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: "Edit Access & Permissions",
            description: "Update user details, adjust roles, and manage privileges instantly."
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            title: "Secure Profile Control",
            description: "View individual profiles, edit personal information, and manage account status safely and easily."
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Header Content */}
                    <div className="text-center mb-12">
                        <div className="text-center mb-8">
                            <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                                ORALUX FLAGSHIP FEATURES
                            </div>
                        </div>
                        <h1 className="text-4xl lg:text-[64px] font-semibold text-[#1A1A1A] mb-6 !leading-[1.2] lg:leading-[36px] md:leading-[64px]">
                            Manage and Edit Users<br className="hidden md:block" /> Effortlessly
                        </h1>
                        <p className="text-black text-base md:text-lg max-w-3xl mx-auto !leading-[1.2] lg:leading-[100%]">
                            Stay organized with Oralux User Management. Quickly view, update, and control access for Dentists, Admins, Patients, and Staff—all in one secure dashboard.
                        </p>
                    </div>

                    {/* Image Placeholder - Full width on mobile */}
                    <div className="mb-16 md:mb-20 -mx-6 md:mx-0">
                        <div className="bg-[#E5E5E5] md:rounded-3xl aspect-video flex items-center justify-center relative overflow-hidden">
                            <img src="/images/heroplaceholder.png" draggable={false} className="w-full" />
                        </div>
                    </div>

                    {/* Feature Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                        {features.map((feature, index) => (
                            <div key={index} className="text-left">
                                <div className="flex items-center gap-3 mb-3">
                                    <div className="text-[#1A1A1A]">
                                        {feature.icon}
                                    </div>
                                    <h3 className="text-base lg:text-lg font-semibold text-[#1A1A1A]">
                                        {feature.title}
                                    </h3>
                                </div>
                                <p className="text-gray-500 text-base lg:text-sm leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Management Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-20">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black !leading-[1.2] lg:leading-[45px] max-w-xl">
                            Fast-track your clinic's user management.
                        </h2>
                        <p className="text-black text-sm md:text-lg max-w-sm md:text-right">
                            Seamlessly edit and update any user profile.
                        </p>
                    </div>

                    {/* Image Grid */}
                    <div className="flex flex-col gap-6">
                        {/* Row 1: 40% / 60% */}
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-[45%] rounded-2xl overflow-hidden aspect-video bg-[#E5E5E5]">
                                <img src="/images/heroplaceholder.png" draggable={false} alt="Feature 1" className="w-full h-full object-cover" />
                            </div>
                            <div className="md:w-[55%] rounded-2xl overflow-hidden aspect-video bg-[#E5E5E5]">
                                <img src="/images/heroplaceholder.png" draggable={false} alt="Feature 2" className="w-full h-full object-cover" />
                            </div>
                        </div>
                        {/* Row 2: 60% / 40% */}
                        <div className="flex flex-col md:flex-row gap-6">
                            <div className="md:w-[55%] rounded-2xl overflow-hidden aspect-video bg-[#E5E5E5]">
                                <img src="/images/heroplaceholder.png" draggable={false} alt="Feature 3" className="w-full h-full object-cover" />
                            </div>
                            <div className="md:w-[45%] rounded-2xl overflow-hidden aspect-video bg-[#E5E5E5]">
                                <img src="/images/heroplaceholder.png" draggable={false} alt="Feature 4" className="w-full h-full object-cover" />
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

export default Feature1Page;