import React, { useState, useEffect } from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

const PrivacyPolicy = () => {
    usePageTitle('Privacy Policy');
    const [activeSection, setActiveSection] = useState('introduction');

    const sections = [
        { id: 'introduction', title: 'Introduction' },
        { id: 'what-we-collect', title: 'What personal information do we collect?' },
        { id: 'how-we-use', title: 'How do we use your information?' },
        { id: 'data-security', title: 'Data Security' },
        { id: 'your-rights', title: 'Your Rights' },
        { id: 'contact-us', title: 'Contact Us' },
    ];

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + 150;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i].id);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i].id);
                    break;
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="min-h-screen">
            <Header />

            {/* Privacy Policy Content */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-6 max-w-7xl">
                    {/* Page Title */}
                    <div className="mb-4">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl !leading-[64px] font-semibold text-[#1A1A1A] mb-6">
                            Privacy Policy
                        </h1>
                        <p className="text-black/60 text-base">
                            Last updated: November 03, 2035
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-48">
                        {/* Main Content */}
                        <div className="lg:w-3/4">
                            {/* Introduction */}
                            <div id="introduction" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">Introduction</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>
                                        Oralux, Inc. ("Oralux", "us", "we", and "our") is committed to protecting the privacy of our website visitors, customers, business partners, and end users.
                                    </p>
                                    <p>
                                        This page informs you of the policies regarding Oralux's collection, use, and disclosure of personal information. We will not use or share your information with anyone except as described in this Privacy Policy.
                                    </p>
                                    <p>
                                        By using our website, products, or services, you agree to the collection and use of information in accordance with this policy.
                                    </p>
                                </div>
                            </div>

                            {/* What personal information do we collect? */}
                            <div id="what-we-collect" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">What personal information do we collect?</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>"Personal Information" we collect may include the following:</p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Name, Address, Telephone Number, Email Address, Company Name, Job Title, and Department Information</li>
                                        <li>IP addresses and referring URLs</li>
                                        <li>When optional AI features are enabled, the applicable input data (e.g. log structure, or content snippets) may be collected for processing to generate suggestions.</li>
                                    </ul>
                                    <p>
                                        Additionally, when purchasing Oralux products or services, we may collect billing and financial information you provide.
                                    </p>
                                    <p>
                                        In order to provide an easier login experience, certain Oralux products and services, including Bindplane, may allow users to login with Google credentials through the Google login API or similar self-authenticating methods. User email addresses, profile pictures and other identifying information associated with such self-authentication are collected and stored to allow access to such products or services when authorized by the user during sign-up.
                                    </p>
                                </div>
                            </div>

                            {/* How do we use your information? */}
                            <div id="how-we-use" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">How do we use your information?</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>We use the information we collect to:</p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Provide, maintain, and improve our services</li>
                                        <li>Process transactions and send related information</li>
                                        <li>Send promotional communications (with your consent)</li>
                                        <li>Respond to your comments, questions, and requests</li>
                                        <li>Monitor and analyze trends, usage, and activities</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Data Security */}
                            <div id="data-security" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">Data Security</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>
                                        We implement appropriate technical and organizational measures to protect the security of your personal information. However, please note that no method of transmission over the Internet or method of electronic storage is 100% secure.
                                    </p>
                                    <p>
                                        We regularly review our security procedures and consider appropriate new technology and methods to ensure the ongoing security of your data.
                                    </p>
                                </div>
                            </div>

                            {/* Your Rights */}
                            <div id="your-rights" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">Your Rights</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>You have the right to:</p>
                                    <ul className="list-disc pl-6 space-y-2">
                                        <li>Access your personal information</li>
                                        <li>Correct inaccurate or incomplete information</li>
                                        <li>Request deletion of your personal information</li>
                                        <li>Object to processing of your personal information</li>
                                        <li>Request restriction of processing</li>
                                        <li>Data portability</li>
                                    </ul>
                                </div>
                            </div>

                            {/* Contact Us */}
                            <div id="contact-us" className="mb-12 scroll-mt-32">
                                <h2 className="text-[32px] font-semibold text-black mb-6">Contact Us</h2>
                                <div className="space-y-4 text-black text-base leading-relaxed">
                                    <p>
                                        If you have any questions about this Privacy Policy, please contact us at:
                                    </p>
                                    <p>
                                        Email: privacy@oralux.com<br />
                                        Address: 123 Dental Street, Manila, Philippines
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sticky Right Sidebar */}
                        <div className="hidden lg:block lg:w-1/4">
                            <div className="sticky top-32">
                                <p className="text-xs font-medium text-black mb-4">On this page</p>
                                <ul className="space-y-0">
                                    {sections.map((section) => (
                                        <li key={section.id}>
                                            <button
                                                onClick={() => scrollToSection(section.id)}
                                                className={`text-left text-xs transition-colors ${activeSection === section.id
                                                    ? 'text-primary font-medium border-l-2 border-primary pl-3 -ml-[2px]'
                                                    : 'text-black/60 hover:text-black'
                                                    }`}
                                            >
                                                {section.title}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    )
}

export default PrivacyPolicy;