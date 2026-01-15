import React, { useState, useRef, useEffect } from 'react';

const LazyImage = ({
    src,
    alt = '',
    className = '',
    draggable = false,
    eager = false, // Set to true for above-the-fold images
    ...props
}) => {
    const [isLoaded, setIsLoaded] = useState(false);
    const [isInView, setIsInView] = useState(eager);
    const imgRef = useRef(null);

    useEffect(() => {
        if (eager) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsInView(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '50px' } // Start loading 50px before entering viewport
        );

        if (imgRef.current) {
            observer.observe(imgRef.current);
        }

        return () => observer.disconnect();
    }, [eager]);

    return (
        <div ref={imgRef} className={`relative overflow-hidden ${className}`} {...props}>
            {/* Skeleton placeholder */}
            <div
                className={`absolute inset-0 bg-gray-200 transition-opacity duration-300 ${isLoaded ? 'opacity-0' : 'opacity-100'
                    }`}
            />

            {/* Actual image */}
            {isInView && (
                <img
                    src={src}
                    alt={alt}
                    draggable={draggable}
                    loading={eager ? 'eager' : 'lazy'}
                    onLoad={() => setIsLoaded(true)}
                    className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'
                        }`}
                />
            )}
        </div>
    );
};

export default LazyImage;
