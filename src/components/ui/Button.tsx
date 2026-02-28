import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "gold" | "outline-gold"
    size?: "default" | "sm" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "default", ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-md font-bold transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
                    /* Base styles from CSS: padding: 0.75rem 1.5rem; border-radius: 5px; */
                    "rounded-[5px]",
                    {
                        "bg-primary text-gold hover:bg-[#163e25]": variant === "primary",
                        "bg-gold text-primary hover:bg-[#e6c200]": variant === "gold",
                        "bg-transparent border-2 border-gold text-gold hover:bg-gold hover:text-primary":
                            variant === "outline-gold",
                        "h-10 px-6 py-3": size === "default",
                        "h-8 px-4 text-sm": size === "sm",
                        "h-12 px-8 text-lg": size === "lg",
                    },
                    className
                )}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }
