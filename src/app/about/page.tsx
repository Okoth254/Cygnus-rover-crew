import Image from "next/image"
import { Button } from "@/components/ui/Button"

export default function AboutPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="About Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        About Our Scouts Crew
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Building leaders, fostering service, and exploring the outdoors
                        together.
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">
                    Our History & Values
                </h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed text-[#333]">
                    Founded to empower youth through outdoor adventure, leadership, and
                    service, our Scouts Crew has grown into a family that champions
                    environmental stewardship and community impact while nurturing skills
                    for life.
                </p>
            </section>

            <section className="py-12 px-8 bg-[#F9F7F1]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[200px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/history.jpg" // Note: Assets need to be verified
                                alt="Our Journey"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl text-primary mb-3 font-bold">
                                Our Journey
                            </h3>
                            <p className="text-[#333]">
                                From humble beginnings to impactful projects and national camps,
                                learn about our milestones.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[200px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/leaders.jpg"
                                alt="Our Values"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl text-primary mb-3 font-bold">
                                Our Values
                            </h3>
                            <p className="text-[#333]">
                                Service, leadership, teamwork, respect, and resilience form the
                                core of our crew culture.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[200px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/affiliation.jpg"
                                alt="Charter & Affiliation"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl text-primary mb-3 font-bold">
                                Charter & Affiliation
                            </h3>
                            <p className="text-[#333]">
                                We are officially chartered under the Kenya Scouts Association
                                with direct community support.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">
                    Meet Our Dedicated Crew
                </h2>
                <p className="max-w-3xl mx-auto text-lg mb-12 text-[#333]">
                    Our Passionate leaders and committed members of our crew in their
                    personal and collective journeys.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 flex flex-col items-center">
                        <div className="relative w-full h-[200px] mb-4 border-b-[3px] border-gold">
                            <Image
                                src="/images/leaders.jpg"
                                alt="Anniversary"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <h3 className="text-xl text-primary font-bold mb-2">Anniversary</h3>
                        <p className="text-[#333]">Our Leaders.</p>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 flex flex-col items-center">
                        <div className="relative w-full h-[200px] mb-4 border-b-[3px] border-gold">
                            <Image
                                src="/images/cygnus001.jpg"
                                alt="Meetings"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <h3 className="text-xl text-primary font-bold mb-2">Meetings</h3>
                        <p className="text-[#333]">Bi-weekly meetings.</p>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md p-6 flex flex-col items-center">
                        <div className="relative w-full h-[200px] mb-4 border-b-[3px] border-gold">
                            <Image
                                src="/images/cygnus002.jpg"
                                alt="Service"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <h3 className="text-xl text-primary font-bold mb-2">Service</h3>
                        <p className="text-[#333]">Duty</p>
                    </div>
                </div>
            </section>
        </>
    )
}
