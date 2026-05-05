import { useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import type { EChartsOption } from "echarts";
import { fetchDailySummary } from "@/lib/lark-api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface WeightRecord {
  date: string;
  weight: number;
}

export function WeightChart() {
  const [data, setData] = useState<WeightRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentWeight, setCurrentWeight] = useState<number | null>(null);
  const [weightChange, setWeightChange] = useState<number | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const records = await fetchDailySummary();
        if (records && records.length > 0) {
          const sortedRecords = records
            .map((r: Record<string, unknown>) => {
              const fields = r.fields as { 日期?: string; 体重?: number };
              return {
                date: fields?.日期 || "",
                weight: fields?.体重 || 0,
              };
            })
            .filter((r: WeightRecord) => r.weight > 0)
            .sort((a: WeightRecord, b: WeightRecord) => a.date.localeCompare(b.date))
            .slice(-7);

          setData(sortedRecords);

          if (sortedRecords.length > 0) {
            setCurrentWeight(sortedRecords[sortedRecords.length - 1].weight);
            if (sortedRecords.length > 1) {
              const first = sortedRecords[0].weight;
              const last = sortedRecords[sortedRecords.length - 1].weight;
              setWeightChange(parseFloat((last - first).toFixed(1)));
            }
          }
        }
      } catch (error) {
        console.error("Failed to load weight data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return (
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-primary" />
            体重变化
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[300px] w-full" />
        </CardContent>
      </Card>
    );
  }

  const getTrendIcon = () => {
    if (weightChange === null) return <Minus className="h-4 w-4" />;
    if (weightChange < 0) return <TrendingDown className="h-4 w-4" />;
    if (weightChange > 0) return <TrendingUp className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const getTrendColor = () => {
    if (weightChange === null) return "text-muted-foreground";
    if (weightChange < 0) return "text-green-600";
    if (weightChange > 0) return "text-red-500";
    return "text-muted-foreground";
  };

  const option: EChartsOption = {
    tooltip: {
      trigger: "axis",
      formatter: (params: unknown) => {
        const arr = params as Array<{ name?: string; value?: number }>;
        const item = arr[0];
        if (!item) return '';
        return `${item.name || ''}<br/>体重: ${item.value} kg`;
      },
    },
    grid: {
      left: "3%",
      right: "4%",
      bottom: "15%",
      top: "10%",
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: data.map((d) => d.date.slice(5)),
      axisLabel: {
        color: "#666",
      },
      axisLine: {
        lineStyle: {
          color: "#e0e0e0",
        },
      },
    },
    yAxis: {
      type: "value",
      min: (value) => (value.min - 1).toFixed(1),
      max: (value) => (value.max + 1).toFixed(1),
      axisLabel: {
        color: "#666",
        formatter: "{value} kg",
      },
      splitLine: {
        lineStyle: {
          color: "#f0f0f0",
        },
      },
    },
    series: [
      {
        type: "line",
        data: data.map((d) => d.weight),
        smooth: true,
        symbol: "circle",
        symbolSize: 8,
        lineStyle: {
          color: "#22c55e",
          width: 3,
        },
        itemStyle: {
          color: "#22c55e",
          borderColor: "#fff",
          borderWidth: 2,
        },
        areaStyle: {
          color: {
            type: "linear",
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: "rgba(34, 197, 94, 0.3)" },
              { offset: 1, color: "rgba(34, 197, 94, 0.05)" },
            ],
          },
        },
      },
    ],
  };

  return (
    <Card className="border-0 shadow-md">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg font-semibold">
            <TrendingDown className="h-5 w-5 text-primary" />
            体重变化
          </CardTitle>
          {currentWeight !== null && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground">当前</span>
              <span className="text-lg font-bold text-foreground">
                {currentWeight} kg
              </span>
              {weightChange !== null && (
                <div className={`flex items-center gap-1 ${getTrendColor()}`}>
                  {getTrendIcon()}
                  <span className="text-sm font-medium">
                    {weightChange > 0 ? "+" : ""}
                    {weightChange} kg
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {data.length > 0 ? (
          <ReactECharts
            option={option}
            theme="ud"
            className="h-[300px] w-full"
          />
        ) : (
          <div className="flex h-[300px] items-center justify-center text-muted-foreground">
            暂无数据
          </div>
        )}
      </CardContent>
    </Card>
  );
}
