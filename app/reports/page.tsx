
import { getMonthlyAttendance, getMDMMonthlyStats } from '@/lib/reports'
import { MonthlyRegisterTable } from '@/components/MonthlyRegisterTable'
import { MDMStatement } from '@/components/MDMStatement'
import { Button } from '@/components/ui/button'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export const revalidate = 0;

interface ReportsPageProps {
    searchParams: { [key: string]: string | string[] | undefined }
}

export default async function ReportsPage({ searchParams }: ReportsPageProps) {
    // Default to current month if not specified
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()

    // Parse params (safely)
    const monthParam = typeof searchParams.month === 'string' ? parseInt(searchParams.month) : currentMonth
    const yearParam = typeof searchParams.year === 'string' ? parseInt(searchParams.year) : currentYear

    const month = isNaN(monthParam) ? currentMonth : monthParam
    const year = isNaN(yearParam) ? currentYear : yearParam

    // Fetch Data
    const attendanceGrid = await getMonthlyAttendance(month, year)
    const mdmStats = await getMDMMonthlyStats(month, year)

    const daysInMonth = new Date(year, month + 1, 0).getDate()

    // Navigation Links
    const prevMonth = month === 0 ? 11 : month - 1
    const prevYear = month === 0 ? year - 1 : year
    const nextMonth = month === 11 ? 0 : month + 1
    const nextYear = month === 11 ? year + 1 : year

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    return (
        <div className="p-8 space-y-6 bg-slate-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="icon">
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                    </Link>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Reports Center</h1>
                </div>

                <div className="flex items-center gap-2 bg-white p-1 rounded-md border shadow-sm">
                    <Link href={`/reports?month=${prevMonth}&year=${prevYear}`}>
                        <Button variant="ghost" size="sm">Previous</Button>
                    </Link>
                    <div className="font-bold min-w-[140px] text-center">
                        {monthNames[month]} {year}
                    </div>
                    <Link href={`/reports?month=${nextMonth}&year=${nextYear}`}>
                        <Button variant="ghost" size="sm">Next</Button>
                    </Link>
                </div>
            </div>

            <div className="space-y-6">
                <MDMStatement stats={mdmStats} />
                <MonthlyRegisterTable
                    data={attendanceGrid}
                    month={month}
                    year={year}
                    daysInMonth={daysInMonth}
                />
            </div>
        </div>
    )
}
