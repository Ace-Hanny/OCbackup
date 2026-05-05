import ReactECharts from 'echarts-for-react';
import { useEffect, useState } from 'react';
import { fetchDailySummary } from '@/lib/lark-api';
import { Spinner } from '@/components/ui/spinner';
import type { EChartsOption } from 'echarts';

interface TrendData {
  date: string;
  intake: number;
  consumption: number;
  balance: number;
}

export function TrendChart() {
  const [data, setData] = useState<TrendData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const records = await fetchDailySummary();
        const last7Days = records.slice(-7);
        const trendData: TrendData[] = last7Days.map((record: Record<string, unknown>) => {
          const fields = record.fields as Record<string, unknown>;
          const intake = (fields?.总摄入 as number) || 0;
          const consumption = (fields?.运动消耗 as number) || 0;
          return {
            date: String(fields?.日期 || ''),
            intake,
            consumption: Math.abs(consumption),
            balance: intake - Math.abs(consumption),
          };
        });
        setData(trendData);
      } catch (error) {
        console.error('Failed to load trend data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="bg-card rounded-xl p-6 border-0 shadow-md">
        <h2 className="text-lg font-semibold text-foreground mb-4">近7天趋势</h2>
        <div className="h-[300px] flex items-center justify-center">
          <Spinner />
        </div>
      </div>
    );
  }

  const option: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
      },
      formatter: (params: unknown) => {
        const arr = params as Array<{ name: string; seriesName: string; value: number; color: string }>;
        const date = arr[0]?.name || '';
        let html = `<div style="font-weight:600;margin-bottom:8px;">${date}</div>`;
        arr.forEach((item) => {
          html += `<div style="display:flex;align-items:center;gap:8px;margin:4px 0;">
            <span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${item.color};"></span>
            <span>${item.seriesName}: <strong>${item.value}</strong> kcal</span>
          </div>`;
        });
        return html;
      },
    },
    legend: {
      data: ['热量摄入', '热量消耗', '热量差'],
      bottom: 0,
      textStyle: {
        color: '#64748b',
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '20%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: data.map((d) => d.date),
      axisLine: {
        lineStyle: {
          color: '#e2e8f0',
        },
      },
      axisLabel: {
        color: '#64748b',
      },
    },
    yAxis: {
      type: 'value',
      name: 'kcal',
      nameTextStyle: {
        color: '#64748b',
      },
      axisLine: {
        show: true,
        lineStyle: {
          color: '#e2e8f0',
        },
      },
      axisLabel: {
        color: '#64748b',
      },
      splitLine: {
        lineStyle: {
          color: '#f1f5f9',
        },
      },
    },
    series: [
      {
        name: '热量摄入',
        type: 'bar',
        data: data.map((d) => d.intake),
        itemStyle: {
          color: '#22c55e',
          borderRadius: [4, 4, 0, 0],
        },
        barWidth: '30%',
      },
      {
        name: '热量消耗',
        type: 'line',
        data: data.map((d) => d.consumption),
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          color: '#3b82f6',
          width: 2,
        },
        itemStyle: {
          color: '#3b82f6',
          borderWidth: 2,
          borderColor: '#fff',
        },
      },
      {
        name: '热量差',
        type: 'line',
        data: data.map((d) => d.balance),
        smooth: true,
        symbol: 'circle',
        symbolSize: 8,
        lineStyle: {
          color: '#f59e0b',
          width: 2,
        },
        itemStyle: {
          color: '#f59e0b',
          borderWidth: 2,
          borderColor: '#fff',
        },
      },
    ],
  };

  return (
    <div className="bg-card rounded-xl p-6 border-0 shadow-md">
      <h2 className="text-lg font-semibold text-foreground mb-4">近7天趋势</h2>
      <ReactECharts option={option} theme="ud" className="h-[300px]" />
    </div>
  );
}
