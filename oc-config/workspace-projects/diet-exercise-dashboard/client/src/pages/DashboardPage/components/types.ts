// 仪表盘数据类型定义

// 今日概览数据
export interface TodayOverview {
  totalIntake: number;       // 今日总摄入 (kcal)
  totalBurned: number;       // 今日运动消耗 (kcal)
  calorieDeficit: number;    // 热量差 (kcal) = 摄入 - 消耗
  targetProgress: number;    // 目标进度 (距离目标体重还差多少 kg)
  targetWeight: number;      // 目标体重 (kg)
  currentWeight: number;     // 当前体重 (kg)
}

// 近7天趋势数据
export interface TrendData {
  date: string;              // 日期 (格式: YYYY-MM-DD)
  intake: number;            // 热量摄入 (kcal)
  burned: number;            // 热量消耗 (kcal)
  deficit: number;           // 热量差 (kcal)
}

// 饮食明细
export interface FoodRecord {
  id: string;
  time: string;             // 时间 (格式: HH:mm)
  content: string;           // 内容
  calories: number;          // 热量 (kcal)
}

// 运动明细
export interface ExerciseRecord {
  id: string;
  time: string;              // 时间 (格式: HH:mm)
  content: string;           // 运动内容
  duration: number;          // 时长 (分钟)
  calories: number;          // 消耗热量 (kcal)
}

// 饮食记录（用于今日明细组件）
export interface DietRecord {
  id: string;
  foodName: string;
  time: string;
  calories: number;
}

// 运动记录（用于今日明细组件）
export interface ExerciseRecord {
  id: string;
  exerciseName: string;
  time: string;
  duration: number;
  calories: number;
}

// 体重记录
export interface WeightRecord {
  date: string;              // 日期 (格式: YYYY-MM-DD)
  weight: number;            // 体重 (kg)
}

// API 响应类型
export interface LarkApiResponse<T> {
  code: number;
  msg: string;
  data: {
    items: T[];
    total: number;
    page_token?: string;
    has_more?: boolean;
  };
}

// 飞书多维表格记录
export interface LarkRecord {
  fields: Record<string, unknown>;
}

// 饮食明细表字段
export interface FoodRecordFields {
  时间?: string;
  内容?: string;
  热量?: number;
}

// 运动明细表字段
export interface ExerciseRecordFields {
  时间?: string;
  运动内容?: string;
  时长?: number;
  消耗热量?: number;
}

// 每日汇总表字段
export interface DailySummaryFields {
  日期?: string;
  总摄入?: number;
  总消耗?: number;
  热量差?: number;
  体重?: number;
}
