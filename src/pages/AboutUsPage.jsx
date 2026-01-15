import React from 'react';
import Footer from '../components/Footer';
import usePageTitle from '../hooks/usePageTitle';

const AboutUs = () => {
    usePageTitle('About Us');
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="py-16 md:py-20 bg-[#F8FAFC]">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
                        {/* Left Content */}
                        <div className="md:w-1/2">
                            <h1 className="text-3xl md:text-4xl lg:text-[64px] !leading-[64px] font-semibold text-[#1A1A1A] mb-3">
                                We are Oralux
                            </h1>
                            <p className="text-black/60 text-sm md:text-lg">
                                A Dental Management System made for the Philippines.
                            </p>
                        </div>
                        {/* Right Image - 544x419 */}
                        <div className="md:w-1/2 flex justify-end">
                            <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:w-[544px] md:h-[419px]">
                                <img src="/images/heroplaceholder.png" draggable={false} alt="About Oralux" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    {/* Centered Paragraph */}
                    <p className="text-center text-[#1A1A1A] text-base md:text-[32px] py-16 !leading-[120%] mb-12 md:mb-16 max-w-[944px] mx-auto">
                        This is a sample paragraph used as placeholder text. It provides a sense of how written content will look within a layout without relying on the final copy. You can replace this text with your actual content once it becomes available.
                    </p>

                    {/* 2x2 Image Grid - 608x436 each */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                        <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:h-[436px]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="About 1" className="w-full h-full object-cover" />
                        </div>
                        <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:h-[436px]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="About 2" className="w-full h-full object-cover" />
                        </div>
                        <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:h-[436px]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="About 3" className="w-full h-full object-cover" />
                        </div>
                        <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full md:h-[436px]">
                            <img src="/images/heroplaceholder.png" draggable={false} alt="About 4" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 md:py-20 bg-white">
                <div className="container mx-auto px-6 max-w-[1290px] text-center">
                    {/* Bold Heading */}
                    <h2 className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-black mb-6 !leading-tight !tracking-[0%]">
                        <span className="font-semibold">This is a sample paragraph used as placeholder text.</span>{' '}
                        <span className="font-normal text-black">It provides a sense of how written content will look within a layout without relying on the final copy.</span>
                    </h2>

                    {/* Description */}
                    <p className="text-black/60 text-base md:text-2xl leading-relaxed mb-8 max-w-4xl mx-auto py-2">
                        This is a sample paragraph used as placeholder text. It provides a sense of how written content will look within a layout without relying on the final copy. You can replace this text with your actual content once it becomes available.
                    </p>

                    {/* Contact Button */}
                    <button className="bg-white text-primary border border-primary px-8 py-3 rounded-full font-medium hover:bg-primary hover:text-white transition mb-12">
                        Contact us
                    </button>

                    {/* Wide Image */}
                    <div className="rounded-2xl overflow-hidden bg-[#E5E5E5] w-full aspect-[2/1]">
                        <img src="/images/heroplaceholder.png" draggable={false} alt="About Oralux CTA" className="w-full h-full object-cover" />
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default AboutUs;
