"use client"

import { motion } from "framer-motion"
import { motionTokens } from "@/lib/motionTokens"

export default function GalleryHero() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-primary">
            {/* Background Parallax Zoom */}
            <motion.div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat z-0 origin-center mix-blend-overlay opacity-50"
                style={{ backgroundImage: "url('/images/cygnus005.jpg')" }}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
            />

            {/* Dark overlay for text readability matching brand */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/90 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: motionTokens.duration.hero, ease: motionTokens.easeScout }}
            />

            <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
                <motion.h1
                    className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 tracking-tight drop-shadow-xl"
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        ease: motionTokens.easeScout
                    }}
                >
                    Adventures That Build Character
                </motion.h1>
                <motion.p
                    className="text-xl md:text-3xl text-gold font-light tracking-wide drop-shadow-md"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        duration: 1,
                        delay: 0.3,
                        ease: motionTokens.easeScout
                    }}
                >
                    Explore Our Journey
                </motion.p>
            </div>

            {/* Scroll Indicator Pulse */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/50 flex justify-center p-2">
                    <motion.div
                        className="w-1.5 h-3 bg-gold rounded-full"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.8 }}
                    />
                </div>
            </motion.div>
        </section>
    )
}
