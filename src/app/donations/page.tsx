"use client"

import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { Button } from "@/components/ui/Button"

export default function DonationsPage() {
    return (
        <>
            <Script
                src="https://www.paypal.com/sdk/js?client-id=BAALSsaLJyXYEZ1rgUe-zMNfXIfDePg42stQs8gWWF-m8RuPvmYfLxJPNdmOzJyZsIfKlfQxCKoSjkFlnc&components=hosted-buttons&disable-funding=venmo&currency=USD"
                strategy="lazyOnload"
                onLoad={() => {
                    // @ts-ignore - paypal is injected by script
                    if (window.paypal && window.paypal.HostedButtons) {
                        try {
                            // @ts-ignore
                            const button = window.paypal.HostedButtons({
                                hostedButtonId: "MQM3VEALJ6JX2",
                            });

                            // Only render if container is empty to avoid Invalid layout error or double rendering
                            const container = document.getElementById("paypal-container-MQM3VEALJ6JX2");
                            if (container && container.innerHTML === "") {
                                button.render("#paypal-container-MQM3VEALJ6JX2").catch((err: any) => {
                                    console.warn("PayPal render warning:", err);
                                });
                            }
                        } catch (err) {
                            console.warn("PayPal initialization warning:", err);
                        }
                    }
                }}
            />

            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/cygnus005.jpg"
                        alt="Donations Hero"
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover opacity-40 mix-blend-overlay"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/60" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Support Our Crew
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        Help us empower youth and strengthen our community through scouting
                        initiatives
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-6">
                    Donate & Support
                </h2>
                <p className="max-w-3xl mx-auto text-lg leading-relaxed text-[#333] mb-8">
                    Your contributions directly support scout training, community
                    projects, and safe camping experiences for youth in our community.
                </p>

                <div className="bg-[#F9F7F1] p-8 rounded-lg max-w-2xl mx-auto mb-12 shadow-sm">
                    <h3 className="text-2xl text-primary font-bold mb-4">
                        Sponsorship Tiers
                    </h3>
                    <ul className="text-left space-y-3 inline-block">
                        <li className="text-lg">
                            🌱 <strong>Seed Supporter</strong> (KSH 500) - Supplies for one
                            scout.
                        </li>
                        <li className="text-lg">
                            🔥 <strong>Fire Builder</strong> (KSH 1000) - Supports a training
                            session.
                        </li>
                        <li className="text-lg">
                            🏕️ <strong>Camp Champion</strong> (KSH 2000) - Supports a full
                            camping trip for a scout.
                        </li>
                    </ul>
                </div>

                <h3 className="text-2xl text-primary font-bold mb-4">
                    How Funds Are Used
                </h3>
                <p className="max-w-3xl mx-auto text-[#333] mb-12">
                    We maintain transparency by providing Monthly reports on how donations
                    are allocated towards programs, equipment, and community service
                    projects.{" "}
                    <Link
                        href="/docs/transparency_report.pdf"
                        target="_blank"
                        className="text-primary font-semibold underline hover:text-gold"
                    >
                        View our latest transparency report here.
                    </Link>
                </p>

                <h3 className="text-2xl text-primary font-bold mb-6">Ways to Donate</h3>

                <div className="flex flex-col items-center gap-6">
                    <div className="w-full max-w-[300px] min-h-[50px] flex justify-center">
                        {/* PayPal Container */}
                        <div id="paypal-container-MQM3VEALJ6JX2" className="w-full"></div>
                    </div>

                    <Link href="https://mpesa.com/YOURMPESALINK" target="_blank">
                        <Button variant="outline-gold">Donate via M-Pesa</Button>
                    </Link>
                </div>

                <p className="mt-8 text-sm text-[#333]">
                    Thank you for supporting the next generation of leaders and
                    changemakers.
                </p>
            </section>
        </>
    )
}
