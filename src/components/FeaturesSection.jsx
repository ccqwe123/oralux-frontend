import React from 'react';

const FeaturesSection = () => {
    const features = [
        {
            title: "Patient Records & Charting",
            description: "Manage unlimited patient profiles with digital charting, treatment notes, medical history, and documents."
        },
        {
            title: "Smart Appointments",
            description: "Enable online bookings with a smart calendar, daily waitlist, and automated SMS/Email notifications."
        },
        {
            title: "Finance & Inventory Tracking",
            description: "Handle billing, payments, expenses, financial reports, and manage stock levels with complete inventory logs."
        }
    ];

    return (
        <section id="features" className="py-20 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-block bg-[#e7f3f7] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider mb-4">
                        Simplify How Your Clinic Works
                    </div>
                    <h2 className="text-3xl md:text-5xl font-semibold text-[#2E2E2E] tracking-[100%]">
                        Smarter Tools for Modern Dental Teams
                    </h2>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col">
                            <div className="p-8">
                                {/* Icon */}
                                <div className="mb-4">
                                    <svg className="w-6 h-6 text-[#0780AA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                                        <line x1="12" y1="22.08" x2="12" y2="12"></line>
                                    </svg>
                                </div>
                                {/* Content */}
                                <h3 className="text-primary text-2xl font-normal mb-3">{feature.title}</h3>
                                <p className="text-gray-500 text-lg font-normal leading-[100% tracking-[0%]">
                                    {feature.description}
                                </p>
                            </div>

                            {/* Image Placeholder area - Checkerboard pattern */}
                            <div className="mt-auto h-64 w-full bg-[#f0f0f0] relative overflow-hidden"
                                style={{
                                    backgroundImage: `
                                         linear-gradient(45deg, #e6e6e6 25%, transparent 25%), 
                                         linear-gradient(-45deg, #e6e6e6 25%, transparent 25%), 
                                         linear-gradient(45deg, transparent 75%, #e6e6e6 75%), 
                                         linear-gradient(-45deg, transparent 75%, #e6e6e6 75%)
                                     `,
                                    backgroundSize: '20px 20px',
                                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
                                }}>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturesSection;
