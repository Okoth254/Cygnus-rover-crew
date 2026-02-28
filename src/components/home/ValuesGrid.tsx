"use client"

import { motion } from "framer-motion"
import { motionTokens } from "@/lib/motionTokens"

const values = [
    { title: "Leadership", description: "Confidence through responsibility." },
    { title: "Service", description: "Giving back to the community." },
    { title: "Resilience", description: "Strength through challenge." },
    { title: "Brotherhood", description: "Unity built through trust." }
]

export default function ValuesGrid() {
    const containerVariants = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.15
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.98 },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: motionTokens.duration.base, ease: motionTokens.easeScout }
        }
    }

    return (
        <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
        >
            {values.map((value, index) => (
                <motion.div
                    key={index}
                    variants={itemVariants}
                    whileHover={{ y: -6, scale: 1.03 }}
                    className="p-8 rounded-xl bg-white border border-gray-100 shadow-xl"
                >
                    <h3 className="text-2xl font-serif font-bold text-primary mb-3">{value.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{value.description}</p>
                </motion.div>
            ))}
        </motion.div>
    )
}
