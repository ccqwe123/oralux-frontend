import React from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

const BookDemo = () => {
    usePageTitle('Book a Demo');
    const partners = [
        { name: 'Agram', logo: '/images/partners/agram.png' },
        { name: 'Symmetric', logo: '/images/partners/symmetric.png' },
        { name: 'TLH Marketing', logo: '/images/partners/tlhmarketing.png' },
        { name: 'Farewell', logo: '/images/partners/farewell.png' },
        { name: 'Winger', logo: '/images/partners/winger.png' },
        { name: 'Outline', logo: '/images/partners/outline.png' },
        { name: 'Circleback', logo: '/images/partners/circleback.png' },
        { name: 'Relay', logo: '/images/partners/relay.png' },
        { name: 'Unth', logo: '/images/partners/unth.png' },
    ];

    const features = [
        {
            title: "Automated Appointment Scheduling",
            description: "Let patients book online and get instant SMS/email reminders to reduce no-shows."
        },
        {
            title: "Digital Patient Records & Charting",
            description: "Access complete patient histories, charts, and documents in one organized digital record."
        },
        {
            title: "Inventory & Low-Stock Alerts",
            description: "Track supplies in real time and get alerts when items reach reorder levels."
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="pt-16 md:pt-20 pb-12 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl text-center">
                    <div className="mb-6">
                        <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-medium px-3 py-2 rounded-full uppercase tracking-wider">
                            GET TO KNOW ORALUX
                        </div>
                    </div>
                    <h1 className="text-3xl md:text-5xl lg:text-[64px] font-semibold text-black mb-6 !leading-[64px]">
                        Request a Demo
                    </h1>
                    <p className="text-[#2E2E2E] text-base md:text-lg max-w-4xl mx-auto font-normal !leading-[120%]">
                        Pay only for what you need. Choose a plan that fits your clinic today and scale effortlessly as you grow.
                    </p>
                </div>
            </section>

            {/* Form Section */}
            <section className="py-12 md:py-16 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                        {/* Left: Form */}
                        <div className="lg:w-1/2">
                            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8">
                                <form className="space-y-3">
                                    {/* First Name & Last Name */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                First Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Anton"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                Last Name <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Dela Cruz"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                            />
                                        </div>
                                    </div>

                                    {/* Email & Mobile */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                Email Address <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                placeholder="juando@email.com"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                Mobile Number <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="tel"
                                                placeholder="+63"
                                                className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                            />
                                        </div>
                                    </div>

                                    {/* Dental Clinic Name */}
                                    <div>
                                        <label className="block text-sm font-normal text-black mb-2">
                                            Dental Clinic Name <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Your clinic's name"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                        />
                                    </div>

                                    {/* Dental Clinic Address */}
                                    <div>
                                        <label className="block text-sm font-normal text-black mb-2">
                                            Dental Clinic Address <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Where can we find you?"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base focus:outline-none focus:border-[#0780AA]"
                                        />
                                    </div>

                                    {/* Branches & Dentists */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                Num. of Clinic Branches <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <select className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base text-black/60 bg-white focus:outline-none focus:border-[#0780AA] appearance-none pr-10">
                                                    <option value="">Choose</option>
                                                    <option value="1">1</option>
                                                    <option value="2-5">2-5</option>
                                                    <option value="6-10">6-10</option>
                                                    <option value="10+">10+</option>
                                                </select>
                                                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-normal text-black mb-2">
                                                Num. of Dentists in your Clinic <span className="text-red-500">*</span>
                                            </label>
                                            <div className="relative">
                                                <select className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base text-black/60 bg-white focus:outline-none focus:border-[#0780AA] appearance-none pr-10">
                                                    <option value="">Choose</option>
                                                    <option value="1">1</option>
                                                    <option value="2-5">2-5</option>
                                                    <option value="6-10">6-10</option>
                                                    <option value="10+">10+</option>
                                                </select>
                                                <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* How did you hear */}
                                    <div>
                                        <label className="block text-sm font-normal text-black mb-2">
                                            How did you hear about us? <span className="text-red-500">*</span>
                                        </label>
                                        <div className="relative">
                                            <select className="w-full border border-gray-300 rounded-lg px-4 py-1.5 text-base text-black/60 bg-white focus:outline-none focus:border-[#0780AA] appearance-none pr-10">
                                                <option value="">Choose</option>
                                                <option value="google">Google</option>
                                                <option value="facebook">Facebook</option>
                                                <option value="referral">Referral</option>
                                                <option value="other">Other</option>
                                            </select>
                                            <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </div>
                                    </div>

                                    {/* Terms & Submit */}
                                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4">
                                        <p className="text-xs text-black !tracking-[-3%]">
                                            By continuing, you agree to the Oralux<br />
                                            <a href="/terms" className="underline">Terms of Service</a> and <a href="/privacy-policy" className="underline">Privacy Policy</a>
                                        </p>
                                        <button
                                            type="submit"
                                            className="w-full md:w-1/2 bg-white text-primary px-8 py-2 rounded-full font-normal hover:bg-[#066c90] hover:text-white border border-primary transition"
                                        >
                                            Request a Demo
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>

                        {/* Right: Features & Clients */}
                        <div className="lg:w-1/2">
                            {/* Features */}
                            <div className="mb-12">
                                <p className="text-black text-base mb-8">
                                    Discover these features and more through an exclusive demo:
                                </p>
                                <div className="space-y-6">
                                    {features.map((feature, index) => (
                                        <div key={index} className="flex gap-4">
                                            <div className="shrink-0">
                                                <div className="w-12 h-12 flex items-center justify-center">
                                                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <g filter="url(#filter0_d_226_442)">
                                                            <rect x="4" y="4" width="40" height="40" rx="8" fill="white" shape-rendering="crispEdges" />
                                                            <path d="M15.3 19L24 24M24 24L32.7001 19M24 24L24 34M33 19.9999C32.9996 19.6492 32.9071 19.3047 32.7315 19.0011C32.556 18.6974 32.3037 18.4453 32 18.2699L25 14.2699C24.696 14.0944 24.3511 14.002 24 14.002C23.6489 14.002 23.304 14.0944 23 14.2699L16 18.2699C15.6963 18.4453 15.444 18.6974 15.2685 19.0011C15.0929 19.3047 15.0004 19.6492 15 19.9999V27.9999C15.0004 28.3506 15.0929 28.6951 15.2685 28.9987C15.444 29.3024 15.6963 29.5545 16 29.7299L23 33.7299C23.304 33.9054 23.6489 33.9979 24 33.9979C24.3511 33.9979 24.696 33.9054 25 33.7299L32 29.7299C32.3037 29.5545 32.556 29.3024 32.7315 28.9987C32.9071 28.6951 32.9996 28.3506 33 27.9999V19.9999Z" stroke="#0780AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                                        </g>
                                                        <defs>
                                                            <filter id="filter0_d_226_442" x="0" y="0" width="48" height="48" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                                                <feOffset />
                                                                <feGaussianBlur stdDeviation="2" />
                                                                <feComposite in2="hardAlpha" operator="out" />
                                                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                                                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_226_442" />
                                                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_226_442" result="shape" />
                                                            </filter>
                                                        </defs>
                                                    </svg>
                                                </div>
                                            </div>
                                            <div>
                                                <h3 className="text-primary text-[20px] font-semibold !tracking-[-3%] mb-1">{feature.title}</h3>
                                                <p className="text-black/60 text-[20px] !tracking-[-3%] !leading-[130%]">{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Clients */}
                            <div>
                                <p className="text-black text-base mb-6 !leading=[38px]">Our clients</p>
                                <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                                    <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
                                        {partners.map((partner, index) => (
                                            <li key={`${partner.name}-${index}`}>
                                                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                                    <img
                                                        src={partner.logo}
                                                        alt={partner.name}
                                                        className="h-6 object-contain"
                                                        draggable={false}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                    <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll" aria-hidden="true">
                                        {partners.map((partner, index) => (
                                            <li key={`${partner.name}-duplicate-${index}`}>
                                                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                                    <img
                                                        src={partner.logo}
                                                        alt={partner.name}
                                                        className="h-6 object-contain"
                                                        draggable={false}
                                                    />
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BookDemo;