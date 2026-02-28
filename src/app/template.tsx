"use client"
import { AnimatePresence, motion } from "framer-motion"
import { motionTokens } from "@/lib/motionTokens"

export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: motionTokens.easeTrail }}
            >
                {children}
            </motion.div>
        </AnimatePresence>
    )
}
