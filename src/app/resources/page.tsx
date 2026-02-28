import Image from "next/image"
import { Button } from "@/components/ui/Button"

export default function ResourcesPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="Resources Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Scouts Resources
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Download handbooks, training materials, and badge trackers to
                        support your scouting journey.
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-12">Downloads</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                    {resources.map((resource, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[12px] p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center border border-gray-100"
                        >
                            <h3 className="text-xl text-primary font-bold mb-3">
                                {resource.title}
                            </h3>
                            <p className="text-sm text-[#333] mb-6 flex-grow">
                                {resource.description}
                            </p>
                            <a href={resource.link} download className="mt-auto">
                                <Button>Download PDF</Button>
                            </a>
                        </div>
                    ))}
                </div>

                <p className="text-[#333]">
                    Have a resource suggestion? Let us know through our contact page to
                    keep empowering our crew and community.
                </p>
            </section>
        </>
    )
}

const resources = [
    {
        title: "Jasiri Scout Handbook",
        description:
            "Essential rovering guide for new and current scouts covering skills, laws, and codes.",
        link: "/docs/The_Kenya_Scouts_Association,_JASIRI_HAND_BOOK_(2)[1].pdf",
    },
    {
        title: "Scout Leaders Handbook",
        description:
            "An important resource material for scout leaders covering all the aspects of ideal scouting.",
        link: "/docs/scoutleadershandbook.pdf",
    },
    {
        title: "Wood Badge Training",
        description:
            "Learn the basics of the wood badge, learn more about conservation projects and community engagement.",
        link: "/docs/Woodbadge.pdf",
    },
    {
        title: "Scout Handbook for all ages",
        description:
            "Learn the essentials of scouting, with a deeper dive into scouting history,principles,law and promise.",
        link: "/resources/first_aid_training.pdf", // Note: Original link was resources/..., need to verify if file exists or moved
    },
    {
        title: "Knot-Tying Guide",
        description:
            "Master essential knots for camping, rescue, and adventure activities.",
        link: "/docs/lashes.pdf", // Fixed typo from lashes.pdf .pdf
    },
    {
        title: "Progress Tracker",
        description:
            "Track your progress on badge achievements with this progress record.",
        link: "/resources/badge_tracker.pdf",
    },
]
