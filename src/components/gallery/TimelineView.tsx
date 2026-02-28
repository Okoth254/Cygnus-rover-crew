"use client"

import { GalleryEvent } from "@/lib/types"
import { motion } from "framer-motion"
import Image from "next/image"

export default function TimelineView({ events }: { events: GalleryEvent[] }) {
    return (
        <div className="relative max-w-4xl mx-auto py-12 px-6">
            {/* The central vertical line animated draw */}
            <motion.div
                className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-1 bg-gold/50 -ml-px origin-top transform md:-translate-x-1/2"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, margin: "0px" }}
                transition={{ duration: 1.5, ease: [0.65, 0, 0.35, 1] }} // easeTrail
            />

            {events.map((event, index) => {
                // Determine layout alternating left/right
                const isEven = index % 2 === 0

                return (
                    <motion.div
                        key={event.slug}
                        className={`relative flex flex-col md:flex-row items-center justify-between mb-24 ${isEven ? 'md:flex-row-reverse' : ''}`}
                        initial={{ opacity: 0, x: isEven ? 60 : -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} // easeScout
                    >
                        {/* Timeline Dot */}
                        <motion.div
                            className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-gold border-4 border-white shadow-lg z-10 hidden md:block"
                            style={{ x: "-50%" }}
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            transition={{ delay: 0.3, duration: 0.4 }}
                        />

                        {/* Content Area */}
                        <div className="w-full md:w-5/12 ml-12 md:ml-0 flex flex-col">
                            <div className={`flex flex-col ${isEven ? 'md:items-start' : 'md:items-end'} text-left ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                                <h3 className="text-2xl font-serif font-bold text-primary mb-2">
                                    {event.title}
                                </h3>
                                <p className="text-[#333] italic mb-4">
                                    {event.description}
                                </p>

                                {/* Timeline Mini Grid */}
                                <div className={`grid grid-cols-2 gap-2 w-full max-w-sm mt-4`}>
                                    {event.images.slice(0, 4).map(img => (
                                        <div key={img.id} className="relative aspect-square rounded-md overflow-hidden shadow-sm hover:scale-105 transition-transform duration-300 cursor-pointer">
                                            <Image
                                                src={img.src}
                                                alt={img.caption}
                                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Spacer for the other side */}
                        <div className="hidden md:block w-5/12" />
                    </motion.div>
                )
            })}
        </div>
    )
}
