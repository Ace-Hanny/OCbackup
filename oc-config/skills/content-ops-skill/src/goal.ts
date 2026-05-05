/**
 * 运营目标模块
 *
 * 功能：
 * 1. 通过对话识别用户运营目标
 * 2. 拆解关键指标
 * 3. 保存配置到飞书多维表格
 */

export type GoalType = '变现赚钱' | '建立品牌' | '引流获客' | '知识沉淀';

export interface GoalConfig {
  accountId: string;
  type: GoalType;
  industry: string;
  metrics: string[];
  targetValues?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface GoalTypeConfig {
  type: GoalType;
  metrics: string[];
  typicalUsers: string[];
}

// 默认配置
const DEFAULT_GOAL_TYPES: GoalTypeConfig[] = [
  {
    type: '变现赚钱',
    metrics: ['收入', '客单价', '付费用户数'],
    typicalUsers: ['自由职业者', '咨询师', '知识付费从业者']
  },
  {
    type: '建立品牌',
    metrics: ['粉丝质量', '行业影响力', '媒体曝光'],
    typicalUsers: ['专家', 'KOL', '企业高管']
  },
  {
    type: '引流获客',
    metrics: ['阅读量', '关注率', '咨询率', '成交率'],
    typicalUsers: ['企业', '服务商', 'B2B从业者']
  },
  {
    type: '知识沉淀',
    metrics: ['内容复用率', '知识库规模', '检索效率'],
    typicalUsers: ['学习者', '研究者', '知识工作者']
  }
];

/**
 * 运营目标模块
 */
export class GoalModule {
  private goalTypes: GoalTypeConfig[];

  constructor() {
    this.goalTypes = DEFAULT_GOAL_TYPES;
  }

  /**
   * 识别用户运营目标
   *
   * @param userInput 用户输入
   * @returns 目标配置
   */
  async identifyGoal(userInput: string): Promise<GoalConfig> {
    // 1. 识别目标类型
    const goalType = this.detectGoalType(userInput);

    // 2. 识别行业
    const industry = this.detectIndustry(userInput);

    // 3. 拆解关键指标
    const metrics = this.getMetricsForGoal(goalType);

    // 4. 生成配置
    const config: GoalConfig = {
      accountId: this.generateAccountId(),
      type: goalType,
      industry: industry,
      metrics: metrics,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return config;
  }

  /**
   * 检测目标类型
   */
  private detectGoalType(input: string): GoalType {
    const keywords: Record<GoalType, string[]> = {
      '变现赚钱': ['赚钱', '变现', '收入', '付费', '商业化', '盈利'],
      '建立品牌': ['品牌', '影响力', '知名度', '专家', 'KOL', 'IP'],
      '引流获客': ['获客', '引流', '客户', '转化', '咨询', '线索'],
      '知识沉淀': ['沉淀', '积累', '知识库', '复用', '整理', '记录'],
    };

    for (const [type, words] of Object.entries(keywords)) {
      if (words.some(word => input.includes(word))) {
        return type as GoalType;
      }
    }

    // 默认返回引流获客
    return '引流获客';
  }

  /**
   * 检测行业
   */
  private detectIndustry(input: string): string {
    const industryKeywords: Record<string, string[]> = {
      'AI咨询': ['AI', '人工智能', '大模型', 'GPT', 'Claude', 'AI应用'],
      '科技创业': ['创业', 'startup', '融资', '商业模式'],
      '知识付费': ['课程', '培训', '教育', '知识付费'],
      '金融投资': ['投资', '理财', '股票', '基金', '金融'],
      '生活方式': ['生活', '美食', '旅行', '健身', '穿搭'],
    };

    for (const [industry, keywords] of Object.entries(industryKeywords)) {
      if (keywords.some(keyword => input.includes(keyword))) {
        return industry;
      }
    }

    return '通用';
  }

  /**
   * 获取目标对应的关键指标
   */
  private getMetricsForGoal(goalType: GoalType): string[] {
    const config = this.goalTypes.find(g => g.type === goalType);
    return config?.metrics || [];
  }

  /**
   * 生成账号ID
   */
  private generateAccountId(): string {
    return `account_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * 保存到飞书多维表格
   *
   * @param config 目标配置
   * @param bitableConfig 多维表格配置
   */
  async saveToBitable(config: GoalConfig, bitableConfig: { appToken: string; tableId: string }): Promise<void> {
    // 这里需要调用飞书多维表格 API
    // 使用 feishu_bitable_app_table_record 工具
    console.log('保存到飞书多维表格:', config, bitableConfig);
  }
}

/**
 * 对话式目标识别流程
 *
 * 使用示例：
 *
 * AI: "你运营账号的目标是什么？"
 * 用户: "我想通过公众号获得AI咨询客户"
 *
 * AI: "目标确认：引流获客"
 * AI: "行业匹配：AI咨询"
 * AI: "关键指标拆解："
 *     - 阅读量（曝光）
 *     - 关注率（兴趣）
 *     - 咨询率（意向）
 *     - 成交率（转化）
 *
 * AI: "下一步：选择对标账号，制定策略"
 */
export const GOAL_CONVERSATION_FLOW = {
  steps: [
    {
      step: 1,
      question: "你运营账号的目标是什么？",
      purpose: "识别目标类型",
    },
    {
      step: 2,
      question: "你的目标用户是谁？",
      purpose: "识别目标受众",
    },
    {
      step: 3,
      question: "你希望多久达成目标？",
      purpose: "设定时间预期",
    },
  ],
  confirmation: "目标确认：{type}\n行业匹配：{industry}\n关键指标：{metrics}\n\n是否确认？",
  nextStep: "下一步：选择对标账号，制定策略",
};
