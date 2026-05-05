/**
 * 飞书多维表格 API 调用封装
 * 数据源配置：
 * - App Token: Vz32b62HEaxiMNsGooeccohXnNb
 * - 饮食明细表 ID: tblLjAb2JCQwrh77
 * - 运动明细表 ID: tblBAYldJiWvQeD0
 * - 每日汇总表 ID: tblNnnvQ5OfY6VF0
 */

const APP_ID = 'cli_a93b8c73d4f95bd1';
const APP_SECRET = '3Tgwk4z6ZQgYGkjYOTqjCdbj052rjmjO';
const APP_TOKEN = 'Vz32b62HEaxiMNsGooeccohXnNb';
const DIET_TABLE_ID = 'tblLjAb2JCQwrh77';
const EXERCISE_TABLE_ID = 'tblBAYldJiWvQeD0';
const DAILY_SUMMARY_TABLE_ID = 'tblNnnvQ5OfY6VF0';

// 缓存 access_token
let cachedAccessToken: string | null = null;
let tokenExpireTime: number = 0;

// 今日概览数据类型
export interface TodaySummaryData {
  total_intake: number;
  total_consumption: number;
  calorie_balance: number;
  goal_progress: number;
}

/**
 * 获取飞书 access_token
 */
async function getAccessToken(): Promise<string> {
  // 如果缓存有效，直接返回
  if (cachedAccessToken && Date.now() < tokenExpireTime) {
    return cachedAccessToken;
  }

  try {
    const response = await fetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        app_id: APP_ID,
        app_secret: APP_SECRET
      })
    });

    const data = await response.json();
    
    if (data.code !== 0) {
      console.error('Failed to get access token:', data);
      throw new Error('Failed to get access token');
    }

    cachedAccessToken = data.tenant_access_token;
    // 设置过期时间为 1 小时 50 分钟（提前 10 分钟刷新）
    tokenExpireTime = Date.now() + (data.expire - 600) * 1000;
    
    return cachedAccessToken;
  } catch (error) {
    console.error('Error getting access token:', error);
    throw error;
  }
}

/**
 * 获取今日日期字符串 (YYYY-MM-DD)
 */
function getTodayString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * 获取多维表格记录
 */
async function getRecords(tableId: string, filter?: object): Promise<Record<string, unknown>[]> {
  try {
    const accessToken = await getAccessToken();
    const url = `https://open.feishu.cn/open-apis/bitable/v1/apps/${APP_TOKEN}/tables/${tableId}/records/search`;
    
    const requestBody: Record<string, unknown> = {};
    if (filter) {
      requestBody.filter = filter;
    }
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    
    const result = await response.json();
    
    if (result.code !== 0) {
      console.error('API Error:', result);
      return [];
    }
    
    return result.data?.items || [];
  } catch (error) {
    console.error('Failed to get records:', error);
    return [];
  }
}

/**
 * 获取今日概览数据
 */
export async function fetchTodayOverview(): Promise<TodaySummaryData> {
  try {
    const today = getTodayString();
    
    // 并行获取今日饮食和运动数据
    const [dietRecords, exerciseRecords, dailyRecords] = await Promise.all([
      getRecords(DIET_TABLE_ID, {
        conjunction: 'and',
        conditions: [
          {
            field_name: '日期',
            operator: 'is',
            value: [today]
          }
        ]
      }),
      getRecords(EXERCISE_TABLE_ID, {
        conjunction: 'and',
        conditions: [
          {
            field_name: '日期',
            operator: 'is',
            value: [today]
          }
        ]
      }),
      getRecords(DAILY_SUMMARY_TABLE_ID, {
        conjunction: 'and',
        conditions: [
          {
            field_name: '日期',
            operator: 'is',
            value: [today]
          }
        ]
      })
    ]);
    
    // 计算今日总摄入（饮食明细表卡路里求和）
    const total_intake = dietRecords.reduce((sum: number, record: Record<string, unknown>) => {
      const fields = record.fields as Record<string, unknown>;
      const calories = fields?.卡路里 || 0;
      return sum + (typeof calories === 'number' ? calories : 0);
    }, 0);
    
    // 计算今日运动消耗（运动明细表卡路里求和，取绝对值）
    const total_consumption = Math.abs(exerciseRecords.reduce((sum: number, record: Record<string, unknown>) => {
      const fields = record.fields as Record<string, unknown>;
      const calories = fields?.卡路里 || 0;
      return sum + (typeof calories === 'number' ? calories : 0);
    }, 0));
    
    // 计算目标进度（当前体重 - 60kg）
    let goal_progress = 0;
    if (dailyRecords.length > 0) {
      const fields = dailyRecords[0].fields as Record<string, unknown>;
      const currentWeight = fields?.体重;
      if (typeof currentWeight === 'number') {
        goal_progress = Math.round((currentWeight - 60) * 10) / 10;
      }
    }
    
    return {
      total_intake,
      total_consumption,
      calorie_balance: total_intake - total_consumption,
      goal_progress
    };
  } catch (error) {
    console.error('Failed to fetch today overview:', error);
    return {
      total_intake: 0,
      total_consumption: 0,
      calorie_balance: 0,
      goal_progress: 0
    };
  }
}

