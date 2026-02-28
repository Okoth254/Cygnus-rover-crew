"use client"

import { GalleryImage } from "@/lib/types"
import { GalleryCard } from "./GalleryCard"
import { AnimatedWrapper } from "../ui/AnimatedWrapper"

interface MasonryGridProps {
    images: GalleryImage[]
    onImageClick: (image: GalleryImage) => void
}

export default function MasonryGrid({ images, onImageClick }: MasonryGridProps) {
    return (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4 px-4">
            {images.map((img, index) => (
                <div key={img.id} className="break-inside-avoid">
                    <AnimatedWrapper delay={0.05 * (index % 10)}>
                        <GalleryCard image={img} onClick={() => onImageClick(img)} />
                    </AnimatedWrapper>
                </div>
            ))}
        </div>
    )
}
