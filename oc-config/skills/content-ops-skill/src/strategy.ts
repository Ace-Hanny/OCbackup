/**
 * 运营策略模块
 *
 * 功能：
 * 1. 基于对标数据生成策略
 * 2. 策略包括：内容定位、内容比例、发布节奏、转化路径
 * 3. 用户确认/调整后保存
 */

import { BenchmarkAccount, BenchmarkAnalysis } from './benchmark';

export interface StrategyConfig {
  accountId: string;
  contentPositioning: string;
  contentRatio: Record<string, number>;
  publishSchedule: {
    frequency: string;
    days: string[];
    time: string;
  };
  conversionPath: string[];
  status: '待确认' | '已确认' | '已调整';
  createdAt: string;
  updatedAt: string;
}

/**
 * 运营策略模块
 */
export class StrategyModule {
  /**
   * 生成运营策略
   *
   * @param accounts 选中的对标账号
   * @param analysis 数据分析结果
   * @returns 策略配置
   */
  async generate(
    accounts: BenchmarkAccount[],
    analysis?: BenchmarkAnalysis
  ): Promise<StrategyConfig> {
    // 如果没有分析结果，先生成
    if (!analysis) {
      analysis = await this.analyzeAccounts(accounts);
    }

    // 1. 生成内容定位
    const contentPositioning = this.generateContentPositioning(accounts);

    // 2. 生成内容比例
    const contentRatio = analysis.bestContentRatio;

    // 3. 生成发布节奏
    const publishSchedule = this.generatePublishSchedule(analysis.bestPublishTime);

    // 4. 生成转化路径
    const conversionPath = this.generateConversionPath(analysis.recommendedConversion);

    return {
      accountId: accounts[0]?.id || 'unknown',
      contentPositioning,
      contentRatio,
      publishSchedule,
      conversionPath,
      status: '待确认',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * 生成内容定位
   */
  private generateContentPositioning(accounts: BenchmarkAccount[]): string {
    // 提取所有内容类型
    const allTypes = new Set<string>();
    accounts.forEach(account => {
      Object.keys(account.contentTypes).forEach(type => allTypes.add(type));
    });

    // 组合成定位描述
    const types = Array.from(allTypes).slice(0, 3);
    return types.join(' + ');
  }

  /**
   * 生成发布节奏
   */
  private generatePublishSchedule(times: string[]): { frequency: string; days: string[]; time: string } {
    // 解析时间
    const days = new Set<string>();
    let time = '20:00';

    for (const t of times) {
      const match = t.match(/(周[一二三四五六日])\s*(\d{1,2}:\d{2})?/);
      if (match) {
        days.add(match[1]);
        if (match[2]) {
          time = match[2];
        }
      }
    }

    const dayArray = Array.from(days);
    const frequency = `每周${dayArray.length}篇`;

    return {
      frequency,
      days: dayArray,
      time,
    };
  }

  /**
   * 生成转化路径
   */
  private generateConversionPath(path: string): string[] {
    // 简化实现：将转化路径拆分为步骤
    const steps: string[] = [];

    if (path.includes('二维码')) {
      steps.push('文章底部放个人微信二维码');
      steps.push('引导语："添加微信，获取完整方案"');
      steps.push('私域：朋友圈持续输出');
    } else if (path.includes('菜单')) {
      steps.push('公众号菜单设置咨询入口');
      steps.push('引导语："点击菜单，立即咨询"');
    } else {
      steps.push('评论区引导添加微信');
      steps.push('引导语："欢迎评论区留言"');
    }

    return steps;
  }

  /**
   * 分析账号数据（简化版）
   */
  private async analyzeAccounts(accounts: BenchmarkAccount[]): Promise<BenchmarkAnalysis> {
    // 这里应该调用 BenchmarkModule 的分析方法
    // 简化实现
    const publishTimes = accounts.flatMap(a => a.publishTime);
    const contentRatios = accounts.map(a => a.contentTypes);

    // 分析发布时间
    const timeCount: Record<string, number> = {};
    for (const time of publishTimes) {
      timeCount[time] = (timeCount[time] || 0) + 1;
    }
    const bestPublishTime = Object.entries(timeCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([time]) => time);

    // 分析内容比例
    const avgRatio: Record<string, number> = {};
    const allTypes = new Set(contentRatios.flatMap(r => Object.keys(r)));
    for (const type of allTypes) {
      const values = contentRatios.map(r => r[type] || 0);
      avgRatio[type] = values.reduce((a, b) => a + b, 0) / values.length;
    }

    return {
      bestPublishTime,
      bestContentRatio: avgRatio,
      recommendedConversion: accounts[0]?.conversionPath || '文章底部放个人微信二维码',
      dataEvidence: '基于对标账号数据分析',
    };
  }

  /**
   * 调整策略
   *
   * @param config 原策略配置
   * @param adjustments 调整内容
   * @returns 调整后的策略
   */
  async adjust(
    config: StrategyConfig,
    adjustments: Partial<StrategyConfig>
  ): Promise<StrategyConfig> {
    return {
      ...config,
      ...adjustments,
      status: '已调整',
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * 确认策略
   *
   * @param config 策略配置
   * @returns 确认后的策略
   */
  async confirm(config: StrategyConfig): Promise<StrategyConfig> {
    return {
      ...config,
      status: '已确认',
      updatedAt: new Date().toISOString(),
    };
  }

  /**
   * 保存到飞书多维表格
   *
   * @param config 策略配置
   * @param bitableConfig 多维表格配置
   */
  async saveToBitable(
    config: StrategyConfig,
    bitableConfig: { appToken: string; tableId: string }
  ): Promise<void> {
    // 这里需要调用飞书多维表格 API
    // 使用 feishu_bitable_app_table_record 工具
    console.log('保存到飞书多维表格:', config, bitableConfig);
  }
}

/**
 * 对话式策略生成流程
 *
 * 使用示例：
 *
 * AI: "基于对标数据，生成运营策略："
 *
 *     - 内容定位：AI落地方法论 + 案例拆解
 *     - 内容比例：案例50%、方法论40%、其他10%
 *     - 发布节奏：每周2篇，周二/周五 20:00
 *     - 转化路径：
 *       1. 文章底部放个人微信二维码
 *       2. 引导语："添加微信，获取完整方案"
 *       3. 私域：朋友圈持续输出
 *
 * AI: "是否采纳此策略？"
 * 用户: "采纳" / "调整发布时间为周三"
 *
 * AI: "策略已确认" / "已调整发布时间"
 */
export const STRATEGY_CONVERSATION_FLOW = {
  steps: [
    {
      step: 1,
      action: "生成策略",
      output: "基于对标数据，生成运营策略：\n{strategy}",
    },
    {
      step: 2,
      action: "用户确认",
      question: "是否采纳此策略？",
      options: ["采纳", "调整"],
    },
    {
      step: 3,
      action: "处理反馈",
      onConfirm: "策略已确认，开始执行",
      onAdjust: "请说明需要调整的内容",
    },
    {
      step: 4,
      action: "保存配置",
      output: "策略已保存到配置表",
    },
  ],
  strategyTemplate: {
    contentPositioning: "内容定位：{positioning}",
    contentRatio: "内容比例：{ratio}",
    publishSchedule: "发布节奏：{schedule}",
    conversionPath: "转化路径：\n{path}",
  },
};
