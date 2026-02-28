"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { getEventData } from "@/lib/galleryData"
import MasonryGrid from "@/components/gallery/MasonryGrid"
import { ImageModal } from "@/components/gallery/ImageModal"
import { SectionHeader } from "@/components/ui/SectionHeader"
import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { ChevronLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

export default function EventPage() {
    const params = useParams()
    const eventSlug = params.event as string
    const event = getEventData(eventSlug)

    const [modalOpen, setModalOpen] = useState(false)
    const [currentIndex, setCurrentIndex] = useState(0)

    if (!event) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-4xl font-serif text-primary mb-4">Story Not Found</h1>
                <p className="text-gray-600 mb-8">The story you are looking for hasn't been written yet or may have been moved.</p>
                <Link href="/gallery">
                    <Button>Return to Gallery</Button>
                </Link>
            </div>
        )
    }

    const handleImageClick = (img: any) => {
        const idx = event.images.findIndex(i => i.id === img.id)
        setCurrentIndex(idx)
        setModalOpen(true)
    }

    return (
        <AnimatePresence mode="wait">
            <motion.main
                key={eventSlug}
                className="bg-white dark:bg-[#0d1b2a] min-h-screen py-32 px-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }} // easeTrail
            >
                <div className="max-w-7xl mx-auto">
                    <Link href="/gallery" className="inline-flex items-center text-gray-500 hover:text-gold mb-12 transition-colors">
                        <ChevronLeft size={20} className="mr-2" />
                        Back to all stories
                    </Link>

                    <SectionHeader title={event.title} subtitle={event.description} align="left" />

                    <div className="mt-12">
                        <MasonryGrid images={event.images} onImageClick={handleImageClick} />
                    </div>
                </div>

                {modalOpen && (
                    <ImageModal
                        images={event.images}
                        currentIndex={currentIndex}
                        onClose={() => setModalOpen(false)}
                        onNavigate={setCurrentIndex}
                    />
                )}
            </motion.main>
        </AnimatePresence>
    )
}
