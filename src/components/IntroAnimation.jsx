import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const IntroAnimation = ({ onComplete }) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        // Wait for 2.2 seconds before starting the exit animation
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 2200);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence onExitComplete={onComplete}>
            {isVisible && (
                <motion.div
                    key="intro-overlay"
                    initial={{ y: 0 }}
                    exit={{
                        y: '-100%',
                        transition: {
                            duration: 0.8,
                            ease: [0.76, 0, 0.24, 1] // Custom bezier for smooth "curtain" feel
                        }
                    }}
                    className="fixed inset-0 z-[100] bg-primary flex items-center justify-center overflow-hidden cursor-default"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            transition: {
                                duration: 0.8,
                                ease: "easeOut",
                                delay: 0.2
                            }
                        }}
                        className="flex flex-col items-center"
                    >
                        <div className="relative mb-4">
                            <motion.div
                                animate={{ rotate: 180 }}
                                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                                className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center relative"
                            >
                                <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                                <Sparkles className="text-white w-10 h-10 md:w-14 md:h-14" fill="currentColor" />
                            </motion.div>
                        </div>

                        <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter flex items-baseline gap-2">
                            Rollin
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", stiffness: 300, delay: 1 }}
                                className="w-3 h-3 md:w-5 md:h-5 rounded-full bg-secondary block"
                            />
                        </h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.8 }}
                            transition={{ delay: 1.2, duration: 0.5 }}
                            className="mt-4 text-white/80 font-bold tracking-widest uppercase text-sm md:text-base"
                        >
                            Taste the Happiness
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default IntroAnimation;
