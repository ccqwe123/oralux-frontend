import React from 'react';
import { Link } from 'react-router-dom';

const PlatformSection = () => {
    return (
        <section className="py-16 lg:py-20 bg-white">
            {/* Header */}
            <div className="text-center mb-16 px-4">
                <div className="text-center mb-8">
                    <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider">
                        Features made to empower you
                    </div>
                </div>
                <h2 className="text-[32px] lg:text-6xl font-semibold text-[#1A1A1A] !leading-[1.2] md:!leading-tight">
                    Your Entire Clinic.<br />
                    One Platform.
                </h2>
            </div>

            <div className="container mx-auto px-4 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Card 1 */}
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-shadow duration-300 flex flex-col">
                        <div className="p-8">
                            <h3 className="text-primary text-2xl font-normal mb-3">Document Management</h3>
                            <p className="text-gray-500 text-lg font-normal leading-[100% tracking-[0%]">
                                Store and generate dental documents with customizable templates.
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

                    {/* Card 2 */}
                    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-shadow duration-300 flex flex-col">
                        <div className="p-8">
                            <h3 className="text-primary text-2xl font-normal mb-3">Comprehensive Reports</h3>
                            <p className="text-gray-500 text-lg font-normal leading-[100% tracking-[0%]">
                                View key reports for patients, doctors, appointments, sales, and finances.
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

                    {/* Card 3 - Full Width CTA */}
                    <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 lg:p-8 transition-shadow flex flex-col items-center lg:flex-row gap-12">
                        <div className="w-full lg:w-1/2 text-left">
                            <p className="text-black/50 text-base md:text-lg mb-3 font-regular">We'll make it easy for you</p>
                            <h3 className="text-2xl md:text-[40px] font-semibold text-[#2E2E2E] mb-8 leading-tight">
                                Run your Dental Clinic with the tools you need.
                            </h3>
                            <Link to="/book-demo" className="bg-primary text-white p-[6px] pl-4 rounded-full font-medium inline-flex items-center gap-2 hover:bg-[#066c90] transition-all text-base md:text-lg">
                                Book a demo
                                <div className="bg-white rounded-full p-3">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="#0780AA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                            </Link>
                        </div>
                        <div className="w-full lg:w-1/2 md:block hidden">
                            {/* Checkerboard Placeholder */}
                            <div className="w-full h-80 bg-gray-50 rounded-xl overflow-hidden relative">
                                <div className="absolute inset-0 bg-[linear-gradient(45deg,#ccc_25%,transparent_25%,transparent_75%,#ccc_75%,#ccc),linear-gradient(45deg,#ccc_25%,transparent_25%,transparent_75%,#ccc_75%,#ccc)] bg-[length:20px_20px] bg-[position:0_0,10px_10px] opacity-20"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PlatformSection;
