import React from 'react';
import LazyImage from './LazyImage';
import { Link } from 'react-router-dom';

const EmpowermentSection = () => {
    const cards = [
        {
            title: "Admin",
            description: "Gain full visibility into your clinic's performance with real-time insights and reports. Oralux helps you manage teams, monitor finances, and make informed decisions.",
            image: "/images/person/admin.png",
            alt: "Dental Administrator"
        },
        {
            title: "Dentists",
            description: "Focus on what matters most, your patients. Oralux helps dentists manage appointments, access records instantly, and track treatment progress.",
            image: "/images/person/dentists.png",
            alt: "Dentist"
        },
        {
            title: "Staffs",
            description: "Simplify daily operations with tools that make scheduling, billing, and coordination effortless. Oralux keeps everyone aligned, reducing errors and saving valuable time.",
            image: "/images/person/staffs.png",
            alt: "Dental Staff"
        },
        {
            title: "Patients",
            description: "Deliver a smoother experience from booking to follow-up. With reminders, digital records, and easy communication, Oralux helps patients stay informed.",
            image: "/images/person/patients.png",
            alt: "Patient"
        }
    ];

    return (
        <section className="py-16 lg:py-20 bg-[#F8FAFC]">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                {/* Header */}
                <div className="text-center mb-16 max-w-5xl mx-auto">
                    <div className="text-center mb-8">
                        <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                            Include them, every step of the way.
                        </div>
                    </div>
                    <h2 className="text-[32px] lg:text-5xl font-semibold text-[#2E2E2E] !leading-[1.2] md:!leading-tight mb-6">
                        Built to support your entire dental practice
                    </h2>
                    <p className="text-base font-normal text-[#2E2E2E] mb-8">
                        Streamline workflows, improve efficiency, and elevate the way your clinic delivers care.
                    </p>
                    <Link to="/book-demo" className="bg-primary text-white p-[6px] pl-4 rounded-full font-medium inline-flex items-center gap-2 hover:bg-[#066c90] transition-all text-lg mx-auto">
                        Learn More
                        <div className="bg-white rounded-full p-3">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="#0780AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>

                        </div>
                    </Link>
                </div>

                {/* Cards Container - Horizontal scroll on mobile, grid on desktop */}
                <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto md:overflow-visible scrollbar-hide pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
                    {cards.map((card, index) => (
                        <div key={index} className="p-2 rounded-3xl bg-[#d7e1ed] flex-shrink-0 w-[280px] md:w-auto">
                            <div className="bg-white rounded-2xl p-2 drop-shadow-xl transition-shadow h-full">
                                <div className="mb-3 rounded-lg overflow-hidden aspect-[4/3] w-full h-[260px]">
                                    <LazyImage
                                        src={card.image}
                                        alt={card.alt}
                                        className="w-full h-full hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="text-center">
                                    <h3 className="text-2xl font-semibold text-black mb-3">{card.title}</h3>
                                    <p className="text-black/50 text-base leading-[120%]">
                                        {card.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default EmpowermentSection;
