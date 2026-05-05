/**
 * 内容运营助手 Skill - 主入口
 *
 * 核心模块：
 * 1. 运营目标模块 - goal.ts
 * 2. 行业对标模块 - benchmark.ts
 * 3. 运营策略模块 - strategy.ts
 */

export { GoalModule, GoalType, GoalConfig } from './goal';
export { BenchmarkModule, BenchmarkAccount, BenchmarkAnalysis } from './benchmark';
export { StrategyModule, StrategyConfig } from './strategy';

/**
 * 内容运营助手主类
 */
export class ContentOpsAssistant {
  private goalModule: GoalModule;
  private benchmarkModule: BenchmarkModule;
  private strategyModule: StrategyModule;

  constructor() {
    this.goalModule = new GoalModule();
    this.benchmarkModule = new BenchmarkModule();
    this.strategyModule = new StrategyModule();
  }

  /**
   * 设置运营目标
   */
  async setGoal(userInput: string): Promise<GoalConfig> {
    return await this.goalModule.identifyGoal(userInput);
  }

  /**
   * 推荐对标账号
   */
  async recommendBenchmark(goalConfig: GoalConfig): Promise<BenchmarkAccount[]> {
    return await this.benchmarkModule.recommendAccounts(goalConfig);
  }

  /**
   * 生成运营策略
   */
  async generateStrategy(accounts: BenchmarkAccount[]): Promise<StrategyConfig> {
    return await this.strategyModule.generate(accounts);
  }
}
