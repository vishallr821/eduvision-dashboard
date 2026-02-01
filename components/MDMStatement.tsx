
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MDMMonthlyStats } from '@/lib/reports'

interface MDMStatementProps {
    stats: MDMMonthlyStats
}

export function MDMStatement({ stats }: MDMStatementProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>MDM Monthly Statement</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase font-bold">Total Meals</p>
                        <p className="text-3xl font-bold text-slate-900">{stats.totalMealsServed.toLocaleString()}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase font-bold text-amber-600">Rice / Wheat</p>
                        <p className="text-3xl font-bold text-amber-700">{stats.totalRiceKg.toFixed(1)} <span className="text-sm">kg</span></p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs text-muted-foreground uppercase font-bold text-amber-600">Wheat (Est.)</p>
                        <p className="text-3xl font-bold text-amber-700">{stats.totalWheatKg.toFixed(1)} <span className="text-sm">kg</span></p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
