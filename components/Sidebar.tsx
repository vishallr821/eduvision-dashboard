
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    FileText,
    Settings,
    GraduationCap
} from "lucide-react"

const sidebarItems = [
    {
        title: "Dashboard",
        href: "/",
        icon: LayoutDashboard,
    },
    {
        title: "Reports Center",
        href: "/reports",
        icon: FileText,
    },
    // Future items
    {
        title: "Students",
        href: "#",
        icon: GraduationCap,
        disabled: true
    },
    {
        title: "Settings",
        href: "#",
        icon: Settings,
        disabled: true
    },
]

export function Sidebar() {
    const pathname = usePathname()

    return (
        <div className="flex flex-col h-full border-r bg-white w-64 fixed left-0 top-0 bottom-0 shadow-sm z-50">
            <div className="p-6 border-b">
                <Link href="/" className="flex flex-col gap-1">
                    <span className="text-2xl font-extrabold text-blue-600 tracking-tight">EduVision</span>
                    <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded w-fit">
                        Rural Attendance System
                    </span>
                </Link>
            </div>
            <div className="flex-1 py-6 flex flex-col gap-1 px-4">
                {sidebarItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.disabled ? "#" : item.href}
                        className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                            item.disabled && "opacity-50 cursor-not-allowed",
                            pathname === item.href
                                ? "bg-blue-50 text-blue-700"
                                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        )}
                    >
                        <item.icon className={cn("h-4 w-4", pathname === item.href ? "text-blue-600" : "text-slate-400")} />
                        {item.title}
                    </Link>
                ))}
            </div>
            <div className="p-4 border-t bg-slate-50">
                <div className="text-xs text-slate-400 text-center">
                    &copy; 2026 EduVision v1.0
                    <br />
                    Offline First
                </div>
            </div>
        </div>
    )
}
