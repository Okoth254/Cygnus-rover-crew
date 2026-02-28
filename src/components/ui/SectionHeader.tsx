import { AnimatedWrapper } from "./AnimatedWrapper"

interface SectionHeaderProps {
    title: string
    subtitle?: string
    align?: "left" | "center" | "right"
}

export function SectionHeader({ title, subtitle, align = "center" }: SectionHeaderProps) {
    const alignClasses = {
        left: "text-left items-start",
        center: "text-center items-center mx-auto",
        right: "text-right items-end ml-auto"
    }

    return (
        <AnimatedWrapper className={`flex flex-col mb-12 max-w-3xl ${alignClasses[align]}`}>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-4 relative inline-block">
                {title}
                <span className="block w-12 h-1 bg-gold mt-4 rounded-full"></span>
            </h2>
            {subtitle && (
                <p className="text-lg text-gray-700">
                    {subtitle}
                </p>
            )}
        </AnimatedWrapper>
    )
}
