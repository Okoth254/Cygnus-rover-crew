"use client"

import { motion, HTMLMotionProps } from "framer-motion"
import { ReactNode } from "react"
import { motionTokens } from "@/lib/motionTokens"

interface AnimatedWrapperProps extends HTMLMotionProps<"div"> {
    children: ReactNode
    delay?: number
}

export function AnimatedWrapper({ children, delay = 0, ...props }: AnimatedWrapperProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: motionTokens.duration.slow, delay, ease: motionTokens.easeScout }}
            {...props}
        >
            {children}
        </motion.div>
    )
}
