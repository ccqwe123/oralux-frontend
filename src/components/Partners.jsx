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
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                    {partners.map((partner) => (
                        <div key={partner.name} className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                            <img
                                src={partner.logo}
                                alt={partner.name}
                                className="h-6 md:h-6 object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
