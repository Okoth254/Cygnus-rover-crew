"use client"

import { Button } from "../ui/Button"
import { LayoutGrid, ListTree } from "lucide-react"

interface ViewToggleProps {
    view: "grid" | "timeline"
    onChange: (view: "grid" | "timeline") => void
}

export default function ViewToggle({ view, onChange }: ViewToggleProps) {
    return (
        <div className="flex justify-center mb-12">
            <div className="bg-gray-100 p-1 rounded-full inline-flex">
                <button
                    onClick={() => onChange("grid")}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${view === "grid"
                        ? "bg-white text-primary shadow-md"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    <LayoutGrid size={18} />
                    Grid View
                </button>
                <button
                    onClick={() => onChange("timeline")}
                    className={`flex items-center gap-2 px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${view === "timeline"
                        ? "bg-white text-primary shadow-md"
                        : "text-gray-500 hover:text-gray-700"
                        }`}
                >
                    <ListTree size={18} />
                    Timeline View
                </button>
            </div>
        </div>
    )
}
