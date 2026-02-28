"use client"

import Image from "next/image"
import { Button } from "@/components/ui/Button"
import { useState } from "react"

export default function ContactPage() {
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setStatus("submitting")

        const formData = new FormData(e.currentTarget)
        // Netlify expects form data in x-www-form-urlencoded format for custom submissions
        // The form-name field is crucial for Netlify to identify the form
        const data = new URLSearchParams(formData as any).toString()

        try {
            // Submit to the static forms.html file, Netlify will intercept it
            await fetch("/forms.html", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: data,
            })
            setStatus("success")
        } catch (error) {
            console.error("Form submission error:", error)
            setStatus("error")
        }
    }

    return (
        <>
            <section className="relative bg-[#1A4D2E] text-gold text-center py-16 px-8 min-h-[400px] flex flex-col items-center justify-center">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="/images/logo.png"
                        alt="Contact Hero"
                        fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain opacity-20"
                    />
                    <div className="absolute inset-0 bg-[#1A4D2E]/80" />
                </div>
                <div className="relative z-10 max-w-4xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-md">
                        Contact Cygnus Rover Crew
                    </h1>
                    <p className="text-xl md:text-2xl text-white drop-shadow-md">
                        We&apos;d love to hear from you! Reach out to join, collaborate, or
                        learn more about our projects.
                    </p>
                </div>
            </section>

            <section className="py-16 px-8 bg-white text-center">
                <h2 className="text-3xl text-primary font-bold mb-8">Get in Touch</h2>

                {status === "success" ? (
                    <div className="max-w-lg mx-auto p-8 border border-green-200 bg-green-50 rounded-xl text-green-800">
                        <h3 className="text-2xl font-bold mb-2">Thank You!</h3>
                        <p>Your message has been sent successfully. We&apos;ll get back to you soon.</p>
                        <Button
                            onClick={() => setStatus("idle")}
                            variant="primary"
                            className="mt-6 border-green-600 text-green-600 hover:bg-green-100"
                        >
                            Send another message
                        </Button>
                    </div>
                ) : (
                    <form
                        name="contact"
                        onSubmit={handleSubmit}
                        className="max-w-lg mx-auto flex flex-col gap-4 text-left"
                    >
                        <input type="hidden" name="form-name" value="contact" />

                        {status === "error" && (
                            <div className="p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg mb-4">
                                Something went wrong. Please try again or contact us directly.
                            </div>
                        )}

                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="font-semibold text-[#333]">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Your Name"
                                required
                                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="font-semibold text-[#333]">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Your Email"
                                required
                                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="font-semibold text-[#333]">
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Your Message"
                                rows={6}
                                required
                                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-sans"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={status === "submitting"}
                            className="mt-4"
                        >
                            {status === "submitting" ? "Sending..." : "Send Message"}
                        </Button>
                    </form>
                )}

                <div className="mt-16">
                    <h3 className="text-2xl text-primary font-bold mb-4">Find Us</h3>
                    <p className="max-w-2xl mx-auto text-[#333] mb-8">
                        Our scouts meet on the first sunday of every month at Uhuru gardens.
                        Come and see what we are working on and how you can get involved.
                    </p>
                    <div className="max-w-4xl mx-auto rounded-xl overflow-hidden shadow-lg h-[350px]">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8183999999996!2d36.81307241575898!3d-1.2839995999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d6640e3d4b%3A0x4e934e24a7d5b91!2sUhuru%20Gardens!5e0!3m2!1sen!2ske!4v1620000000000!5m2!1sen!2ske"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                        />
                    </div>
                </div>
            </section>
        </>
    )
}
