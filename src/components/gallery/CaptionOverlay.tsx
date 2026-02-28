import { GalleryImage } from "@/lib/types"

export function CaptionOverlay({ image }: { image: GalleryImage }) {
    return (
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
            <h4 className="text-gold font-bold text-lg mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                {image.caption}
            </h4>
            {image.story && (
                <p className="text-white/90 text-sm italic transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75 line-clamp-2">
                    {image.story}
                </p>
            )}
        </div>
    )
}
