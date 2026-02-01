
"use client"

import { AttendanceGridRow } from '@/lib/reports'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { FileDown } from 'lucide-react'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

interface MonthlyRegisterTableProps {
    data: AttendanceGridRow[]
    month: number
    year: number
    daysInMonth: number
}

export function MonthlyRegisterTable({ data, month, year, daysInMonth }: MonthlyRegisterTableProps) {
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

    const handleExport = () => {
        // CSV Generation Logic
        const header = ['Student Name', ...days.map(d => `${d}/${month + 1}`)].join(',')
        const rows = data.map(row => {
            const attendanceCells = days.map(d => row.attendance[d] || 'A').join(',')
            return `${row.name},${attendanceCells}`
        })

        const csvContent = [header, ...rows].join('\n')
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.setAttribute('download', `Attendance_Register_${month + 1}_${year}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
    }

    return (
        <Card className="w-full overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Monthly Attendance Register</CardTitle>
                <Button size="sm" variant="outline" onClick={handleExport}>
                    <FileDown className="h-4 w-4 mr-2" />
                    Download CSV
                </Button>
            </CardHeader>
            <CardContent>
                <div className="w-full overflow-x-auto">
                    <Table className="min-w-[800px]">
                        <TableHeader>
                            <TableRow>
                                <TableHead className="sticky left-0 bg-white z-10 w-[200px] shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                    Student Name
                                </TableHead>
                                {days.map(d => (
                                    <TableHead key={d} className="text-center w-8 p-1 text-xs">{d}</TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.map(row => (
                                <TableRow key={row.studentId}>
                                    <TableCell className="sticky left-0 bg-white z-10 font-medium shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                                        {row.name}
                                    </TableCell>
                                    {days.map(d => {
                                        const status = row.attendance[d] || 'A'
                                        return (
                                            <TableCell key={d} className="p-1 text-center">
                                                {status === 'P' ? (
                                                    <div className="mx-auto h-6 w-6 rounded bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">
                                                        P
                                                    </div>
                                                ) : (
                                                    <div className="mx-auto h-6 w-6 rounded bg-red-50 text-red-300 flex items-center justify-center text-xs">
                                                        A
                                                    </div>
                                                )}
                                            </TableCell>
                                        )
                                    })}
                                </TableRow>
                            ))}
                            {data.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={days.length + 1} className="text-center h-24 text-muted-foreground">
                                        No attendance records found for this month.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </div>
            </CardContent>
        </Card>
    )
}
