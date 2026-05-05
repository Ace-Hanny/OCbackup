/**
 * 行业对标模块
 *
 * 功能：
 * 1. 基于目标匹配行业
 * 2. 推荐对标账号（从预设账号库）
 * 3. 分析对标账号数据
 * 4. 推导策略建议
 */

import { GoalConfig } from './goal';

export interface BenchmarkAccount {
  id: string;
  name: string;
  industry: string;
  platform: string;
  fans: number;
  avgReading: number;
  contentTypes: Record<string, number>;
  publishTime: string[];
  conversionPath: string;
  styleTags: string[];
  note: string;
}

export interface BenchmarkAnalysis {
  bestPublishTime: string[];
  bestContentRatio: Record<string, number>;
  recommendedConversion: string;
  dataEvidence: string;
}

export interface IndustryMatch {
  id: string;
  name: string;
  relevanceScore: number;
  goalMatch: Record<string, number>;
}

// 行业配置数据
const INDUSTRIES = [
  {
    id: "ai_consulting",
    name: "AI咨询/技术服务",
    keywords: ["AI", "人工智能", "大模型", "GPT", "Claude", "AI应用", "AI落地"],
    goalMatch: {
      "变现赚钱": 0.8,
      "建立品牌": 0.6,
      "引流获客": 0.9,
      "知识沉淀": 0.5
    },
    contentTypes: ["案例拆解", "方法论", "技术教程", "行业分析", "工具推荐"],
    targetAudience: ["CTO", "技术决策者", "产品经理", "创业者"],
    publishTimeRecommendation: ["周二 20:00", "周五 20:00"],
    conversionPaths: [
      "文章底部放个人微信二维码",
      "公众号菜单设置咨询入口",
      "评论区引导添加微信"
    ]
  },
  {
    id: "tech_startup",
    name: "科技创业",
    keywords: ["创业", "startup", "融资", "商业模式", "产品", "增长"],
    goalMatch: {
      "变现赚钱": 0.6,
      "建立品牌": 0.8,
      "引流获客": 0.7,
      "知识沉淀": 0.4
    },
    contentTypes: ["创业故事", "融资经验", "产品思考", "团队管理", "行业洞察"],
    targetAudience: ["创业者", "投资人", "产品经理"],
    publishTimeRecommendation: ["周三 21:00", "周六 10:00"],
    conversionPaths: [
      "文章底部放个人微信二维码",
      "公众号菜单设置合作入口"
    ]
  },
  {
    id: "knowledge_paid",
    name: "知识付费",
    keywords: ["知识付费", "课程", "培训", "教育", "学习", "成长"],
    goalMatch: {
      "变现赚钱": 0.9,
      "建立品牌": 0.7,
      "引流获客": 0.8,
      "知识沉淀": 0.6
    },
    contentTypes: ["课程预告", "学习心得", "方法论", "案例分析", "学员反馈"],
    targetAudience: ["学习者", "职场人士", "学生"],
    publishTimeRecommendation: ["周一 20:00", "周四 20:00"],
    conversionPaths: [
      "文章底部放课程链接",
      "公众号菜单设置课程入口",
      "评论区引导添加助教微信"
    ]
  }
];

