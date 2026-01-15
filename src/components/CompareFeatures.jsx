import React, { useState } from 'react';

// Mobile Accordion Item Component
const MobileAccordionItem = ({ item, CheckIcon }) => {
    const [isOpen, setIsOpen] = useState(false);

    const InfoIcon = () => (
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16v-4M12 8h.01" />
        </svg>
    );

    const XIcon = () => (
        <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
    );

    return (
        <div className="border-b border-gray-200">
            {/* Accordion Header */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between py-4"
            >
                <div className="flex items-center gap-2">
                    <span className="text-black font-normal text-base">{item.name}</span>
                    <InfoIcon />
                </div>
                <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Accordion Content */}
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 pb-4' : 'max-h-0 opacity-0'}`}>
                <div className="space-y-3 pl-0">
                    <div className="flex items-center justify-between py-2 border-t border-gray-100">
                        <span className="text-gray-600">Radiant</span>
                        {item.radiant ? <CheckIcon /> : <XIcon />}
                    </div>
                    <div className="flex items-center justify-between py-2 border-t border-gray-100">
                        <span className="text-gray-600">Infinity</span>
                        {item.infinity ? <CheckIcon /> : <XIcon />}
                    </div>
                </div>
            </div>
        </div>
    );
};

const CompareFeatures = () => {
    const features = [
        {
            category: "Appointment",
            items: [
                { name: "Online Bookings", radiant: true, infinity: false },
                { name: "Smart Calendar", radiant: true, infinity: true },
                { name: "Daily Waitlist", radiant: true, infinity: true },
                { name: "SMS Notification", radiant: true, infinity: true },
                { name: "Email Notification", radiant: true, infinity: true },
            ]
        },
        {
            category: "Transactions",
            items: [
                { name: "Unlimited Transactions", radiant: false, infinity: true },
                { name: "Treatment Planning", radiant: false, infinity: true },
                { name: "Flexible Invoicing", radiant: false, infinity: true },
                { name: "Payment Attachment", radiant: false, infinity: true },
                { name: "Transaction Logs", radiant: false, infinity: true },
                { name: "Download & Print Invoice", radiant: false, infinity: true },
            ]
        },
        {
            category: "Finance",
            items: [
                { name: "Billing", radiant: true, infinity: true },
                { name: "Payments", radiant: true, infinity: true },
                { name: "Expenses", radiant: true, infinity: true },
                { name: "Financial Reporting", radiant: true, infinity: true },
                { name: "Cash Flows", radiant: true, infinity: true },
            ]
        },
        {
            category: "Patient Management",
            items: [
                { name: "Unlimited Patients Record", radiant: true, infinity: true },
                { name: "Digital Charting", radiant: true, infinity: true },
                { name: "Account Balance", radiant: true, infinity: true },
                { name: "Charting and Note Taking", radiant: true, infinity: true },
                { name: "Medical History", radiant: true, infinity: true },
                { name: "Treatment Record", radiant: true, infinity: true },
                { name: "Statement of Account", radiant: true, infinity: true },
                { name: "Documents", radiant: true, infinity: true },
                { name: "Prescriptions", radiant: true, infinity: true },
                { name: "Dental Certificate", radiant: true, infinity: true },
                { name: "Upload Documents", radiant: true, infinity: true },
                { name: "Custom Template", radiant: true, infinity: true },
                { name: "Printable and Downloadable Documents", radiant: true, infinity: true },
                { name: "Image and Album", radiant: true, infinity: true },
            ]
        },
        {
            category: "Dentist Management",
            items: [
                { name: "Unlimited Dentist", radiant: true, infinity: true },
                { name: "Commission", radiant: true, infinity: true },
                { name: "Commission Breakdown", radiant: true, infinity: true },
                { name: "Work Information", radiant: true, infinity: true },
            ]
        },
        {
            category: "Manage Stocks",
            items: [
                { name: "Inventory Management", radiant: false, infinity: true },
                { name: "Item Details", radiant: false, infinity: true },
                { name: "Item Category", radiant: false, infinity: true },
                { name: "Stock on Hand", radiant: false, infinity: true },
                { name: "Inventory Logs", radiant: false, infinity: true },
            ]
        },
        {
            category: "Reports",
            items: [
                { name: "Patient Reports", radiant: true, infinity: true },
                { name: "Doctors Reports", radiant: true, infinity: true },
                { name: "Appointment Reports", radiant: true, infinity: true },
                { name: "Sales Reports", radiant: true, infinity: true },
                { name: "Payment Reports", radiant: true, infinity: true },
                { name: "Financial Reports", radiant: false, infinity: true },
            ]
        },
        {
            category: "Support",
            items: [
                { name: "Live Chat", radiant: true, infinity: true },
                { name: "Workshops & Training", radiant: true, infinity: true },
                { name: "Priority Support", radiant: true, infinity: true },
                { name: "24/7 Chat Support (7 days a week)", radiant: true, infinity: true },
                { name: "24/7 Phone Support (7 days a week)", radiant: true, infinity: true },
                { name: "Complete Manual and Guides", radiant: true, infinity: true },
            ]
        }
    ];

    const CheckIcon = () => (
        <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
    );

    const XIcon = () => (
        <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
    );

    const InfoIcon = () => (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" strokeWidth={2} />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16v-4M12 8h.01" />
        </svg>
    );

    return (
        <section className="py-16 lg:py-20 bg-white scroll-mt-12" id="compare">
            <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                {/* Desktop View */}
                <div className="hidden lg:block">
                    {/* Header Row */}
                    <table className="w-full mb-12">
                        <thead>
                            <tr>
                                <th className="sticky top-[120px] bg-white z-50 text-left align-top w-1/3 pb-8 border-b border-gray-200 relative before:content-[''] before:absolute before:left-0 before:right-0 before:bottom-full before:h-[120px] before:bg-white before:z-40">
                                    <div className="p-6 !pl-0">
                                        <h2 className="text-[32px] font-normal text-black">Compare Features</h2>
                                        <div className="absolute bottom-[56px] left-0 pr-6">
                                            <p className="text-[#979797] text-lg font-normal">
                                                All subscription plans are billed on<br />
                                                a <strong className="text-black font-semibold">monthly basis</strong>.
                                            </p>
                                        </div>
                                    </div>
                                </th>
                                {/* <th className="w-16 border-b border-gray-200"></th> */}
                                <th className="sticky top-[120px] bg-white z-50 align-top w-1/4 pb-8 border-b border-gray-200 relative before:content-[''] before:absolute before:left-0 before:right-0 before:bottom-full before:h-[120px] before:bg-white before:z-40">
                                    <div className="rounded-2xl p-6">
                                        <div className="flex items-center gap-2 mb-2">
                                            <h3 className="text-[24px] font-normal text-black">Radiant</h3>
                                            <span className="flex items-center gap-1 bg-[#cde6ee] text-primary text-xs font-normal px-2 py-1 rounded border border-[#92c7da]">
                                                Popular
                                                <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M3.46446 7.82701C3.62065 7.93843 3.80776 7.99824 3.99962 7.99806C4.19148 7.99788 4.37848 7.93772 4.53446 7.82601C4.69038 7.70946 4.80889 7.54994 4.87546 7.36701L5.22246 6.30001C5.30569 6.04862 5.4465 5.82016 5.63366 5.63283C5.82082 5.44549 6.04915 5.30447 6.30046 5.22101L7.38646 4.86801C7.56858 4.80268 7.72557 4.68178 7.83524 4.52237C7.94491 4.36297 8.00172 4.17314 7.99763 3.9797C7.99354 3.78625 7.92876 3.59899 7.81245 3.44436C7.69614 3.28974 7.53418 3.17558 7.34946 3.11801L6.28046 2.77201C6.02889 2.68891 5.80023 2.54816 5.61271 2.36099C5.4252 2.17383 5.28403 1.94542 5.20046 1.69401L4.84746 0.610008C4.7834 0.431001 4.66545 0.276238 4.50983 0.167003C4.35422 0.0577692 4.16858 -0.000570284 3.97846 8.33508e-06C3.78561 -0.000812336 3.59738 0.0589884 3.44037 0.17096C3.28336 0.282932 3.1655 0.441414 3.10346 0.624008L2.74746 1.71401C2.66386 1.95797 2.52617 2.17986 2.34468 2.36308C2.16319 2.5463 1.94262 2.6861 1.69946 2.77201L0.615459 3.12301C0.434367 3.187 0.277749 3.3059 0.167432 3.46313C0.0571155 3.62035 -0.00140521 3.80808 2.56258e-05 4.00014C0.00145646 4.1922 0.0627675 4.37904 0.175415 4.5346C0.288062 4.69017 0.446433 4.80672 0.628459 4.86801L1.69546 5.21501C1.94737 5.29917 2.17622 5.44086 2.36386 5.62885C2.55149 5.81683 2.69276 6.04594 2.77646 6.29801L3.12846 7.37801C3.19146 7.55801 3.30946 7.71501 3.46546 7.82601" fill="#0D5A66" />
                                                </svg>
                                            </span>
                                        </div>
                                        <p className="text-black/60 text-base mb-9 font-normal text-left">For clinics aiming for precision and growth.</p>
                                        <div className="flex items-baseline gap-1 mb-4">
                                            <span className="text-lg font-normal">₱</span>
                                            <span className="text-4xl font-semibold text-[#1A1A1A]">999.00</span>
                                            <span className="text-gray-500 font-normal">/month</span>
                                        </div>
                                        <button className="w-full bg-white text-primary border border-primary py-3 rounded-full font-medium hover:bg-primary hover:text-white transition-colors">
                                            Choose this plan
                                        </button>
                                    </div>
                                </th>
                                <th className="sticky top-[120px] bg-white z-50 align-top w-1/4 pb-8 border-b border-gray-200 pl-4 relative before:content-[''] before:absolute before:left-0 before:right-0 before:bottom-full before:h-[120px] before:bg-white before:z-40">
                                    <div className="p-6">
                                        <h3 className="text-[24px] font-normal text-black mb-2 text-left">Infinity</h3>
                                        <p className="text-black/60 text-base mb-9 font-normal text-left">Limitless access to all system features.</p>
                                        <div className="flex items-baseline gap-1 mb-4">
                                            <span className="text-lg font-normal">₱</span>
                                            <span className="text-4xl font-semibold text-[#1A1A1A]">1,499.00</span>
                                            <span className="text-gray-500 font-normal">/month</span>
                                        </div>
                                        <button className="w-full bg-white text-primary border border-primary py-3 rounded-full font-medium hover:bg-primary hover:text-white transition-colors">
                                            Choose this plan
                                        </button>
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((category, catIndex) => (
                                <React.Fragment key={catIndex}>
                                    <tr>
                                        <td colSpan={4} className="pt-8 pb-4">
                                            <h4 className="text-[24px] font-normal text-black">{category.category}</h4>
                                        </td>
                                    </tr>
                                    {category.items.map((item, itemIndex) => (
                                        <tr key={itemIndex} className="border-b border-gray-100">
                                            <td className="text-black font-medium w-1/3 py-4">
                                                <div className="flex justify-between items-center gap-2 pr-8 text-lg font-normal">
                                                    {item.name}
                                                    <InfoIcon className="w-8 h-8 text-black" />
                                                </div>
                                            </td>
                                            {/* <td className="text-center w-16"><InfoIcon /></td> */}
                                            <td className="w-1/4 bg-[#F8FAFC]">
                                                <div className="py-3 flex justify-center rounded-lg">
                                                    {item.radiant ? <CheckIcon /> : <XIcon />}
                                                </div>
                                            </td>
                                            <td className="w-1/4 pl-4">
                                                <div className="py-3 flex justify-center">
                                                    {item.infinity ? <CheckIcon /> : <XIcon />}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </React.Fragment>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Mobile View - Accordion layout */}
                <div className="lg:hidden">
                    <h2 className="text-3xl font-semibold text-[#1A1A1A] mb-4 text-center">Compare Features</h2>
                    <p className="text-gray-500 text-sm mb-8 text-center">
                        All subscription plans are billed on<br />a <strong className="text-[#1A1A1A]">monthly basis</strong>.
                    </p>

                    {/* Feature Accordions */}
                    {features.map((category, catIndex) => (
                        <div key={catIndex} className="mb-8">
                            <h4 className="text-lg !leading-[120%] font-normal text-black mb-4">{category.category}</h4>
                            {category.items.map((item, itemIndex) => (
                                <MobileAccordionItem
                                    key={itemIndex}
                                    item={item}
                                    CheckIcon={CheckIcon}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CompareFeatures;
