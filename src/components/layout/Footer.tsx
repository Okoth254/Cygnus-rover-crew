import Link from "next/link"

export function Footer() {
    return (
        <footer className="bg-primary text-gold text-center p-4">
            <p className="mb-2">&copy; 2025 CYGNUS ROVER CREW. All rights reserved.</p>
            <div className="flex justify-center gap-4 font-semibold">
                <Link href="https://wa.link/ebsyne" className="text-gold hover:underline">
                    WhatsApp
                </Link>
                <Link
                    href="https://www.instagram.com/cygnus_rover?igsh=cGp1eThidzc2YmNn"
                    className="text-gold hover:underline"
                >
                    Instagram
                </Link>
                <Link
                    href="https://www.tiktok.com/@cygnusscoutsopencrew?_t=ZM-8y6m7xE7vQ0&_r=1"
                    className="text-gold hover:underline"
                >
                    Tiktok
                </Link>
                <Link
                    href="https://youtube.com/@cygnusrovercrew?si=mlHm8YYoET2urlDn"
                    className="text-gold hover:underline"
                >
                    Youtube
                </Link>
            </div>
        </footer>
    )
}
