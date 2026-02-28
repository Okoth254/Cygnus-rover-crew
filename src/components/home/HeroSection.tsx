"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import Image from "next/image"
import Link from "next/link"
import { motionTokens } from "@/lib/motionTokens"

export default function HeroSection() {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-primary">
            {/* Background Image Parallax Zoom */}
            <motion.div
                className="absolute inset-0 z-0 origin-center"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 8, ease: "easeOut" }}
            >
                <Image
                    src="/images/cygnus005.jpg"
                    alt="Sunrise over mountain ridge"
                    fill
                    sizes="100vw"
                    className="object-cover"
                    priority
                />
            </motion.div>

            {/* Cinematic Overlay - Warm Golden Light cutting through morning mist */}
            <motion.div
                className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/50 to-primary/95 z-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, ease: motionTokens.easeScout }}
            />

            {/* Warm sunlight overlay */}
            <div className="absolute inset-0 bg-gold/10 mix-blend-overlay z-10" />

            {/* Content */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, delay: 0.2, ease: motionTokens.easeScout }}
                className="relative z-20 text-center max-w-4xl px-6"
            >
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-white drop-shadow-xl mb-6">
                    Adventures That Build Character
                </h1>

                <p className="mt-6 text-xl md:text-3xl font-light text-gold drop-shadow-md opacity-90">
                    Explore the journey. Live the values. Lead the future.
                </p>

                <div className="mt-12 flex flex-col sm:flex-row justify-center gap-6">
                    <Link href="/membership">
                        <Button variant="gold" size="lg" className="w-full sm:w-auto text-lg px-8">Join the Scouts</Button>
                    </Link>
                    <Link href="/gallery">
                        <Button variant="outline-gold" size="lg" className="w-full sm:w-auto text-lg px-8 border-2 bg-black/20 backdrop-blur-sm">Explore Gallery</Button>
                    </Link>
                </div>
            </motion.div>

            {/* Scroll Indicator Pulse */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 1 }}
            >
                <div className="w-[30px] h-[50px] rounded-full border-2 border-white/40 flex justify-center p-2">
                    <motion.div
                        className="w-1.5 h-3 bg-gold rounded-full"
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    />
                </div>
            </motion.div>
        </section>
    )
}
