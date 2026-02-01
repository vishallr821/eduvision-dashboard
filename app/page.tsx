
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Users, UserCheck } from 'lucide-react'
import { getClassAnalytics, getAtRiskStudents } from '@/lib/analytics'
import { ClassBreakdown } from '@/components/ClassBreakdown'
import { MDMReportCard } from '@/components/MDMReportCard'
import { fetchMDMStats } from '@/lib/actions'
import { ClassPerformanceChart } from '@/components/ClassPerformanceChart'
import { RiskList } from '@/components/RiskList'

export const revalidate = 0; // Ensure dynamic fetching

export default async function Home() {
  const classAnalytics = await getClassAnalytics()
  const atRiskData = await getAtRiskStudents()
  const mdmStats = await fetchMDMStats()

  // Calculate aggregates from the analytics data
  const studentCount = classAnalytics.reduce((acc, curr) => acc + curr.totalCount, 0)
  const presentCount = classAnalytics.reduce((acc, curr) => acc + curr.presentCount, 0)

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="p-8 space-y-6 bg-slate-50 min-h-screen">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">EduVision Dashboard</h1>
        {/* Reports Link */}
        <a href="/reports" className="text-sm font-medium text-blue-600 hover:underline">
          View Reports &rarr;
        </a>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{studentCount ?? 0}</div>
            <p className="text-xs text-muted-foreground">Registered in the system</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Present Today</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{presentCount ?? 0}</div>
            <p className="text-xs text-muted-foreground">Marked present for {today}</p>
          </CardContent>
        </Card>
      </div>

      {/* Analytics & Compliance */}
      <div className="grid gap-4 md:grid-cols-2">
        <ClassBreakdown data={classAnalytics} />
        <MDMReportCard stats={mdmStats} isSaved={mdmStats.isSaved} />
      </div>

      {/* Performance & Risk */}
      <div className="grid gap-4 md:grid-cols-2">
        <ClassPerformanceChart data={classAnalytics} />
        <RiskList data={atRiskData} />
      </div>
    </div>
  )
}
