"use client"

import { GalleryImage } from "@/lib/types"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { useEffect } from "react"

interface ImageModalProps {
    images: GalleryImage[]
    currentIndex: number
    onClose: () => void
    onNavigate: (newIndex: number) => void
}

export function ImageModal({ images, currentIndex, onClose, onNavigate }: ImageModalProps) {
    const currentImage = images[currentIndex]

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
            if (e.key === "ArrowLeft") onNavigate((currentIndex - 1 + images.length) % images.length)
            if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % images.length)
        }
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [currentIndex, images.length, onClose, onNavigate])

    // Prevent body scroll
    useEffect(() => {
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [])

    if (!currentImage) return null

    return (
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }} // easeCampfire
                onClick={onClose}
            >
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-white/50 hover:text-gold transition-colors z-50 p-2"
                >
                    <X size={32} />
                </button>

                <button
                    onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex - 1 + images.length) % images.length) }}
                    className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold transition-colors p-4 hidden md:block z-50"
                >
                    <ChevronLeft size={48} />
                </button>

                <motion.div
                    layoutId={`gallery-wrapper-${currentImage.id}`}
                    className="relative w-full max-w-5xl h-[70vh] md:h-[85vh] flex flex-col items-center justify-center"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="relative w-full h-full">
                        <Image
                            src={currentImage.src}
                            alt={currentImage.caption}
                            fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                            className="object-contain"
                            priority
                        />
                    </div>

                    <motion.div
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/60 to-transparent p-6 text-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-serif font-bold text-gold mb-2">{currentImage.caption}</h3>
                        {currentImage.story && (
                            <p className="text-white/80 max-w-2xl mx-auto italic">{currentImage.story}</p>
                        )}
                        {currentImage.year && (
                            <span className="inline-block mt-2 text-xs font-mono text-white/50 tracking-widest">{currentImage.year}</span>
                        )}
                    </motion.div>
                </motion.div>

                <button
                    onClick={(e) => { e.stopPropagation(); onNavigate((currentIndex + 1) % images.length) }}
                    className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 text-white/50 hover:text-gold transition-colors p-4 hidden md:block z-50"
                >
                    <ChevronRight size={48} />
                </button>
            </motion.div>
        </AnimatePresence>
    )
}
