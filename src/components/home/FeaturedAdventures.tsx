"use client"

import { SectionHeader } from "@/components/ui/SectionHeader"
import AdventureCard from "./AdventureCard"

const featuredAdventures = [
    {
        title: "Into the Wild",
        caption: "Under the stars, we learned resilience.",
        image: "/images/camp.jpg",
        link: "/gallery/into-the-wild"
    },
    {
        title: "Serving With Purpose",
        caption: "giving back to the community that raised us.",
        image: "/images/volunteer.jpg",
        link: "/gallery/service-projects"
    },
    {
        title: "Trail of Courage",
        caption: "Conquering peaks and personal limits.",
        image: "/images/gallery003.jpg",
        link: "/gallery/trail-of-courage"
    },
    {
        title: "Brotherhood Around the Fire",
        caption: "Bonds forged in the heat of the campfire.",
        image: "/images/friendships.jpg",
        link: "/gallery/brotherhood-fire"
    }
]

export default function FeaturedAdventures() {
    return (
        <section className="py-24 px-6 md:px-12 bg-white transition-colors duration-500">
            <div className="max-w-7xl mx-auto">
                <SectionHeader
                    title="Featured Adventures"
                    subtitle="Moments That Shape Leaders. Step into the journeys that defined our year."
                />

                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mt-16">
                    {featuredAdventures.map((adventure, index) => (
                        <AdventureCard key={index} {...adventure} />
                    ))}
                </div>
            </div>
        </section>
    )
}
