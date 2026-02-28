import type { PropsWithChildren } from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"

export function Layout({ children }: PropsWithChildren) {
    return (
        <div className="flex flex-col min-h-screen">
            <header>
                <Navbar />
            </header>
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    )
}
