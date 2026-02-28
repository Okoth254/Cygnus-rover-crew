export type GalleryImage = {
    id: string
    src: string
    caption: string
    story?: string
    year?: string
}

export type GalleryEvent = {
    slug: string
    title: string
    description: string
    coverImage: string
    images: GalleryImage[]
}
