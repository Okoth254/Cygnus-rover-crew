"use client"

import { Button } from "@/components/ui/Button"
import Link from "next/link"
import { motion } from "framer-motion"
import { motionTokens } from "@/lib/motionTokens"

export default function CTASection() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: motionTokens.duration.slow }}
            className="py-24 px-6 text-center bg-primary text-white overflow-hidden relative"
        >
            {/* Subtle glowing orb effect imitating a digital campfire */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#FFC107]/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-3xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easeScout }}
                    className="text-4xl md:text-5xl font-serif font-bold text-gold drop-shadow-sm"
                >
                    Ready to Begin Your Own Adventure?
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15, duration: motionTokens.duration.slow, ease: motionTokens.easeScout }}
                    className="mt-6 text-xl md:text-2xl font-light text-gray-300"
                >
                    Join a community built on courage, service, and leadership.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: motionTokens.duration.base }}
                    className="mt-12 flex flex-col sm:flex-row justify-center gap-6"
                >
                    <Link href="/membership">
                        <Button variant="gold" size="lg" className="w-full sm:w-auto px-10 text-lg">Join Today</Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline-gold" size="lg" className="w-full sm:w-auto px-10 text-lg border-2">Contact Us</Button>
                    </Link>
                </motion.div>
            </div>
        </motion.section>
    )
}