// 对标账号数据
const ACCOUNTS: Array<{
  id: string;
  name: string;
  industry: string;
  platform: string;
  fans: number;
  avgReading: number;
  contentTypes: Record<string, number>;
  publishTime: string[];
  conversionPath: string;
  styleTags: string[];
  note: string;
}> = [
  {
    id: "account_001",
    name: "AI落地方法论",
    industry: "ai_consulting",
    platform: "微信公众号",
    fans: 50000,
    avgReading: 8000,
    contentTypes: {
      "案例拆解": 0.6,
      "方法论": 0.3,
      "其他": 0.1
    },
    publishTime: ["周二 20:00", "周四 20:00"],
    conversionPath: "文章→二维码→个人微信",
    styleTags: ["专业", "深度", "实操"],
    note: "主打AI落地案例，转化路径清晰"
  },
  {
    id: "account_002",
    name: "CTO实战笔记",
    industry: "ai_consulting",
    platform: "微信公众号",
    fans: 20000,
    avgReading: 3000,
    contentTypes: {
      "方法论": 0.5,
      "案例拆解": 0.3,
      "其他": 0.2
    },
    publishTime: ["周三 21:00", "周五 21:00"],
    conversionPath: "文章→公众号菜单→咨询入口",
    styleTags: ["技术", "管理", "决策"],
    note: "面向CTO群体，方法论为主"
  },
  {
    id: "account_003",
    name: "AI产品观察",
    industry: "ai_consulting",
    platform: "微信公众号",
    fans: 10000,
    avgReading: 1500,
    contentTypes: {
      "案例分析": 0.4,
      "产品思考": 0.4,
      "其他": 0.2
    },
    publishTime: ["周一 20:00", "周四 20:00"],
    conversionPath: "文章→评论区引导",
    styleTags: ["产品", "观察", "思考"],
    note: "AI产品视角，互动性强"
  }
];

/**
 * 行业对标模块
 */
export class BenchmarkModule {
  private industries: typeof INDUSTRIES;
  private accounts: typeof ACCOUNTS;

  constructor() {
    this.industries = INDUSTRIES;
    this.accounts = ACCOUNTS;
  }

  /**
   * 匹配行业
   *
   * @param goalConfig 目标配置
   * @returns 匹配的行业列表
   */
  async matchIndustry(goalConfig: GoalConfig): Promise<IndustryMatch[]> {
    const matches: IndustryMatch[] = [];

    for (const industry of this.industries) {
      // 计算相关性分数
      const relevanceScore = this.calculateRelevance(goalConfig, industry);

      matches.push({
        id: industry.id,
        name: industry.name,
        relevanceScore,
        goalMatch: industry.goalMatch,
      });
    }

    // 按相关性排序
    return matches.sort((a, b) => b.relevanceScore - a.relevanceScore).slice(0, 3);
  }

  /**
   * 推荐对标账号
   *
   * @param goalConfig 目标配置
   * @returns 推荐的对标账号列表
   */
  async recommendAccounts(goalConfig: GoalConfig): Promise<BenchmarkAccount[]> {
    // 1. 匹配行业
    const industryMatches = await this.matchIndustry(goalConfig);
    const topIndustry = industryMatches[0];

    // 2. 筛选账号
    const filteredAccounts = this.accounts.filter(
      account => account.industry === topIndustry.id
    );

    // 3. 按粉丝数排序
    const sortedAccounts = filteredAccounts.sort((a, b) => b.fans - a.fans);

    // 4. 返回前5个
    return sortedAccounts.slice(0, 5).map(account => ({
      id: account.id,
      name: account.name,
      industry: account.industry,
      platform: account.platform,
      fans: account.fans,
      avgReading: account.avgReading,
      contentTypes: { ...account.contentTypes } as Record<string, number>,
      publishTime: [...account.publishTime],
      conversionPath: account.conversionPath,
      styleTags: [...account.styleTags],
      note: account.note,
    }));
  }

  /**
   * 分析对标账号数据
   *
   * @param accounts 选中的对标账号
   * @returns 分析结果
   */
  async analyzeAccounts(accounts: BenchmarkAccount[]): Promise<BenchmarkAnalysis> {
    // 1. 分析发布时间
    const publishTimes = accounts.flatMap(a => a.publishTime);
    const bestPublishTime = this.analyzePublishTime(publishTimes);

    // 2. 分析内容比例
    const contentRatios = accounts.map(a => a.contentTypes);
    const bestContentRatio = this.analyzeContentRatio(contentRatios);

    // 3. 分析转化路径
    const conversionPaths = accounts.map(a => a.conversionPath);
    const recommendedConversion = this.analyzeConversionPath(conversionPaths);

    // 4. 生成数据依据
    const dataEvidence = this.generateDataEvidence(accounts, bestPublishTime, bestContentRatio);

    return {
      bestPublishTime,
      bestContentRatio,
      recommendedConversion,
      dataEvidence,
    };
  }

