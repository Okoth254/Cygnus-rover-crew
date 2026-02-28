"use client"

import { SectionHeader } from "@/components/ui/SectionHeader"
import ValuesGrid from "./ValuesGrid"
import { AnimatedWrapper } from "@/components/ui/AnimatedWrapper"

export default function MissionSection() {
    return (
        <AnimatedWrapper>
            <section className="py-24 px-6 md:px-12 bg-[#F9F7F1] transition-colors duration-500">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader
                        title="Our Mission"
                        subtitle="Where adventure begins and leaders are made. Character is built one challenge at a time."
                    />

                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-center leading-relaxed text-[#333] mb-16 font-light">
                        We empower youth and communities through structured scouting activities, outdoor adventures, and leadership development while nurturing a spirit of service and environmental stewardship.
                    </p>

                    <ValuesGrid />
                </div>
            </section>
        </AnimatedWrapper>
    )
}
