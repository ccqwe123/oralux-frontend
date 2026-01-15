import React from 'react';
import { Link } from 'react-router-dom';

const PricingSection = () => {
    return (
        <section className="py-16 lg:py-20 bg-white">
            <div className="container mx-auto px-4 max-w-7xl">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-16 gap-8">
                    <div>
                        <div className="max-w-3xl">
                            <div className="inline-block bg-[#deecf2] text-[#0780aa] text-xs font-normal px-3 py-2 rounded-full uppercase tracking-wider mb-6">
                                Our Plans & Pricing
                            </div>
                            <h2 className="text-[32px] lg:text-5xl font-semibold text-[#2E2E2E] mb-6 !leading-[1.2] md:leading-tight">
                                Simple terms. No hidden fees.
                            </h2>
                        </div>
                        <div className="max-w-2xl">
                            <p className="text-[#2E2E2E] text-base leading-[120%]">
                                Find the right plan for your practice and start optimizing your workflow today. No hidden fees, no long setup — just everything you need to get started.
                            </p>
                        </div>
                    </div>
                    <div className="shrink-0">
                        <Link to="/pricing" draggable={false} className="bg-primary text-white p-[6px] pl-4 rounded-full font-normal flex items-center gap-2 hover:bg-[#066c90] transition-all text-lg">
                            View Plans & Pricing
                            <div className="bg-white rounded-full p-3">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M1 8H15M15 8L8 1M15 8L8 15" stroke="#0780AA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>

                            </div>
                        </Link>
                    </div>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">

                    {/* Radiant Plan (Popular) */}
                    <div className="group bg-white rounded-3xl p-6 relative border border-gray-200 transition-all duration-300 hover:border-[#0780AA] hover:shadow-[0px_0px_12px_0px_#A4E8FF]">
                        <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-[32px] font-regular">Radiant</h3>
                            <span className="flex flex-row gap-2 justify-center items-center bg-[#cde6ee] text-[#0780aa] text-sm font-normal px-2 py-1 rounded border border-[#92c7da]">
                                Popular
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.46446 7.82701C3.62065 7.93843 3.80776 7.99824 3.99962 7.99806C4.19148 7.99788 4.37848 7.93772 4.53446 7.82601C4.69038 7.70946 4.80889 7.54994 4.87546 7.36701L5.22246 6.30001C5.30569 6.04862 5.4465 5.82016 5.63366 5.63283C5.82082 5.44549 6.04915 5.30447 6.30046 5.22101L7.38646 4.86801C7.56858 4.80268 7.72557 4.68178 7.83524 4.52237C7.94491 4.36297 8.00172 4.17314 7.99763 3.9797C7.99354 3.78625 7.92876 3.59899 7.81245 3.44436C7.69614 3.28974 7.53418 3.17558 7.34946 3.11801L6.28046 2.77201C6.02889 2.68891 5.80023 2.54816 5.61271 2.36099C5.4252 2.17383 5.28403 1.94542 5.20046 1.69401L4.84746 0.610008C4.7834 0.431001 4.66545 0.276238 4.50983 0.167003C4.35422 0.0577692 4.16858 -0.000570284 3.97846 8.33508e-06C3.78561 -0.000812336 3.59738 0.0589884 3.44037 0.17096C3.28336 0.282932 3.1655 0.441414 3.10346 0.624008L2.74746 1.71401C2.66386 1.95797 2.52617 2.17986 2.34468 2.36308C2.16319 2.5463 1.94262 2.6861 1.69946 2.77201L0.615459 3.12301C0.434367 3.187 0.277749 3.3059 0.167432 3.46313C0.0571155 3.62035 -0.00140521 3.80808 2.56258e-05 4.00014C0.00145646 4.1922 0.0627675 4.37904 0.175415 4.5346C0.288062 4.69017 0.446433 4.80672 0.628459 4.86801L1.69546 5.21501C1.94737 5.29917 2.17622 5.44086 2.36386 5.62885C2.55149 5.81683 2.69276 6.04594 2.77646 6.29801L3.12846 7.37801C3.19146 7.55801 3.30946 7.71501 3.46546 7.82601M2.00646 4.26001L1.15146 3.99501L2.01546 3.71401C2.41004 3.57806 2.76774 3.35249 3.06046 3.05501C3.35246 2.75501 3.57246 2.39501 3.70446 1.99901L3.96946 1.14001L4.24946 2.00201C4.38207 2.40214 4.60653 2.76566 4.90485 3.06347C5.20318 3.36128 5.5671 3.5851 5.96746 3.71701L6.84746 3.98601L5.98746 4.26601C5.58677 4.39822 5.22265 4.6225 4.9243 4.92085C4.62595 5.2192 4.40167 5.58332 4.26946 5.98401L4.00446 6.84101L3.72546 5.98201C3.59355 5.58066 3.3693 5.21587 3.07074 4.91696C2.77219 4.61806 2.40765 4.39238 2.00646 4.26001ZM8.53346 11.848C8.66926 11.9446 8.83183 11.9963 8.99846 11.996C9.16638 11.9943 9.32962 11.9405 9.4656 11.8419C9.60157 11.7434 9.70357 11.6051 9.75746 11.446L10.0055 10.684C10.0585 10.526 10.1485 10.381 10.2655 10.263C10.3825 10.145 10.5275 10.056 10.6855 10.004L11.4575 9.75201C11.6171 9.69726 11.7554 9.5934 11.8525 9.45531C11.9495 9.31721 12.0004 9.15194 11.9979 8.98316C11.9953 8.81438 11.9395 8.65073 11.8383 8.51563C11.7371 8.38053 11.5957 8.28091 11.4345 8.23101L10.6705 7.98201C10.5125 7.92909 10.3689 7.84036 10.251 7.72274C10.133 7.60512 10.0438 7.46181 9.99046 7.30401L9.73846 6.53001C9.68424 6.37105 9.58138 6.23319 9.44444 6.13596C9.3075 6.03873 9.14343 5.98707 8.97549 5.98829C8.80755 5.9895 8.64425 6.04354 8.50874 6.14275C8.37322 6.24195 8.27237 6.38129 8.22046 6.54101L7.97346 7.30301C7.92252 7.45966 7.83609 7.60244 7.72092 7.72021C7.60575 7.83799 7.46494 7.92758 7.30946 7.98201L6.53346 8.23501C6.416 8.27585 6.30967 8.34351 6.22293 8.43262C6.13618 8.52173 6.07141 8.62984 6.03375 8.74836C5.99608 8.86688 5.98657 8.99255 6.00596 9.11539C6.02535 9.23823 6.07312 9.35485 6.14546 9.45601C6.24446 9.59601 6.38446 9.70101 6.54546 9.75601L7.30846 10.003C7.46695 10.0564 7.61087 10.1459 7.72887 10.2644C7.84688 10.383 7.93574 10.5273 7.98846 10.686L8.24146 11.46C8.29624 11.6165 8.39828 11.7521 8.53346 11.848ZM7.61946 9.05501L7.44146 8.99601L7.62546 8.93201C7.92872 8.82703 8.20372 8.65362 8.42916 8.42523C8.6546 8.19684 8.82442 7.9196 8.92546 7.61501L8.98346 7.43701L9.04346 7.61801C9.14556 7.92449 9.31764 8.20298 9.54606 8.43141C9.77449 8.65983 10.053 8.83191 10.3595 8.93401L10.5545 8.99701L10.3745 9.05601C10.0673 9.15847 9.78822 9.33126 9.55957 9.5606C9.33093 9.78993 9.15899 10.0695 9.05746 10.377L8.99846 10.558L8.94046 10.377C8.83946 10.0686 8.66737 9.78827 8.43808 9.55863C8.20878 9.32899 7.92871 9.15647 7.62046 9.05501" fill="#0780AA" />
                                </svg>
                            </span>
                        </div>
                        <p className="text-black/50 text-lg font-medium mb-6">For clinics aiming for precision and growth.</p>

                        <ul className="space-y-1 mb-6">
                            {[
                                "Book, reschedule, and receive automatic reminders.",
                                "Record and visualize patient treatments.",
                                "Securely store unlimited patient records and files.",
                                "Track clinic performance with smart insights.",
                                "Add and manage staff logins with basic permissions.",
                                "Generate prescriptions and documents in just a click."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-base font-medium">
                                    <svg className="w-6 h-6 text-[#1A1A1A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full bg-white text-primary border border-primary py-3 rounded-full font-medium text-lg transition-colors mb-6 group-hover:bg-[#0780AA] group-hover:text-white">
                            Choose this plan
                        </button>

                        <div className="flex items-baseline gap-1">
                            <div>
                                <span className="text-xl font-normal">P</span>
                                <span className="text-[40px] font-semibold text-black">999.00</span>
                            </div>
                            <span className="text-xl font-normal">/month</span>
                        </div>
                        <p className="text-black/60 text-base">Pause or cancel anytime.</p>
                    </div>

                    {/* Infinity Plan */}
                    <div className="group bg-white rounded-3xl p-6 border border-gray-200 transition-all duration-300 hover:border-[#0780AA] hover:shadow-[0px_0px_12px_0px_#A4E8FF]">
                        <div className="mb-2">
                            <h3 className="text-[32px] font-regular">Infinity</h3>
                        </div>
                        <p className="text-black/50 text-lg font-medium mb-6">Limitless access to all system features.</p>

                        <ul className="space-y-1 mb-6">
                            {[
                                "Showcase your clinic online with a professional website.",
                                "Take control of your finances effortlessly.",
                                "Keep your clinic inventory under control.",
                                "Manage dentist commissions easily.",
                                "Add more users and grow your team effortlessly.",
                                "Stay on top of patient payments and billing."
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-2 text-base font-medium">
                                    <svg className="w-6 h-6 text-[#1A1A1A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full bg-white text-primary border border-primary py-3 rounded-full font-medium text-lg transition-colors mb-8 group-hover:bg-[#0780AA] group-hover:text-white">
                            Choose this plan
                        </button>

                        <div className="flex items-baseline gap-1">
                            <div>
                                <span className="text-xl font-normal">P</span>
                                <span className="text-[40px] font-semibold text-black">1,499.00</span>
                            </div>
                            <span className="text-xl font-normal">/month</span>
                        </div>
                        <p className="text-gray-400 text-xs mt-1">Pause or cancel anytime.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
