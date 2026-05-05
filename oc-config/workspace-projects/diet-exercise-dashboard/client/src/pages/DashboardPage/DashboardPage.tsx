import { TodayOverview } from "./components/today-overview";
import { TrendChart } from "./components/trend-chart";
import { TodayDetail } from "./components/today-detail";
import { WeightChart } from "./components/weight-chart";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-green-800">饮食运动仪表盘</h1>
          <p className="mt-1 text-muted-foreground">实时追踪您的健康数据</p>
        </header>

        <TodayOverview />
        
        <div className="grid gap-6 lg:grid-cols-2">
          <TrendChart />
          <WeightChart />
        </div>

        <TodayDetail />
      </div>
    </div>
  );
}