  /**
   * 计算相关性分数
   */
  private calculateRelevance(goalConfig: GoalConfig, industry: typeof INDUSTRIES[0]): number {
    let score = 0;

    // 目标匹配度
    const goalMatchScore = industry.goalMatch[goalConfig.type] || 0;
    score += goalMatchScore * 0.4;

    // 行业关键词匹配
    const industryKeywords = industry.keywords || [];
    const hasKeyword = industryKeywords.some((keyword: string) =>
      goalConfig.industry.includes(keyword)
    );
    if (hasKeyword) {
      score += 0.6;
    }

    return score;
  }

  /**
   * 分析发布时间
   */
  private analyzePublishTime(times: string[]): string[] {
    // 简化实现：返回出现频率最高的时间
    const timeCount: Record<string, number> = {};

    for (const time of times) {
      timeCount[time] = (timeCount[time] || 0) + 1;
    }

    return Object.entries(timeCount)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([time]) => time);
  }

  /**
   * 分析内容比例
   */
  private analyzeContentRatio(ratios: Record<string, number>[]): Record<string, number> {
    // 简化实现：计算平均值
    const avgRatio: Record<string, number> = {};
    const allTypes = new Set(ratios.flatMap(r => Object.keys(r)));

    for (const type of allTypes) {
      const values = ratios.map(r => r[type] || 0);
      avgRatio[type] = values.reduce((a, b) => a + b, 0) / values.length;
    }

    return avgRatio;
  }

  /**
   * 分析转化路径
   */
  private analyzeConversionPath(paths: string[]): string {
    // 简化实现：返回最常见的转化路径
    const pathCount: Record<string, number> = {};

    for (const path of paths) {
      pathCount[path] = (pathCount[path] || 0) + 1;
    }

    const sorted = Object.entries(pathCount).sort((a, b) => b[1] - a[1]);
    return sorted[0]?.[0] || '文章底部放个人微信二维码';
  }

  /**
   * 生成数据依据
   */
  private generateDataEvidence(
    accounts: BenchmarkAccount[],
    bestTime: string[],
    bestRatio: Record<string, number>
  ): string {
    const accountNames = accounts.map(a => a.name).join('、');
    const timeStr = bestTime.join('、');
    const ratioStr = Object.entries(bestRatio)
      .map(([type, ratio]) => `${type}${(ratio * 100).toFixed(0)}%`)
      .join('、');

    return `根据${accountNames}的数据分析：
- 发布时间：${timeStr}
- 内容比例：${ratioStr}
- 转化路径：${accounts[0]?.conversionPath}`;
  }
}

/**
 * 对话式对标推荐流程
 *
 * 使用示例：
 *
 * AI: "匹配行业：AI咨询/技术服务"
 * AI: "推荐对标账号："
 *
 *     1. AI落地方法论
 *        - 粉丝：5万
 *        - 平均阅读：8000
 *        - 主打内容：案例拆解
 *        - 转化路径：文章→二维码→个人微信
 *
 *     2. CTO实战笔记
 *        - 粉丝：2万
 *        - 平均阅读：3000
 *        - 主打内容：方法论
 *        - 转化路径：文章→公众号菜单→咨询入口
 *
 * 用户: "选1和2"
 *
 * AI: "分析对标账号数据..."
 * AI: "基于数据分析，建议："
 *     - 发布时间：周二/周五 20:00-21:00
 *     - 内容比例：案例50%，方法论40%，其他10%
 *     - 转化路径：文章底部放个人微信二维码
 */
export const BENCHMARK_CONVERSATION_FLOW = {
  steps: [
    {
      step: 1,
      action: "匹配行业",
      output: "匹配行业：{industry}",
    },
    {
      step: 2,
      action: "推荐对标账号",
      output: "推荐对标账号：\n{accounts}",
    },
    {
      step: 3,
      action: "用户选择",
      question: "请选择要参考的账号（可多选）",
    },
    {
      step: 4,
      action: "分析数据",
      output: "分析对标账号数据...\n{analysis}",
    },
    {
      step: 5,
      action: "策略建议",
      output: "基于数据分析，建议：\n{suggestions}",
    },
  ],
};
