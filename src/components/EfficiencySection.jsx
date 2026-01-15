import React, { useState } from 'react';
import VideoModal from './VideoModal';

const EfficiencySection = () => {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    const handleOpenVideo = () => setIsVideoOpen(true);
    const handleCloseVideo = () => setIsVideoOpen(false);
    return (
        <>
            <section className="py-16 lg:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Dark Banner */}
                    <div className="bg-darkprimary rounded-3xl p-4 py-10 md:p-10 flex flex-col lg:flex-row justify-between items-start lg:items-center mb-24 relative overflow-hidden text-left">
                        <div className="max-w-3xl z-10 mb-8 lg:mb-0">
                            <h2 className="text-[32px] lg:text-[40px] font-semibold text-white mb-2 !leading-[1.2] lg:!leading-[36px]">
                                Your practice, elevated.
                            </h2>
                            <p className="text-white/50 text-base font-normal tracking-[0%] leading-[1.5]">
                                Smart tools that simplify tasks, enhance care delivery, and keep your clinic running at its best.
                            </p>
                        </div>
                        <div className="z-10">
                            <button
                                onClick={handleOpenVideo}
                                className="flex items-center gap-2 border border-white text-white px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
                                Watch How Oralux Works
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </button>

                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
                        {/* Left - Heading & Text */}
                        <div className="w-full lg:w-2/3">
                            <span className="font-normal text-base text-[#2E2E2E] mb-4 block">Return on efficiency</span>
                            <h2 className="text-[32px] lg:text-5xl font-semibold text-darkprimary mb-6 !leading-[1.2] lg:!leading-normal">
                                Maximize your clinic.
                            </h2>
                            <p className="font-normal text-base text-[#2E2E2E] leading-[1.4]">
                                Oralux helps clinics reduce manual workload, prevent errors, and streamline operations — translating into saved hours, reduced overhead, and better patient service.
                            </p>
                        </div>

                        {/* Right - Checklist */}
                        <div className="w-full lg:w-2/3 space-y-12">
                            {/* Item 1 */}
                            <div className="flex gap-4">
                                <div className="shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Accelerate value from day one</h3>
                                    <p className="font-normal text-xl tracking-[0%] leading-[1.4]">Oralux is ready out of the box. No steep learning curve or complex setup.</p>
                                </div>
                            </div>
                            {/* Item 2 */}
                            <div className="flex gap-4">
                                <div className="shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Reduce administrative workload</h3>
                                    <p className="font-normal text-xl tracking-[0%] leading-[1.4]">Automation and smart workflows eliminate repetitive manual tasks — from filing to invoicing.</p>
                                </div>
                            </div>
                            {/* Item 3 */}
                            <div className="flex gap-4">
                                <div className="shrink-0 mt-1">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white">
                                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2">Keep your operations lean</h3>
                                    <p className="font-normal text-xl tracking-[0%] leading-[1.4]">Oralux eliminates the need for extra staff, custom builds, or technical teams.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <VideoModal
                isOpen={isVideoOpen}
                onClose={handleCloseVideo}
                videoSrc="/videos/oralux.mp4"
            />
        </>
    );
};

export default EfficiencySection;
