import React, { useState } from 'react';

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Is Oralux free to use?",
            answer: "Oralux offers affordable plans for every dental team. You can explore our features through a demo before choosing the plan that's right for you."
        },
        {
            question: "Question B",
            answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
        },
        {
            question: "Question C",
            answer: "Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore."
        },
        {
            question: "Question D",
            answer: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste."
        },
        {
            question: "Question E",
            answer: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."
        }
    ];

    return (
        <section className="py-[60px] md:py-20 bg-white">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                <div className="mb-16">
                    <h2 className="text-[32px] lg:text-5xl font-semibold text-primary mb-4 !leading-[1.2] lg:!leading-normal">Frequently asked questions.</h2>
                    <p className="text-black text-base font-medium">Find quick answers to the most common questions about Oralux.</p>
                </div>

                <div className="space-y-2">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-100 last:border-0">
                            <button
                                className="w-full flex justify-between items-center py-4 text-left focus:outline-none group"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            >
                                <span className="text-black font-normal text-lg">{faq.question}</span>
                                <svg
                                    className={`w-5 h-5 text-black group-hover:text-[#0780AA] transform transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <div
                                className={`overflow-hidden transition-all max-w-5xl duration-300 ease-in-out ${openIndex === index ? 'max-h-40 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}
                            >
                                <p className="text-[#2E2E2E80] text-lg leading-[120%] pr-8">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQSection;
