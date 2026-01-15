import React from 'react';
import Footer from '../components/Footer';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import usePageTitle from '../hooks/usePageTitle';

const Feature4Page = () => {
    usePageTitle('Appointment Scheduling');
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
                        <h1 className="text-4xl md:text-5xl lg:text-[64px] max-w-3xl mx-auto font-semibold text-[#1A1A1A] mb-6 leading-[36px] md:leading-[64px]">
                            Modern Dental System with Inventory
                        </h1>
                        <p className="text-[#2E2E2E] text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
                            Stay Fully Equipped with Oralux Inventory. Keep track of supplies with real-time updates,
                            automated alerts, and smart stock management.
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

            {/* Designed for Dental Professionals Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Section Header */}
                    <div className="mb-12">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black !leading-[1.2] lg:leading-[40px] mb-8">
                            Designed for Dental Professionals
                        </h2>
                        <p className="text-black text-sm lg:text-[24px] max-w-6xl !leading-[130%]">
                            Oralux Helps Your Clinic Run Smoothly. From digital charting and patient management to billing and inventory control, everything is integrated in one easy-to-use platform.
                        </p>
                    </div>

                    {/* Features Grid - 3 columns on desktop, 1 on mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-y-24 md:gap-x-[3rem]">
                        {/* Feature 1: Live Stock Monitoring */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" strokeWidth={2} />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Live Stock Monitoring
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                See your supplies move in real time—know what's available, running low, or nearing expiration.
                            </p>
                        </div>

                        {/* Feature 2: Automatic Reorder Alerts */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.30005 5.99805L10 10.998M10 10.998L18.7001 5.99805M10 10.998L10 20.998M19 6.99795C18.9996 6.64722 18.9071 6.30276 18.7315 5.99911C18.556 5.69546 18.3037 5.44331 18 5.26795L11 1.26795C10.696 1.09241 10.3511 1 10 1C9.64893 1 9.30404 1.09241 9 1.26795L2 5.26795C1.69626 5.44331 1.44398 5.69546 1.26846 5.99911C1.09294 6.30276 1.00036 6.64722 1 6.99795V14.9979C1.00036 15.3487 1.09294 15.6931 1.26846 15.9968C1.44398 16.3004 1.69626 16.5526 2 16.7279L9 20.7279C9.30404 20.9035 9.64893 20.9959 10 20.9959C10.3511 20.9959 10.696 20.9035 11 20.7279L18 16.7279C18.3037 16.5526 18.556 16.3004 18.7315 15.9968C18.9071 15.6931 18.9996 15.3487 19 14.9979V6.99795Z" stroke="#2E2E2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Automatic Reorder Alerts
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Receive instant notifications when items reach minimum levels to prevent shortages.
                            </p>
                        </div>

                        {/* Feature 3: Usage Analytics */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 13C2.53043 13 3.03914 12.7893 3.41421 12.4142C3.78929 12.0391 4 11.5304 4 11V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5C6.53043 5 7.03914 5.21071 7.41421 5.58579C7.78929 5.96086 8 6.46957 8 7V20C8 20.5304 8.21071 21.0391 8.58579 21.4142C8.96086 21.7893 9.46957 22 10 22C10.5304 22 11.0391 21.7893 11.4142 21.4142C11.7893 21.0391 12 20.5304 12 20V4C12 3.46957 12.2107 2.96086 12.5858 2.58579C12.9609 2.21071 13.4696 2 14 2C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V17C16 17.5304 16.2107 18.0391 16.5858 18.4142C16.9609 18.7893 17.4696 19 18 19C18.5304 19 19.0391 18.7893 19.4142 18.4142C19.7893 18.0391 20 17.5304 20 17V13C20 12.4696 20.2107 11.9609 20.5858 11.5858C20.9609 11.2107 21.4696 11 22 11" stroke="#2E2E2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Usage Analytics
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Track trends, fast-moving items, and forecast needs to make smarter purchasing decisions.
                            </p>
                        </div>

                        {/* Feature 4: Inventory at a Glance */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" strokeWidth={2} />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6l4 2" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Inventory at a Glance
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Check all treatment room stock from one dashboard for faster restocking and better preparation.
                            </p>
                        </div>

                        {/* Feature 5: Critical Item Alerts */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg width="20" height="22" viewBox="0 0 20 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1.30005 5.99805L10 10.998M10 10.998L18.7001 5.99805M10 10.998L10 20.998M19 6.99795C18.9996 6.64722 18.9071 6.30276 18.7315 5.99911C18.556 5.69546 18.3037 5.44331 18 5.26795L11 1.26795C10.696 1.09241 10.3511 1 10 1C9.64893 1 9.30404 1.09241 9 1.26795L2 5.26795C1.69626 5.44331 1.44398 5.69546 1.26846 5.99911C1.09294 6.30276 1.00036 6.64722 1 6.99795V14.9979C1.00036 15.3487 1.09294 15.6931 1.26846 15.9968C1.44398 16.3004 1.69626 16.5526 2 16.7279L9 20.7279C9.30404 20.9035 9.64893 20.9959 10 20.9959C10.3511 20.9959 10.696 20.9035 11 20.7279L18 16.7279C18.3037 16.5526 18.556 16.3004 18.7315 15.9968C18.9071 15.6931 18.9996 15.3487 19 14.9979V6.99795Z" stroke="#2E2E2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Critical Item Alerts
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Stay informed about essential supplies before they run out, so your clinic never misses a beat.
                            </p>
                        </div>

                        {/* Feature 6: Supply Trends Insight */}
                        <div className="text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="text-[#1A1A1A]">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M2 13C2.53043 13 3.03914 12.7893 3.41421 12.4142C3.78929 12.0391 4 11.5304 4 11V7C4 6.46957 4.21071 5.96086 4.58579 5.58579C4.96086 5.21071 5.46957 5 6 5C6.53043 5 7.03914 5.21071 7.41421 5.58579C7.78929 5.96086 8 6.46957 8 7V20C8 20.5304 8.21071 21.0391 8.58579 21.4142C8.96086 21.7893 9.46957 22 10 22C10.5304 22 11.0391 21.7893 11.4142 21.4142C11.7893 21.0391 12 20.5304 12 20V4C12 3.46957 12.2107 2.96086 12.5858 2.58579C12.9609 2.21071 13.4696 2 14 2C14.5304 2 15.0391 2.21071 15.4142 2.58579C15.7893 2.96086 16 3.46957 16 4V17C16 17.5304 16.2107 18.0391 16.5858 18.4142C16.9609 18.7893 17.4696 19 18 19C18.5304 19 19.0391 18.7893 19.4142 18.4142C19.7893 18.0391 20 17.5304 20 17V13C20 12.4696 20.2107 11.9609 20.5858 11.5858C20.9609 11.2107 21.4696 11 22 11" stroke="#2E2E2E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold text-black">
                                    Supply Trends Insight
                                </h3>
                            </div>
                            <p className="text-black/70 text-base !leading-[130%] font-medium">
                                Understand usage patterns and plan ahead for busy periods or high-demand treatments.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it works Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Section Header */}
                    <div className="text-center mb-12">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black leading-tight mb-4">
                            How it works
                        </h2>
                        <p className="text-black/60 text-base md:text-lg max-w-4xl mx-auto leading-relaxed">
                            Oralux Simplifies Your Entire Clinic Workflow. From booking appointments to patient records, billing, and inventory management, everything works together seamlessly.
                        </p>
                    </div>

                    {/* Long Wide Image */}
                    <div className="mb-12 md:mb-16">
                        <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] aspect-[3/1] md:aspect-[4/1]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="How it works" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Feature Cards - 3 columns on desktop, stacked on mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-8">
                        {/* Card 1 */}
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-black mb-3">
                                Quick and Easy Item Additions
                            </h3>
                            <p className="text-black/60 text-base leading-relaxed">
                                Add new supplies or restock items instantly, keeping your inventory complete without interrupting clinic workflow.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-black mb-3">
                                Automated Inventory Deduction
                            </h3>
                            <p className="text-black/60 text-base leading-relaxed">
                                Every procedure automatically deducts the materials used from your inventory, ensuring stock levels are always accurate and up to date.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="text-center">
                            <h3 className="text-xl font-semibold text-black mb-3">
                                Smart Stock Tracking and Alerts
                            </h3>
                            <p className="text-black/60 text-base leading-relaxed">
                                Monitor usage in real time, get notifications for low or critical items, and plan ahead so your clinic never runs out of essential materials.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Transform Your Clinic Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Section Header */}
                    <div className="mb-12">
                        <h2 className="text-[32px] lg:text-[40px] font-semibold text-black !leading-[1.2] lg:leading-[40px] mb-4">
                            Transform Your Clinic With Digital Tools
                        </h2>
                        <p className="text-black/60 text-sm lg:text-lg max-w-3xl !leading-[1.2] lg:leading-[40px]">
                            Automate Routine Tasks. Replace manual processes with efficient, automated solutions designed specifically for dental teams.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="mb-12 md:mb-16">
                        <div className="rounded-[16px] overflow-hidden bg-[#E5E5E5] w-full max-w-[1240px] h-auto md:h-[516px]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="Transform Your Clinic" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    {/* Feature Cards - 4 columns on desktop, stacked on mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
                        {/* Card 1 */}
                        <div className="text-left">
                            <h3 className="text-base md:text-base font-semibold text-black mb-2 !tracking-[-3%] !leading-[100%]">
                                Up-to-the-Minute Stock Tracking
                            </h3>
                            <p className="text-black/60 font-medium text-base !leading-[130%] !tracking-[-3%]">
                                Know exactly which items are available and which need replenishment.
                            </p>
                        </div>

                        {/* Card 2 */}
                        <div className="text-left">
                            <h3 className="text-base md:text-base font-semibold text-black mb-2 !tracking-[-3%] !leading-[100%]">
                                Prevent Supply Shortages
                            </h3>
                            <p className="text-black/60 font-medium text-base !leading-[130%] !tracking-[-3%]">
                                Get instant notifications for items that reach critical levels to maintain clinic readiness.
                            </p>
                        </div>

                        {/* Card 3 */}
                        <div className="text-left">
                            <h3 className="text-base md:text-base font-semibold text-black mb-2 !tracking-[-3%] !leading-[100%]">
                                Always Prepared
                            </h3>
                            <p className="text-black/60 font-medium text-base !leading-[130%] !tracking-[-3%]">
                                Keep your inventory ready with automatic alerts for essential or fast-moving supplies.
                            </p>
                        </div>

                        {/* Card 4 */}
                        <div className="text-left">
                            <h3 className="text-base md:text-base font-semibold text-black mb-2 !tracking-[-3%] !leading-[100%]">
                                Optimize Purchases
                            </h3>
                            <p className="text-black/60 font-medium text-base !leading-[130%] !tracking-[-3%]">
                                Analyze usage trends and forecast future needs to make smarter ordering decisions.
                            </p>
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

export default Feature4Page;
