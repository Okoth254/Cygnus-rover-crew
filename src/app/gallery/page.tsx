"use client"

import { useState } from "react"
import GalleryHero from "@/components/gallery/GalleryHero"
import ViewToggle from "@/components/gallery/ViewToggle"
import TimelineView from "@/components/gallery/TimelineView"
import StorySection from "@/components/gallery/StorySection"
import { galleryEvents } from "@/lib/galleryData"
import { SectionHeader } from "@/components/ui/SectionHeader"
import { motion, AnimatePresence } from "framer-motion"

export default function GalleryPage() {
    const [view, setView] = useState<"grid" | "timeline">("grid")

    return (
        <main className="bg-white min-h-screen text-[#333] transition-colors duration-500">
            <GalleryHero />

            <section className="py-24 px-6 max-w-7xl mx-auto">
                <SectionHeader
                    title="Our Journey"
                    subtitle="Switch between curated story collections and a chronological timeline of our growth."
                />

                <ViewToggle view={view} onChange={setView} />

                <div className="relative w-full">
                    <AnimatePresence mode="wait">
                        {view === "grid" ? (
                            <motion.div
                                key="grid"
                                initial={{ opacity: 0, scale: 1.02 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // easeScout
                            >
                                <StorySection events={galleryEvents} />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="timeline"
                                initial={{ opacity: 0, scale: 1.02 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.98 }}
                                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} // easeScout
                            >
                                <TimelineView events={galleryEvents} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>
        </main>
    )
}
