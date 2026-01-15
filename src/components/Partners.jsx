const Partners = () => {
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

    return (
        <section className="bg-white py-12 px-4">
            <div className="container mx-auto max-w-7xl">
                {/* Heading */}
                <p className="text-center text-black mb-8 text-sm md:text-base font-normal">
                    Join 10,000+ dental clinics using Oralux to simplify and streamline their daily operations.
                </p>

                {/* Partner Logos */}
                <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
                    <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-infinite-scroll">
                        {partners.map((partner, index) => (
                            <li key={`${partner.name}-${index}`}>
                                <div className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                                    <img
                                        src={partner.logo}
                                        alt={partner.name}
                                        className="h-6 md:h-8 object-contain"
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
                                        className="h-6 md:h-8 object-contain"
                                        draggable={false}
                                    />
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Partners;
