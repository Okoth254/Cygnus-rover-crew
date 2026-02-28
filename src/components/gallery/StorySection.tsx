"use client"

import { GalleryEvent } from "@/lib/types"
import { AnimatedWrapper } from "../ui/AnimatedWrapper"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "../ui/Button"

export default function StorySection({ events }: { events: GalleryEvent[] }) {
    return (
        <section className="py-24 px-6 md:px-12 bg-[#F9F7F1] transition-colors duration-500">
            <div className="max-w-7xl mx-auto flex flex-col gap-24">
                {events.map((event, index) => {
                    const isEven = index % 2 === 0

                    const containerVariants = {
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }

                    const itemVariants = {
                        hidden: { opacity: 0, y: 40 },
                        show: {
                            opacity: 1,
                            y: 0,
                            transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } // easeScout
                        }
                    }

                    return (
                        <AnimatedWrapper
                            key={event.slug}
                            className={`flex flex-col md:flex-row gap-12 items-center ${isEven ? "" : "md:flex-row-reverse"}`}
                        >
                            {/* Text Content */}
                            <motion.div
                                className="flex-1 space-y-6"
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: "-50px" }}
                            >
                                <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-serif font-bold text-primary">
                                    {event.title}
                                </motion.h2>
                                <motion.p variants={itemVariants} className="text-lg md:text-xl text-gray-700 font-light italic border-l-4 border-gold pl-4">
                                    "{event.description}"
                                </motion.p>
                                <motion.div variants={itemVariants} className="pt-4">
                                    <Link href={`/gallery/${event.slug}`}>
                                        <Button variant="outline-gold" size="lg" className="border-2 rounded-md hover:bg-gold hover:text-white">
                                            View Story
                                        </Button>
                                    </Link>
                                </motion.div>
                            </motion.div>

                            {/* Image Preview Grid (Shows first 3) */}
                            <motion.div
                                className="flex-1 grid grid-cols-2 gap-4"
                                variants={containerVariants}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: "-50px" }}
                            >
                                <motion.div variants={itemVariants} className="col-span-2 relative aspect-[16/9] rounded-xl overflow-hidden shadow-lg group">
                                    <Image
                                        src={event.coverImage}
                                        alt={event.title}
                                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    />
                                </motion.div>
                                {event.images.slice(0, 2).map((img) => (
                                    <motion.div variants={itemVariants} key={img.id} className="relative aspect-square rounded-lg overflow-hidden shadow-md group">
                                        <Image
                                            src={img.src}
                                            alt={img.caption}
                                            fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatedWrapper>
                    )
                })}
            </div>
        </section>
    )
}
