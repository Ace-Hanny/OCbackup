import { useEffect, useState } from "react";
import { Flame, Utensils, TrendingDown, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { fetchTodayOverview } from "@/lib/lark-api";
import type { TodaySummaryData } from "@/lib/lark-api";

interface TodayOverviewProps {
  onDataLoaded?: (data: {
    intake: number;
    consumption: number;
    calorieDiff: number;
    progress: number;
  }) => void;
}

interface OverviewData {
  intake: number;
  consumption: number;
  calorieDiff: number;
  progress: number;
}

export function TodayOverview({ onDataLoaded }: TodayOverviewProps) {
  const [data, setData] = useState<OverviewData>({
    intake: 0,
    consumption: 0,
    calorieDiff: 0,
    progress: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const summary: TodaySummaryData = await fetchTodayOverview();
        const intake = summary.total_intake || 0;
        const consumption = summary.total_consumption || 0;
        const calorieDiff = intake - consumption;
        const progress = summary.goal_progress || 0;

        setData({ intake, consumption, calorieDiff, progress });
        onDataLoaded?.({ intake, consumption, calorieDiff, progress });
      } catch (error) {
        console.error("Failed to fetch daily summary:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, [onDataLoaded]);

  const stats = [
    {
      label: "今日摄入",
      value: data.intake,
      unit: "kcal",
      icon: Utensils,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      label: "运动消耗",
      value: data.consumption,
      unit: "kcal",
      icon: Flame,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      label: "热量差",
      value: data.calorieDiff,
      unit: "kcal",
      icon: TrendingDown,
      color: data.calorieDiff >= 0 ? "text-emerald-600" : "text-red-500",
      bgColor: data.calorieDiff >= 0 ? "bg-emerald-50" : "bg-red-50",
    },
    {
      label: "目标进度",
      value: data.progress,
      unit: "%",
      icon: Target,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="overflow-hidden border-0 shadow-md hover:shadow-lg transition-shadow duration-200">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-2xl font-bold ${loading ? "animate-pulse" : ""}`}>
                    {loading ? "---" : stat.value.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground">{stat.unit}</span>
                </div>
              </div>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
