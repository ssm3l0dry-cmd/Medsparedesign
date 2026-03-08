import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const reviewsData = [
    {
        id: 1,
        title: 'Facial Rejuvenation',
        color: 'bg-[#f4e4d4]',
        before: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop',
        after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
        time: 'Due 30 minutes ago'
    },
    {
        id: 2,
        title: 'Lip Enhancement',
        color: 'bg-[#d8f4e2]',
        before: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
        after: 'https://images.unsplash.com/photo-1524316652415-397a6bbafbb4?q=80&w=800&auto=format&fit=crop',
        time: 'Due 20 minutes ago'
    },
    {
        id: 3,
        title: 'Body Contouring',
        color: 'bg-[#f8d0d6]',
        before: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop',
        after: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?q=80&w=800&auto=format&fit=crop',
        time: 'Due now'
    },
    {
        id: 4,
        title: 'Skin Resurfacing',
        color: 'bg-[#d2d8f4]',
        before: 'https://images.unsplash.com/photo-1554034483-04fda0d3507b?q=80&w=800&auto=format&fit=crop',
        after: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?q=80&w=800&auto=format&fit=crop',
        time: 'Due 10 minutes from now'
    },
];

export default function ReviewsPage() {
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [splitPos, setSplitPos] = useState(50);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleMouseLeave = () => {
        timeoutRef.current = setTimeout(() => {
            setHoveredId(null);
        }, 400);
    };

    const handleMouseEnter = (id: number) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        setHoveredId(id);
    };

    const activeReview = reviewsData.find(r => r.id === hoveredId);

    return (
        <div className="relative w-full h-[calc(100vh-3.5rem)] bg-white overflow-hidden flex flex-col items-center">

            {/* Title section - static behind the overlay */}
            <div className="w-full flex flex-col items-center pt-24 px-4 z-0">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-sans font-bold text-gray-900 tracking-tight text-center mb-8"
                >
                    Real Results, <br />
                    Real Confidence.
                </motion.h1>
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-black text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-gray-800 transition-colors"
                >
                    View Full Gallery
                </motion.button>
            </div>

            {/* Background Phones Row */}
            <div className="absolute -bottom-24 left-0 right-0 flex justify-center items-end gap-2 md:gap-4 px-4 lg:px-12 w-full h-[60vh] pointer-events-none">
                {reviewsData.map(review => {
                    const isHidden = hoveredId === review.id;
                    return (
                        <div key={`wrapper-${review.id}`} className="w-[22%] min-w-[150px] max-w-[320px] h-[85%] pointer-events-auto origin-bottom cursor-pointer transform hover:-translate-y-4 transition-transform duration-300"
                            onMouseEnter={() => handleMouseEnter(review.id)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <motion.div
                                layoutId={`phone-${review.id}`}
                                className={`w-full h-full bg-gray-900 rounded-t-[2.5rem] md:rounded-t-[3.5rem] p-[3%] sm:p-[4%] md:p-[5%] pb-0 shadow-xl ${isHidden ? 'opacity-0' : 'opacity-100'}`}
                            >
                                <div className={`relative w-full h-full bg-white rounded-t-[2rem] md:rounded-t-[3rem] overflow-hidden ${review.color}`}>
                                    {/* Notch */}
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-5 bg-gray-900 rounded-b-2xl z-20" />

                                    {/* Before Content */}
                                    <div className="absolute inset-0 z-10 p-5 pt-12 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-gray-900 font-semibold text-sm md:text-lg mix-blend-color-burn">{review.title}</h3>
                                            <p className="text-gray-600 text-[10px] md:text-sm mt-1 mix-blend-color-burn">BEFORE</p>
                                        </div>
                                    </div>
                                    <img src={review.before} alt="Before" className="absolute inset-0 w-full h-full object-cover" />
                                </div>
                            </motion.div>
                        </div>
                    );
                })}
            </div>

            {/* Expanded Phone Overlay */}
            <AnimatePresence>
                {hoveredId && activeReview && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 flex items-center justify-center bg-white/40 backdrop-blur-md px-4"
                    >
                        <motion.div
                            layoutId={`phone-${activeReview.id}`}
                            className="w-full max-w-[260px] md:max-w-[300px] aspect-[9/19] bg-gray-900 rounded-[3.5rem] md:rounded-[4rem] p-3 md:p-4 relative shadow-2xl cursor-pointer"
                            onMouseEnter={() => handleMouseEnter(activeReview.id)}
                            onMouseLeave={(e) => {
                                setSplitPos(50);
                                handleMouseLeave();
                            }}
                            onMouseMove={(e) => {
                                const rect = e.currentTarget.getBoundingClientRect();
                                const y = e.clientY - rect.top;
                                const pos = (y / rect.height) * 100;
                                setSplitPos(Math.min(Math.max(pos, 20), 80));
                            }}
                            onClick={() => setHoveredId(null)}
                        >
                            <div className="relative w-full h-full bg-black rounded-[2.5rem] md:rounded-[3.2rem] overflow-hidden z-10 group select-none">
                                {/* Notch */}
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-6 bg-gray-900 rounded-b-3xl z-40 shadow-inner" />

                                {/* Base Layer - Before Image (Full size) */}
                                <img src={activeReview.before} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />

                                {/* Top Layer - After Image with dynamic clip path */}
                                <motion.div
                                    className="absolute inset-0 z-20"
                                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                                    animate={{ clipPath: `inset(${splitPos}% 0 0 0)` }}
                                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                                >
                                    <img src={activeReview.after} className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
                                </motion.div>

                                {/* Divider Line */}
                                <motion.div
                                    className="absolute left-0 right-0 h-[2px] bg-white z-30 shadow-[0_0_15px_rgba(0,0,0,0.8)] pointer-events-none"
                                    initial={{ top: "100%" }}
                                    animate={{ top: `${splitPos}%` }}
                                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                                >
                                    {/* Thumb marker */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-4 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-200">
                                        <div className="flex gap-1">
                                            <div className="w-[2px] h-2 bg-gray-400 rounded-full" />
                                            <div className="w-[2px] h-2 bg-gray-400 rounded-full" />
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Labels */}
                                <div className="absolute top-8 left-6 z-10 pointer-events-none">
                                    <span className="text-white text-xs font-bold tracking-widest uppercase drop-shadow-md">Before</span>
                                </div>
                                <div className="absolute bottom-8 left-6 z-30 pointer-events-none">
                                    <span className="text-white text-[10px] md:text-xs font-bold tracking-widest uppercase drop-shadow-md bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20">After</span>
                                </div>

                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}
