import React from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';
import FeaturesSection from '../components/FeaturesSection';
import PricingSection from '../components/PricingSection';

const WhyOralux = () => {
    usePageTitle('Why Oralux');

    const dentistFeatures = [
        {
            title: "Patient Records & Charting",
            description: "Manage unlimited patient profiles with digital charting, treatment notes, medical history, and documents.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Smart Appointments",
            description: "Enable online bookings with a smart calendar, daily waitlist, and automated SMS/Email notifications.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Finance & Inventory Tracking",
            description: "Handle billing, payments, expenses, financial reports, and manage stock levels with complete inventory logs.",
            image: "/images/heroplaceholder.png"
        }
    ];
    const patientFeatures = [
        {
            title: "Patient Records & Charting",
            description: "Manage unlimited patient profiles with digital charting, treatment notes, medical history, and documents.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Smart Appointments",
            description: "Enable online bookings with a smart calendar, daily waitlist, and automated SMS/Email notifications.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Finance & Inventory Tracking",
            description: "Handle billing, payments, expenses, financial reports, and manage stock levels with complete inventory logs.",
            image: "/images/heroplaceholder.png"
        }
    ];
    const operatorFeatures = [
        {
            title: "Patient Records & Charting",
            description: "Manage unlimited patient profiles with digital charting, treatment notes, medical history, and documents.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Smart Appointments",
            description: "Enable online bookings with a smart calendar, daily waitlist, and automated SMS/Email notifications.",
            image: "/images/heroplaceholder.png"
        },
        {
            title: "Finance & Inventory Tracking",
            description: "Handle billing, payments, expenses, financial reports, and manage stock levels with complete inventory logs.",
            image: "/images/heroplaceholder.png"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Text Section */}
            <section className="pt-20 pb-12 px-4 text-center relative z-10 mb-8">
                <div className="container mx-auto">
                    {/* Badge */}
                    <div className="text-center mb-8">
                        <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                            Choose Oralux Today
                        </div>
                    </div>

                    {/* Headline */}
                    <h1 className="text-4xl md:text-[64px] !leading-[1.2] lg:!leading-[64px] font-semibold text-black mb-6">
                        Built for Better <br className="hidden md:block" />
                        Dental Workflows
                    </h1>

                    {/* Subheadline */}
                    <p className="text-gray-600 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                        For dentists and dental clinics that value efficiency, clarity, and patient satisfaction.
                    </p>
                </div>
            </section>

            {/* POS Section with Background */}
            <section className="relative pb-20 md:pb-32">
                {/* Background Image */}
                <div className="absolute top-0 left-0 right-0 h-[400px] md:h-[600px] lg:h-[799px] max-w-[1920px] mx-auto z-0 overflow-hidden pointer-events-none">
                    <img
                        src="/images/oralux_bg.jpg"
                        alt="Background"
                        className="w-full h-full object-cover opacity-50"
                        draggable={false}
                    />
                    {/* Gradients for fading edges */}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-white via-white/20 to-transparent"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white"></div>
                </div>

                {/* POS Image */}
                <div className="relative z-10 container mx-auto px-4 flex justify-center">
                    <div className="relative">
                        <img
                            src="/images/oralux_pos.png"
                            alt="Oralux Dashboard"
                            className="drop-shadow-2xl rounded-xl object-contain"
                            style={{ width: '792.87px', height: 'auto', maxWidth: '100%' }}
                            draggable={false}
                        />
                    </div>
                </div>
            </section>

            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-y-24 md:gap-x-[3rem]">
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" strokeWidth={2} />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    User Roles Overview
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                See all user categories at a glance—including Dentists, Admins, Patients, and Staff.
                            </p>
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.30005 5.99805L10 10.998M10 10.998L18.7001 5.99805M10 10.998L10 20.998M19 6.99795C18.9996 6.64722 18.9071 6.30276 18.7315 5.99911C18.556 5.69546 18.3037 5.44331 18 5.26795L11 1.26795C10.696 1.09241 10.3511 1 10 1C9.64893 1 9.30404 1.09241 9 1.26795L2 5.26795C1.69626 5.44331 1.44398 5.69546 1.26846 5.99911C1.09294 6.30276 1.00036 6.64722 1 6.99795V14.9979C1.00036 15.3487 1.09294 15.6931 1.26846 15.9968C1.44398 16.3004 1.69626 16.5526 2 16.7279L9 20.7279C9.30404 20.9035 9.64893 20.9959 10 20.9959C10.3511 20.9959 10.696 20.9035 11 20.7279L18 16.7279C18.3037 16.5526 18.556 16.3004 18.7315 15.9968C18.9071 15.6931 18.9996 15.3487 19 14.9979V6.99795Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    Edit Access & Permissions
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Update user details, adjust roles, and manage privileges instantly.
                            </p>
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 13C2.53043 13 3.03914 12.7893 3.41421 12.4142C3.78929 12.0391 4 11.5304 4 11V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5C6.53043 5 7.03914 5.21071 7.41421 5.58579C7.78929 5.96086 8 6.46957 8 7V20C8 20.5304 8.21071 21.0391 8.58579 21.4142C8.96086 21.7893 9.46957 22 10 22C10.5304 22 11.0391 21.7893 11.4142 21.4142C11.7893 21.0391 12 20.5304 12 20V4C12 3.46957 12.2107 2.96086 12.5858 2.58579C12.9609 2.21071 13.4696 2 14 2C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V17C16 17.5304 16.2107 18.0391 16.5858 18.4142C16.9609 18.7893 17.4696 19 18 19C18.5304 19 19.0391 18.7893 19.4142 18.4142C19.7893 18.0391 20 17.5304 20 17V13C20 12.4696 20.2107 11.9609 20.5858 11.5858C20.9609 11.2107 21.4696 11 22 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    Secure Profile Control
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                View individual profiles, edit personal information, and manage account status safely and easily.
                            </p>
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" strokeWidth={2} />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    User Roles Overview
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                See all user categories at a glance—including Dentists, Admins, Patients, and Staff.
                            </p>
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg width="20" height="22" className="text-primary" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.30005 5.99805L10 10.998M10 10.998L18.7001 5.99805M10 10.998L10 20.998M19 6.99795C18.9996 6.64722 18.9071 6.30276 18.7315 5.99911C18.556 5.69546 18.3037 5.44331 18 5.26795L11 1.26795C10.696 1.09241 10.3511 1 10 1C9.64893 1 9.30404 1.09241 9 1.26795L2 5.26795C1.69626 5.44331 1.44398 5.69546 1.26846 5.99911C1.09294 6.30276 1.00036 6.64722 1 6.99795V14.9979C1.00036 15.3487 1.09294 15.6931 1.26846 15.9968C1.44398 16.3004 1.69626 16.5526 2 16.7279L9 20.7279C9.30404 20.9035 9.64893 20.9959 10 20.9959C10.3511 20.9959 10.696 20.9035 11 20.7279L18 16.7279C18.3037 16.5526 18.556 16.3004 18.7315 15.9968C18.9071 15.6931 18.9996 15.3487 19 14.9979V6.99795Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    Edit Access & Permissions
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Update user details, adjust roles, and manage privileges instantly.
                            </p>
                        </div>

                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-primary">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 13C2.53043 13 3.03914 12.7893 3.41421 12.4142C3.78929 12.0391 4 11.5304 4 11V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5C6.53043 5 7.03914 5.21071 7.41421 5.58579C7.78929 5.96086 8 6.46957 8 7V20C8 20.5304 8.21071 21.0391 8.58579 21.4142C8.96086 21.7893 9.46957 22 10 22C10.5304 22 11.0391 21.7893 11.4142 21.4142C11.7893 21.0391 12 20.5304 12 20V4C12 3.46957 12.2107 2.96086 12.5858 2.58579C12.9609 2.21071 13.4696 2 14 2C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V17C16 17.5304 16.2107 18.0391 16.5858 18.4142C16.9609 18.7893 17.4696 19 18 19C18.5304 19 19.0391 18.7893 19.4142 18.4142C19.7893 18.0391 20 17.5304 20 17V13C20 12.4696 20.2107 11.9609 20.5858 11.5858C20.9609 11.2107 21.4696 11 22 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-lg font-normal text-primary">
                                    Secure Profile Control
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                View individual profiles, edit personal information, and manage account status safely and easily.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/*  new section  */}
            <FeaturesSection
                badge="FOR DENTISTS"
                title="Spend More Time Caring, Less Time Managing"
                features={dentistFeatures}
                dynamicClass="max-w-2xl"
            />
            <FeaturesSection
                badge="FOR PATIENTS"
                title="Enjoy a Faster, Easier, More Comfortable Clinic Experience"
                features={patientFeatures}
                dynamicClass="max-w-5xl"
            />
            <FeaturesSection
                badge="FOR OPERATIONS"
                title="Keep Every Part of Your Clinic Running Smoothly"
                features={operatorFeatures}
                dynamicClass="max-w-3xl"
            />

            <PricingSection />
            <Footer />

        </div>
    )
}

export default WhyOralux