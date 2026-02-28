import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/Button"

export default function EventsPage() {
    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="Events Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" 
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Upcoming Events
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Stay updated with our crew&apos;s activities, camps, and community
                        service projects
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">Event Calendar</h2>
                <p className="max-w-3xl mx-auto text-lg text-[#333] mb-8">
                    Check our upcoming events below and RSVP to participate actively with
                    your crew.
                </p>

                <div className="max-w-4xl mx-auto border-3 border-primary rounded-xl overflow-hidden shadow-lg mb-8">
                    <iframe
                        src="https://calendar.google.com/calendar/embed?src=cygnusrover%40gmail.com&ctz=Africa%2FNairobi"
                        style={{ border: 0 }}
                        width="100%"
                        height="600"
                        frameBorder="0"
                        scrolling="no"
                        className="w-full min-h-[400px] md:min-h-[600px]"
                    />
                </div>

                <p className="max-w-2xl mx-auto text-lg text-[#333] mb-8">
                    If you would love to join us for team building this coming weekend,
                    there will be swimming, games and even dancing.
                </p>

                <Link
                    href="https://docs.google.com/forms/d/e/1FAIpQLSfbGMEgPgBE76_nwPsRrycBiWDPP-cxlehkdbK1fO9LBM4a-Q/viewform?usp=dialog"
                    target="_blank"
                >
                    <Button size="lg">RSVP Now</Button>
                </Link>
            </section>
        </>
    )
}