/**
 * 获取每日汇总数据（近7天）
 */
export async function fetchDailySummary(): Promise<Record<string, unknown>[]> {
  try {
    const records = await getRecords(DAILY_SUMMARY_TABLE_ID);
    
    // 按日期排序并取最近7天
    const sortedRecords = records
      .map((record: Record<string, unknown>) => ({
        fields: record.fields as Record<string, unknown>
      }))
      .sort((a: Record<string, unknown>, b: Record<string, unknown>) => {
        const dateA = (a.fields as Record<string, unknown>)?.日期 || '';
        const dateB = (b.fields as Record<string, unknown>)?.日期 || '';
        return String(dateA).localeCompare(String(dateB));
      })
      .slice(-7);
    
    return sortedRecords;
  } catch (error) {
    console.error('Failed to fetch daily summary:', error);
    return [];
  }
}

/**
 * 获取今日记录（饮食或运动明细）
 */
export async function fetchTodayRecords(tableId: string): Promise<Record<string, unknown>[]> {
  try {
    const today = getTodayString();
    
    const records = await getRecords(tableId, {
      conjunction: 'and',
      conditions: [
        {
          field_name: '日期',
          operator: 'is',
          value: [today]
        }
      ]
    });
    
    return records.map((record: Record<string, unknown>) => {
      const fields = record.fields as Record<string, unknown>;
      if (tableId === DIET_TABLE_ID) {
        return {
          id: record.record_id,
          foodName: fields?.内容 || '未知食物',
          time: fields?.进食时间 || fields?.日期 || today,
          calories: fields?.卡路里 || 0
        };
      } else {
          return {
            id: record.record_id,
            exerciseName: fields?.内容 || '未知运动',
            time: fields?.运动时间 || fields?.日期 || today,
            duration: fields?.时长 || 0,
            calories: Math.abs(Number(fields?.卡路里) || 0)
          };
      }
    });
  } catch (error) {
    console.error('Failed to fetch today records:', error);
    return [];
  }
}

/**
 * 获取近7天趋势数据
 */
export async function fetchWeekTrend(): Promise<Array<{
  date: string;
  intake: number;
  consumption: number;
  balance: number;
}>> {
  try {
    const records = await fetchDailySummary();
    
    return records.map((record: Record<string, unknown>) => {
      const fields = record.fields as Record<string, unknown>;
      const intake = (fields?.总摄入 as number) || 0;
      const consumption = (fields?.运动消耗 as number) || 0;
      
      return {
        date: String(fields?.日期 || ''),
        intake,
        consumption: Math.abs(consumption),
        balance: intake - Math.abs(consumption)
      };
    });
  } catch (error) {
    console.error('Failed to fetch week trend:', error);
    return [];
  }
}

/**
 * 获取今日饮食明细
 */
export async function fetchTodayFoodDetails(): Promise<Record<string, unknown>[]> {
  return fetchTodayRecords(DIET_TABLE_ID);
}

/**
 * 获取今日运动明细
 */
export async function fetchTodayExerciseDetails(): Promise<Record<string, unknown>[]> {
  return fetchTodayRecords(EXERCISE_TABLE_ID);
}

/**
 * 获取体重变化数据
 */
export async function fetchWeightTrend(): Promise<Array<{
  date: string;
  weight: number;
}>> {
  try {
    const records = await fetchDailySummary();
    
    return records
      .map((record: Record<string, unknown>) => {
        const fields = record.fields as Record<string, unknown>;
        return {
          date: String(fields?.日期 || ''),
          weight: (fields?.体重 as number) || 0
        };
      })
      .filter((item) => item.weight > 0);
  } catch (error) {
    console.error('Failed to fetch weight trend:', error);
    return [];
  }
}
