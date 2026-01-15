import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-white min-h-full flex flex-col">
            {/* CTA Section */}
            <div className="py-[60px] lg:py-28 bg-[#F8FAFC] text-center px-4 flex-1 flex flex-col justify-center">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-[32px] lg:text-5xl font-semibold text-[#2E2E2E] !leading-[1.2] lg:leading-[48px] mb-4">
                        Get started with Oralux today!
                    </h2>
                    <p className="text-[#626364] text-base mb-10">
                        No setup headaches. Just sign in, sync, and you're ready to go.
                    </p>
                    <Link to="/book-demo" className="bg-primary text-white p-[6px] pl-4 rounded-full font-medium inline-flex items-center gap-2 hover:bg-[#066c90] transition-all text-lg mx-auto">
                        Switch to Oralux
                        <div className="bg-white rounded-full p-3">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="#0780AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>

                        </div>
                    </Link>
                </div>
            </div>

            {/* Blue Banner */}
            <div className="bg-[#0780AA] py-6 lg:py-12 text-center px-4">
                <h2 className="text-[32px] lg:text-[64px] font-semibold text-white !leading-[1.2] lg:!leading-[48px]">
                    Let’s build better smiles, together.
                </h2>
            </div>

            {/* Main Footer Content */}
            <div className="container mx-auto px-4 lg:px-6 max-w-7xl py-8 lg:pt-20 lg:pb-12">
                <div className="flex flex-col lg:flex-row justify-between items-start gap-6 lg:gap-4 mb-6">
                    {/* Logo Section */}
                    <div className="w-full lg:w-3/4">
                        <img src="/images/logo.png" alt="Oralux" draggable={false} className="h-10 mb-0 lg:mb-6" />
                    </div>

                    {/* Links Columns */}
                    <div className="w-full lg:w-3/5 flex flex-wrap gap-12 lg:gap-16">
                        {/* Features Column */}
                        <div>
                            <h4 className="font-medium text-base text-[#353535] mb-2">Features</h4>
                            <ul className="space-y-[10px]">
                                {[
                                    { name: 'Feature A', path: '/feature1' },
                                    { name: 'Feature B', path: '/feature2' },
                                    { name: 'Feature C', path: '/feature3' },
                                    { name: 'Feature D', path: '/feature4' },
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link to={item.path} className="text-[#35353580] text-base hover:text-[#0780AA] font-normal transition-colors">{item.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Oralux Column */}
                        <div>
                            <h4 className="font-medium text-base text-[#353535] mb-2">Oralux</h4>
                            <ul className="space-y-[10px]">
                                {[
                                    { name: 'About Us', path: '/about' },
                                    { name: 'Contact', path: '/contact' },
                                    { name: 'Pricing', path: '/pricing' },
                                    { name: 'Schedule a demo', path: '/book-demo' }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link to={item.path} className="text-[#35353580] text-base hover:text-[#0780AA] font-normal transition-colors">{item.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources Column */}
                        <div>
                            <h4 className="font-medium text-base text-[#353535] mb-2">Resources</h4>
                            <ul className="space-y-[10px]">
                                {[
                                    { name: 'FAQs', path: '/faq' },
                                    { name: 'Privacy Policy', path: '/privacy-policy' },
                                    { name: 'Terms and Conditions', path: '/terms' }
                                ].map((item) => (
                                    <li key={item.name}>
                                        <Link to={item.path} className="text-[#35353580] text-base hover:text-[#0780AA] font-normal transition-colors">{item.name}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-200 pt-2 flex flex-col md:flex-row justify-between items-left gap-4">
                    <p className="text-[#6A7C94] text-sm leading-[22px] tracking-[-3%] text-left md:text-left">
                        © 2025 Oralux. All rights reserved.
                    </p>
                    <div className="flex items-center gap-3">
                        {/* Facebook Icon */}
                        <a href="https://www.facebook.com/OraluxDMS" target="_blank" className="text-[#6A7C94] hover:text-[#0780AA] transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 12C22 6.48 17.52 2 12 2C6.48 2 2 6.48 2 12C2 16.84 5.44 20.87 10 21.8V15H8V12H10V9.5C10 7.57 11.57 6 13.5 6H16V9H14C13.45 9 13 9.45 13 10V12H16V15H13V21.95C18.05 21.45 22 17.19 22 12Z" fill="#6A7C94" />
                            </svg>
                        </a>
                        {/* Instagram Icon */}
                        <a href="https://www.instagram.com/oraluxdms/" target="_blank" className="text-[#6A7C94] hover:text-[#0780AA] transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12.001 9C11.2054 9 10.4423 9.31607 9.87968 9.87868C9.31707 10.4413 9.001 11.2044 9.001 12C9.001 12.7956 9.31707 13.5587 9.87968 14.1213C10.4423 14.6839 11.2054 15 12.001 15C12.7966 15 13.5597 14.6839 14.1223 14.1213C14.6849 13.5587 15.001 12.7956 15.001 12C15.001 11.2044 14.6849 10.4413 14.1223 9.87868C13.5597 9.31607 12.7966 9 12.001 9ZM12.001 7C13.3271 7 14.5989 7.52678 15.5365 8.46447C16.4742 9.40215 17.001 10.6739 17.001 12C17.001 13.3261 16.4742 14.5979 15.5365 15.5355C14.5989 16.4732 13.3271 17 12.001 17C10.6749 17 9.40315 16.4732 8.46547 15.5355C7.52778 14.5979 7.001 13.3261 7.001 12C7.001 10.6739 7.52778 9.40215 8.46547 8.46447C9.40315 7.52678 10.6749 7 12.001 7ZM18.501 6.75C18.501 7.08152 18.3693 7.39946 18.1349 7.63388C17.9005 7.8683 17.5825 8 17.251 8C16.9195 8 16.6015 7.8683 16.3671 7.63388C16.1327 7.39946 16.001 7.08152 16.001 6.75C16.001 6.41848 16.1327 6.10054 16.3671 5.86612C16.6015 5.6317 16.9195 5.5 17.251 5.5C17.5825 5.5 17.9005 5.6317 18.1349 5.86612C18.3693 6.10054 18.501 6.41848 18.501 6.75ZM12.001 4C9.527 4 9.123 4.007 7.972 4.058C7.188 4.095 6.662 4.2 6.174 4.39C5.76583 4.54037 5.39672 4.78063 5.094 5.093C4.78127 5.39562 4.54066 5.76474 4.39 6.173C4.2 6.663 4.095 7.188 4.059 7.971C4.007 9.075 4 9.461 4 12C4 14.475 4.007 14.878 4.058 16.029C4.095 16.812 4.2 17.339 4.389 17.826C4.559 18.261 4.759 18.574 5.091 18.906C5.428 19.242 5.741 19.443 6.171 19.609C6.665 19.8 7.191 19.906 7.971 19.942C9.075 19.994 9.461 20 12 20C14.475 20 14.878 19.993 16.029 19.942C16.811 19.905 17.337 19.8 17.826 19.611C18.2342 19.4606 18.6033 19.2204 18.906 18.908C19.243 18.572 19.444 18.259 19.61 17.828C19.8 17.336 19.906 16.81 19.942 16.028C19.994 14.925 20 14.538 20 12C20 9.526 19.993 9.122 19.942 7.971C19.905 7.189 19.799 6.661 19.61 6.173C19.4596 5.76483 19.2194 5.39572 18.907 5.093C18.6044 4.78027 18.2353 4.53966 17.827 4.389C17.337 4.199 16.811 4.094 16.029 4.058C14.926 4.006 14.54 4 12 4M12 2C14.717 2 15.056 2.01 16.123 2.06C17.187 2.11 17.913 2.277 18.55 2.525C19.21 2.779 19.766 3.123 20.322 3.678C20.8307 4.17773 21.2242 4.78247 21.475 5.45C21.722 6.087 21.89 6.813 21.94 7.878C21.987 8.944 22 9.283 22 12C22 14.717 21.99 15.056 21.94 16.122C21.89 17.188 21.722 17.912 21.475 18.55C21.2242 19.2175 20.8307 19.8223 20.322 20.322C19.8223 20.8307 19.2175 21.2242 18.55 21.475C17.913 21.722 17.187 21.89 16.123 21.94C15.056 21.987 14.717 22 12 22C9.283 22 8.944 21.99 7.877 21.94C6.813 21.89 6.088 21.722 5.45 21.475C4.78247 21.2242 4.17773 20.8307 3.678 20.322C3.16931 19.8223 2.77582 19.2175 2.525 18.55C2.277 17.913 2.11 17.187 2.06 16.122C2.012 15.056 2 14.717 2 12C2 9.283 2.01 8.944 2.06 7.878C2.11 6.812 2.277 6.088 2.525 5.45C2.77582 4.78247 3.16931 4.17773 3.678 3.678C4.17773 3.16931 4.78247 2.77582 5.45 2.525C6.087 2.277 6.812 2.11 7.877 2.06C8.945 2.013 9.284 2 12.001 2" fill="#6A7C94" />
                            </svg>
                        </a>
                        {/* TikTok Icon */}
                        <a href="https://www.tiktok.com/@oraluxdms" target="_blank" className="text-gray-400 hover:text-[#0780AA] transition-colors">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16.5999 5.82C15.9165 5.03953 15.5398 4.0374 15.5399 3H12.4499V15.4C12.4266 16.0712 12.1434 16.7071 11.6602 17.1735C11.177 17.6399 10.5315 17.9004 9.85991 17.9C8.43991 17.9 7.25991 16.74 7.25991 15.3C7.25991 13.58 8.91991 12.29 10.6299 12.82V9.66C7.17991 9.2 4.15991 11.88 4.15991 15.3C4.15991 18.63 6.91991 21 9.84991 21C12.9899 21 15.5399 18.45 15.5399 15.3V9.01C16.7929 9.90985 18.2973 10.3926 19.8399 10.39V7.3C19.8399 7.3 17.9599 7.39 16.5999 5.82Z" fill="#6A7C94" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
