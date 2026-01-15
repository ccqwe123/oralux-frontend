import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

const VideoModal = ({ isOpen, onClose, videoSrc }) => {
    // Lock body scroll and handle layout shift
    useEffect(() => {
        if (isOpen) {
            const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
            document.body.style.paddingRight = `${scrollbarWidth}px`;
            document.body.style.overflow = 'hidden';
        } else {
            // Delay restoring overflow to match animation duration
            const timer = setTimeout(() => {
                document.body.style.overflow = 'unset';
                document.body.style.paddingRight = '0px';
            }, 300);
            return () => clearTimeout(timer);
        }
        return () => {
            document.body.style.overflow = 'unset';
            document.body.style.paddingRight = '0px';
        };
    }, [isOpen]);

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="relative w-full max-w-5xl mx-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute z-50 top-0 right-0 text-white hover:text-primary transition-colors focus:outline-none"
                            aria-label="Close video"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        {/* Video Container */}
                        <div className="relative pt-[56.25%] bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 group/video">
                            <video
                                className="absolute inset-0 w-full h-full object-cover"
                                src={videoSrc}
                                autoPlay
                                loop
                                controls={false}
                                playsInline
                                onClick={(e) => {
                                    e.stopPropagation();
                                    e.target.paused ? e.target.play() : e.target.pause();
                                }}
                            />

                            {/* Custom Fullscreen Button */}
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const video = e.currentTarget.parentElement.querySelector('video');
                                    if (video.requestFullscreen) {
                                        video.requestFullscreen();
                                    } else if (video.webkitRequestFullscreen) { /* Safari */
                                        video.webkitRequestFullscreen();
                                    } else if (video.msRequestFullscreen) { /* IE11 */
                                        video.msRequestFullscreen();
                                    }
                                }}
                                className="absolute bottom-6 right-6 z-20 text-white/70 hover:text-white bg-black/40 hover:bg-black/60 backdrop-blur-sm rounded-lg p-2 transition-all opacity-0 group-hover/video:opacity-100 focus:opacity-100"
                                aria-label="Enter fullscreen"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                                </svg>
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default VideoModal;
