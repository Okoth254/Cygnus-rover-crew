"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/Button"
import Image from "next/image"
import Link from "next/link"
import { motionTokens } from "@/lib/motionTokens"

interface AdventureCardProps {
    title: string
    caption: string
    image: string
    link: string
}

export default function AdventureCard({ title, caption, image, link }: AdventureCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: motionTokens.duration.slow, ease: motionTokens.easeScout }}
            whileHover={{ y: -8, scale: 1.03 }}
            className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer aspect-[4/3] sm:aspect-video md:aspect-[4/3] transform-gpu"
        >
            <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
            />

            {/* Persistent gradient overlay for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8">
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-white drop-shadow-md transform transition-transform duration-300 group-hover:-translate-y-2">
                    {title}
                </h3>

                <p className="mt-2 text-white/90 font-light text-lg drop-shadow-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                    {caption}
                </p>

                <div className="mt-6 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 delay-75">
                    <Link href={link}>
                        <Button variant="outline-gold" className="border-2 text-white border-white hover:bg-white hover:text-primary">
                            Discover the Story
                        </Button>
                    </Link>
                </div>
            </div>
        </motion.div>
    )
}
