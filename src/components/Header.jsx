import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Slant as Hamburger } from 'hamburger-react'

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
    const [isResourcesOpen, setIsResourcesOpen] = useState(false);
    const [isBannerVisible, setIsBannerVisible] = useState(() => {
        return sessionStorage.getItem('bannerDismissed') !== 'true';
    });
    const location = useLocation();

    // Close all dropdowns when route changes
    useEffect(() => {
        setIsMenuOpen(false);
        setIsFeaturesOpen(false);
        setIsResourcesOpen(false);
    }, [location.pathname]);

    const handleCloseBanner = () => {
        setIsBannerVisible(false);
        sessionStorage.setItem('bannerDismissed', 'true');
    };

    const resourceItems = [
        { name: "Contact Us", href: "/contact" },
        { name: "About Us", href: "/about" },
        { name: "FAQs", href: "/faq" },
    ];

    const featureItems = [
        { name: "Appointment Management", description: "Smart scheduling & reminders", href: "/feature1" },
        { name: "Patient Records", description: "Secure digital records", href: "/feature2" },
        { name: "Treatment Plans", description: "Visual treatment tracking", href: "/feature3" },
        { name: "Reports & Analytics", description: "Data-driven insights", href: "/feature4" },
    ];

    return (
        <div className="sticky top-0 z-50 md:px-3 md:py-3 md:pb-0 bg-white">
            {/* Top Banner */}
            {isBannerVisible && (
                <div className="bg-[#28728C] text-white p-[14px] text-center text-sm md:rounded-lg flex justify-center items-center gap-1 relative">
                    <span className="truncate">Choose <strong>Oralux</strong> to transform your dental clinic into a smart, data-driven practice.</span>
                    <span className="shrink-0 flex items-center gap-1">
                        <span className="opacity-60">·</span>
                        <a href="#" className="underline">Learn more</a>
                    </span>
                    <button
                        onClick={handleCloseBanner}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors"
                        aria-label="Close banner"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            )}

            {/* Main Navigation */}
            <header className="bg-white shadow-sm">
                <nav className="container mx-auto px-6 py-2 !pb-[1rem] flex items-center justify-between max-w-7xl">
                    {/* Left Side: Logo and Navigation */}
                    <div className="flex items-center space-x-8">
                        {/* Logo */}
                        <Link to="/" className="flex items-center">
                            <img src="/images/logo.png" alt="Oralux" className="h-8" />
                        </Link>

                        {/* Desktop Menu */}
                        <ul className="hidden md:flex items-center space-x-4 text-sm text-gray-700 font-medium">
                            <li><a href="#why-oralux" className="text-[#353535] hover:text-[#0F6B7A] transition font-medium">Why Oralux</a></li>

                            {/* Features with Dropdown */}
                            <li
                                className="relative"
                                onMouseEnter={() => setIsFeaturesOpen(true)}
                                onMouseLeave={() => setIsFeaturesOpen(false)}
                            >
                                <button className="flex items-center gap-1 text-[#353535] hover:text-[#0F6B7A] transition font-medium">
                                    Features
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-200 ${isFeaturesOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown Menu */}
                                <div
                                    className={`absolute top-full left-0 pt-2 transition-all duration-200 ${isFeaturesOpen
                                        ? 'opacity-100 visible translate-y-0'
                                        : 'opacity-0 invisible -translate-y-2'
                                        }`}
                                >
                                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 w-[320px]">
                                        <div className="space-y-1">
                                            {featureItems.map((item, index) => (
                                                <Link
                                                    key={index}
                                                    to={item.href}
                                                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors group"
                                                >
                                                    <div className="w-10 h-10 bg-[#E8F4F8] rounded-lg flex items-center justify-center shrink-0 group-hover:bg-[#0780AA] transition-colors">
                                                        <svg className="w-5 h-5 text-[#0780AA] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-[#1A1A1A] group-hover:text-[#0780AA] transition-colors">{item.name}</div>
                                                        <div className="text-xs text-gray-500">{item.description}</div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </li>

                            <li><Link to="/pricing" className="text-[#353535] hover:text-[#0F6B7A] transition font-medium">Pricing</Link></li>

                            {/* Resources with Dropdown */}
                            <li
                                className="relative"
                                onMouseEnter={() => setIsResourcesOpen(true)}
                                onMouseLeave={() => setIsResourcesOpen(false)}
                            >
                                <button className="flex items-center gap-1 text-[#353535] hover:text-[#0F6B7A] transition font-medium">
                                    Resources
                                    <svg
                                        className={`w-4 h-4 transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {/* Dropdown Menu */}
                                <div
                                    className={`absolute top-full left-0 pt-2 transition-all duration-200 ${isResourcesOpen
                                        ? 'opacity-100 visible translate-y-0'
                                        : 'opacity-0 invisible -translate-y-2'
                                        }`}
                                >
                                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-3 w-[200px]">
                                        <div className="space-y-1">
                                            {resourceItems.map((item, index) => (
                                                <Link
                                                    key={index}
                                                    to={item.href}
                                                    className="block p-3 rounded-xl hover:bg-[#F8FAFC] transition-colors font-medium text-[#1A1A1A] hover:text-[#0780AA]"
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Right Side: CTA Button and Mobile Menu Toggle */}
                    <div className="flex items-center">
                        <Link to="/book-demo" className="hidden md:block bg-primary text-white px-5 py-3 rounded-full hover:bg-[#0D5A66] transition text-sm font-medium">
                            Book Free Demo
                        </Link>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden p-2 ml-4 pr-0">
                            <Hamburger size={23} toggled={isMenuOpen} toggle={setIsMenuOpen} />
                        </div>
                        {/* <button
                            className="md:hidden p-2 ml-4"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button> */}
                    </div>
                </nav>


                {/* Mobile Menu */}
                <div
                    className={`md:hidden bg-white border-t overflow-hidden transition-all duration-300 ease-in-out ${isMenuOpen
                        ? 'max-h-[600px] opacity-100'
                        : 'max-h-0 opacity-0'
                        }`}
                >
                    <ul className={`px-4 py-4 space-y-2 transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-y-0' : '-translate-y-4'
                        }`}>
                        <li><a href="#why-oralux" className="block py-2 text-gray-700 hover:text-[#0F6B7A]">Why Oralux</a></li>

                        {/* Mobile Features Accordion */}
                        <li>
                            <button
                                onClick={() => setIsFeaturesOpen(!isFeaturesOpen)}
                                className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-[#0F6B7A]"
                            >
                                <span>Features</span>
                                <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${isFeaturesOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Accordion Content */}
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${isFeaturesOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="pl-4 pt-2 pb-2 space-y-1">
                                    {featureItems.map((item, index) => (
                                        <Link
                                            key={index}
                                            to={item.href}
                                            className="flex items-center gap-3 py-2 text-sm text-gray-600 hover:text-[#0780AA]"
                                        >
                                            <div className="w-8 h-8 bg-[#E8F4F8] rounded-lg flex items-center justify-center shrink-0">
                                                <svg className="w-4 h-4 text-[#0780AA]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </div>
                                            <div>
                                                <div className="font-medium">{item.name}</div>
                                                <div className="text-xs text-gray-400">{item.description}</div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </li>

                        <li><Link to="/pricing" className="block py-2 text-gray-700 hover:text-[#0F6B7A]">Pricing</Link></li>

                        {/* Mobile Resources Accordion */}
                        <li>
                            <button
                                onClick={() => setIsResourcesOpen(!isResourcesOpen)}
                                className="flex items-center justify-between w-full py-2 text-gray-700 hover:text-[#0F6B7A]"
                            >
                                <span>Resources</span>
                                <svg
                                    className={`w-4 h-4 transition-transform duration-200 ${isResourcesOpen ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Accordion Content */}
                            <div
                                className={`overflow-hidden transition-all duration-300 ease-in-out ${isResourcesOpen ? 'max-h-[200px] opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="pl-4 pt-2 pb-2 space-y-1">
                                    {resourceItems.map((item, index) => (
                                        <Link
                                            key={index}
                                            to={item.href}
                                            className="block py-2 text-sm text-gray-600 hover:text-[#0780AA]"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </li>
                        <li className="pt-2">
                            <Link to="/book-demo" className="block w-full text-center bg-[#0F6B7A] text-white px-6 py-2 rounded-full hover:bg-[#0D5A66] transition">
                                Book Free Demo
                            </Link>
                        </li>
                    </ul>
                </div>
            </header>
        </div>
    );
};

export default Header;
