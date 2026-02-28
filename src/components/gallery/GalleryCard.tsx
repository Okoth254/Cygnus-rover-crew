"use client"

import { GalleryImage } from "@/lib/types"
import Image from "next/image"
import { motion } from "framer-motion"
import { CaptionOverlay } from "./CaptionOverlay"
import { useState, useEffect } from "react"
import { motionTokens } from "@/lib/motionTokens"

interface GalleryCardProps {
    image: GalleryImage
    onClick: () => void
}

export function GalleryCard({ image, onClick }: GalleryCardProps) {
    // Generate a consistent random tilt between -3 and 3 degrees for the scrapbook feel
    const [tilt, setTilt] = useState(0)

    useEffect(() => {
        // Pseudo-random based on ID so it stays stable across renders
        const hash = image.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
        const randomTilt = ((hash % 7) - 3) // -3 to +3 degrees
        setTilt(randomTilt)
    }, [image.id])

    return (
        <motion.div
            layoutId={`gallery-wrapper-${image.id}`}
            className="relative cursor-pointer group origin-center perspective-1000"
            onClick={onClick}
            initial={{ rotateZ: tilt }}
            animate={{ rotateZ: tilt }}
            whileHover={{
                scale: 1.05,
                rotateZ: 0, // Straighten up on hover
                y: -10,
                transition: { duration: 0.4, ease: motionTokens.easeScout }
            }}
            style={{ rotateZ: tilt }}
        >
            {/* White Polaroid/Scrapbook Frame */}
            <motion.div
                layoutId={`gallery-img-${image.id}`}
                className="bg-white dark:bg-[#f4f4f4] p-3 pb-8 md:p-4 md:pb-12 shadow-lg drop-shadow-md hover:drop-shadow-2xl transition-all duration-300"
            >
                <div className="relative w-full aspect-auto h-auto min-h-[200px] overflow-hidden bg-gray-200">
                    <Image
                        src={image.src}
                        alt={image.caption}
                        width={800}
                        height={1000}
                        style={{ width: "100%", height: "auto" }}
                        className="transition-transform duration-700 ease-out group-hover:scale-110 sepia-[0.1] contrast-[1.05]"
                    />
                </div>

                {/* Handwritten style caption under the photo matching polaroid format */}
                <div className="absolute bottom-2 md:bottom-3 left-0 right-0 text-center px-4">
                    <p className="text-[#1a1a1a] font-serif italic text-sm md:text-base opacity-80 group-hover:opacity-100 transition-opacity">
                        {image.caption}
                    </p>
                </div>
            </motion.div>

            {/* We can hide the complex overlay on polaroids to let the physical form breathe, 
                but keeping it mounted for animation continuity if desired. */}
            <div className="hidden">
                <CaptionOverlay image={image} />
            </div>
        </motion.div>
    )
}

