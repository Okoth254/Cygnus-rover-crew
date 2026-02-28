import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

export default function ProjectsPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="Projects Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Our Projects & Initiatives
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Discover the impactful projects our Scouts Crew is leading in the
                        community
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-12">
                    Active Projects
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
                    <article className="bg-white rounded-[10px] overflow-hidden shadow-md text-center pb-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                        <div className="relative h-[250px] w-full">
                            <Image
                                src="/images/treeplanting.jpg"
                                alt="Tree Planting Initiative"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl text-primary mb-3 font-bold">
                                Tree Planting Initiative
                            </h3>
                            <p className="text-[#333] mb-4">
                                We are working towards planting 500 trees by the end of the year
                                to promote a greener environment.
                            </p>
                            <progress
                                className="w-[80%] h-4 appearance-none rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary"
                                value="50"
                                max="500"
                            />
                            <div className="mt-6">
                                <Link
                                    href="https://docs.google.com/forms/d/e/1FAIpQLSdR3SRoDV6NSace5zkQ6npd7yKIgnIP4LSIBEwdwdur6EmuXQ/viewform?usp=header"
                                    target="_blank"
                                >
                                    <Button>Volunteer Now</Button>
                                </Link>
                            </div>
                        </div>
                    </article>

                    <article className="bg-white rounded-[10px] overflow-hidden shadow-md text-center pb-6 transition-all hover:-translate-y-1 hover:shadow-xl">
                        <div className="relative h-[250px] w-full">
                            <Image
                                src="/images/membershipfees.jpg"
                                alt="Scout Training Sessions"
                                fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                                className="object-cover"
                            />
                        </div>
                        <div className="p-6">
                            <h3 className="text-2xl text-primary mb-3 font-bold">
                                Scout Training Sessions
                            </h3>
                            <p className="text-[#333] mb-4">
                                Regular first aid, knot-tying, and outdoor survival skill
                                sessions for our scouts and community youth.
                            </p>
                            <progress
                                className="w-[80%] h-4 appearance-none rounded-full overflow-hidden [&::-webkit-progress-bar]:bg-gray-200 [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary"
                                value="6"
                                max="10"
                            />
                            <div className="mt-6">
                                <Link
                                    href="https://docs.google.com/forms/d/e/1FAIpQLSdR3SRoDV6NSace5zkQ6npd7yKIgnIP4LSIBEwdwdur6EmuXQ/viewform?usp=header"
                                    target="_blank"
                                >
                                    <Button>Volunteer Now</Button>
                                </Link>
                            </div>
                        </div>
                    </article>
                </div>

                <p className="text-lg text-[#333]">
                    Join our initiatives to build a better community and empower the next
                    generation of leaders.
                </p>
            </section>
        </>
    )
}
