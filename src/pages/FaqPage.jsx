import React, { useState } from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

// FAQ Accordion Item Component
const FaqAccordionItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-gray-200">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-5 text-left"
            >
                <span className={`text-black text-base md:text-base ${isOpen ? 'font-semibold' : 'font-normal'}`}>
                    {question}
                </span>
                <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 shrink-0 ml-4 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 pb-5' : 'max-h-0 opacity-0'}`}>
                <p className="text-black/60 text-base leading-relaxed">
                    {answer}
                </p>
            </div>
        </div>
    );
};

const FaqsPage = () => {
    usePageTitle('FAQs');

    const categories = [
        { id: 'general', name: 'General' },
        { id: 'pricing', name: 'Pricing & Plans' },
        { id: 'onboarding', name: 'Onboarding' },
        { id: 'staff', name: 'Staff' },
    ];

    const faqData = {
        general: [
            {
                question: "What is Oralux and how can it help businesses in the Philippines?",
                answer: "Oralux is a cloud-based Point of Sale (POS) system designed for businesses of all sizes in the Philippines. It centralizes sales, inventory, reporting, and branch management into one platform to help streamline operations, reduce manual work, and improve business decision-making."
            },
            {
                question: "Is Oralux suitable for retail, F&B, groceries, hardware, pharmacies, or clinics?",
                answer: "Yes, Oralux is designed to work across various business types including retail stores, food and beverage establishments, grocery stores, hardware shops, pharmacies, and dental clinics."
            },
            {
                question: "Is Oralux cloud-based?",
                answer: "Yes, Oralux is a fully cloud-based solution, allowing you to access your data from anywhere with an internet connection."
            },
            {
                question: "Does Oralux work even without internet?",
                answer: "Oralux has offline capabilities that allow you to continue basic operations even without an internet connection. Data will sync automatically once you're back online."
            },
        ],
        pricing: [
            {
                question: "What is Oralux and how can it help businesses in the Philippines?",
                answer: "Oralux is a cloud-based Point of Sale (POS) system designed for businesses of all sizes in the Philippines. It centralizes sales, inventory, reporting, and branch management into one platform to help streamline operations, reduce manual work, and improve business decision-making."
            },
            {
                question: "Is Oralux suitable for retail, F&B, groceries, hardware, pharmacies, or clinics?",
                answer: "Yes, Oralux is designed to work across various business types including retail stores, food and beverage establishments, grocery stores, hardware shops, pharmacies, and dental clinics."
            },
            {
                question: "Is Oralux cloud-based?",
                answer: "Yes, Oralux is a fully cloud-based solution, allowing you to access your data from anywhere with an internet connection."
            },
            {
                question: "Does Oralux work even without internet?",
                answer: "Oralux has offline capabilities that allow you to continue basic operations even without an internet connection. Data will sync automatically once you're back online."
            },
        ],
        onboarding: [
            {
                question: "How long does it take to set up Oralux?",
                answer: "Setting up Oralux is quick and easy. Most businesses can get started within a few hours with our guided onboarding process."
            },
            {
                question: "Do you provide training for new users?",
                answer: "Yes, we provide comprehensive training and onboarding support to ensure your team can use Oralux effectively from day one."
            },
            {
                question: "Can I import my existing data?",
                answer: "Yes, Oralux supports data import from various formats. Our support team can assist you with migrating your existing data."
            },
            {
                question: "Is there a setup fee?",
                answer: "No, there are no hidden setup fees. You only pay for your chosen subscription plan."
            },
        ],
        staff: [
            {
                question: "How many staff accounts can I create?",
                answer: "The number of staff accounts depends on your subscription plan. Our Radiant plan includes basic staff management, while Infinity offers unlimited users."
            },
            {
                question: "Can I set different permission levels for staff?",
                answer: "Yes, Oralux allows you to set custom permission levels for each staff member, controlling what they can access and modify."
            },
            {
                question: "How do I track staff performance?",
                answer: "Oralux provides detailed reports on staff performance, including sales made, hours worked, and productivity metrics."
            },
            {
                question: "Can staff clock in and out through Oralux?",
                answer: "Yes, Oralux includes time tracking features that allow staff to clock in and out directly through the system."
            },
        ],
    };

    const scrollToCategory = (categoryId) => {
        const element = document.getElementById(categoryId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="pt-16 md:pt-20 pb-12 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="mb-6">
                        <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-medium px-3 py-2 rounded-full uppercase tracking-wider">
                            GOT ANY QUESTIONS?
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-[56px] max-w-4xl font-semibold text-[#1A1A1A] mb-6 leading-tight">
                        Quick Answers to Your Most Important Questions
                    </h1>
                    <p className="text-[#2E2E2E] text-base md:text-lg max-w-1xl font-normal !leading-[120%]">
                        Find answers on setup, inventory management, patient data security, and more.
                    </p>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                        {/* Mobile Dropdown */}
                        <div className="md:hidden mb-8">
                            <select
                                onChange={(e) => scrollToCategory(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-base text-black/60 bg-white focus:outline-none focus:border-[#0780AA]"
                                defaultValue=""
                            >
                                <option value="" disabled>Choose a topic</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Desktop Sticky Sidebar */}
                        <div className="hidden md:block md:w-[200px] shrink-0 md:mt-20">
                            <div className="md:sticky md:top-32">
                                <h3 className="text-lg font-medium text-black mb-4">Categories</h3>
                                <ul className="space-y-3">
                                    {categories.map((category) => (
                                        <li key={category.id}>
                                            <button
                                                onClick={() => scrollToCategory(category.id)}
                                                className="text-left text-lg text-black/60"
                                            >
                                                {category.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        {/* FAQ Content */}
                        <div className="flex-1">
                            {categories.map((category) => (
                                <div key={category.id} id={category.id} className="mb-12 md:mb-16 scroll-mt-32 md:scroll-mt-40">
                                    <h2 className="text-xl md:text-xl font-medium text-[#1A1A1A] mb-6">
                                        {category.name}
                                    </h2>
                                    <div>
                                        {faqData[category.id].map((faq, index) => (
                                            <FaqAccordionItem
                                                key={index}
                                                question={faq.question}
                                                answer={faq.answer}
                                            />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default FaqsPage;