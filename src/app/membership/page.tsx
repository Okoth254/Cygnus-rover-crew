import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

export default function MembershipPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="Membership Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Join Our Scouts Crew
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Adventure, leadership, and service await you. Become a member today.
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">How to Join</h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed text-[#333] mb-8">
                    Whether you are a youth looking to explore the outdoors, learn new
                    skills, and make lifelong friends, or an adult ready to volunteer and
                    mentor, our Scouts Crew welcomes you. Fill out the membership form and
                    submit your parental consent form if under 18.
                </p>
                <a href="/docs/membership form.pdf" download>
                    <Button variant="outline-gold">Download membership Form (PDF)</Button>
                </a>
            </section>

            <section className="py-12 px-8 bg-[#F9F7F1]">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[180px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/sam.jpg"
                                alt="Benefits"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl text-primary mb-2 font-bold">Benefits</h3>
                            <p className="text-sm text-[#333]">
                                Leadership development, outdoor adventures, skill-building, and
                                community service opportunities.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[180px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/volunteer.jpg"
                                alt="Volunteer"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl text-primary mb-2 font-bold">Volunteer</h3>
                            <p className="text-sm text-[#333]">
                                Adults can join as volunteers to mentor, support camps, and lead
                                activities within the crew.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[180px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/membershipfees.jpg"
                                alt="Fees"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl text-primary mb-2 font-bold">
                                Membership fees
                            </h3>
                            <p className="text-sm text-[#333]">
                                Our Yearly contributions ensures that we meet our operational
                                expenses.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-[10px] overflow-hidden shadow-md text-center flex flex-col h-full">
                        <div className="relative h-[180px] w-full border-b-[3px] border-gold">
                            <Image
                                src="/images/friendships.jpg"
                                alt="Friendships"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl text-primary mb-2 font-bold">
                                Friendships
                            </h3>
                            <p className="text-sm text-[#333]">
                                Its always fun and interactive when you meet new faces.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">Join Now</h2>
                <p className="max-w-3xl mx-auto text-lg mb-8 text-[#333]">
                    Use the link below to fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" out the online membership application. We
                    will contact you with the next steps after reviewing your submission.
                </p>
                <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSdR3SRoDV6NSace5zkQ6npd7yKIgnIP4LSIBEwdwdur6EmuXQ/viewform?usp=header"
                    target="_blank"
                >
                    <Button size="lg">Fill Membership Form</Button>
                </Link>
            </section>
        </>
    )
}
