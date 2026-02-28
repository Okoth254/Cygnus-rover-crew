"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"
import { DarkModeToggle } from "@/components/ui/DarkModeToggle"
import { motionTokens } from "@/lib/motionTokens"

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/membership", label: "Membership" },
    { href: "/projects", label: "Projects" },
    { href: "/events", label: "Events" },
    { href: "/donations", label: "Donate" },
    { href: "/contact", label: "Contact" },
    { href: "/news", label: "News" },
    { href: "/gallery", label: "Gallery" },
    { href: "/resources", label: "Resources" },
]

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false)

    // Framer Motion Scroll Hooks
    const { scrollY } = useScroll()

    // Transform padding: default p-4 (1rem) -> p-2 (0.5rem)
    const padding = useTransform(scrollY, [0, 50], ["1rem", "0.5rem"])

    // Transform background color to add blur/transparency
    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ["var(--color-primary)", "rgba(26, 77, 46, 0.85)"]
    )

    // Dynamic shadow on scroll
    const boxShadow = useTransform(scrollY, [0, 50], ["none", "0 4px 6px -1px rgba(0, 0, 0, 0.1)"])

    // Transform logo scale
    const logoScale = useTransform(scrollY, [0, 50], [1, 0.8])

    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed top-0 left-0 right-0 flex items-center justify-between z-50 transition-all backdrop-blur-md"
            style={{
                padding,
                backgroundColor,
                boxShadow
            }}
            transition={{ duration: motionTokens.duration.base, ease: motionTokens.easeScout }}
        >
            <Link href="/" className="logo">
                <motion.div style={{ scale: logoScale }} className="origin-left">
                    <Image
                        src="/images/logo.png"
                        alt="Scouts Crew Logo"
                        width={50}
                        height={50}
                        className="h-[50px] w-auto"
                        style={{ width: "auto", height: "auto" }}
                    />
                </motion.div>
            </Link>

            <button
                className="text-gold text-2xl bg-none border-none cursor-pointer md:hidden"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Menu"
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
                <ul className="flex gap-4 list-none m-0 p-0">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <Link
                                href={link.href}
                                className="relative text-white no-underline font-semibold p-2 transition-colors duration-300 hover:text-gold after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-0 hover:after:w-full after:h-[2px] after:bg-gold after:transition-all after:duration-300"
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
                <DarkModeToggle />
            </div>

            {/* Mobile Menu */}
            <div
                className={cn(
                    "absolute top-[100%] right-4 bg-primary/95 flex-col items-start w-[200px] p-4 rounded-lg md:hidden transition-all duration-300 ease-in-out origin-top-right",
                    isOpen ? "flex opacity-100 scale-100" : "hidden opacity-0 scale-95"
                )}
            >
                <div className="w-full flex justify-end mb-4">
                    <DarkModeToggle />
                </div>
                <ul className="w-full flex flex-col gap-2 list-none m-0 p-0">
                    {navLinks.map((link) => (
                        <li key={link.href} className="w-full">
                            <Link
                                href={link.href}
                                className="text-white no-underline font-semibold block w-full py-2 hover:text-gold"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </motion.nav>
    )
}
