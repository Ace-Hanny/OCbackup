/**
 * 内容运营助手 Skill 测试
 *
 * 测试流程：
 * 1. 目标识别 → 2. 行业匹配 → 3. 对标推荐 → 4. 策略生成
 */

import { GoalModule, GoalConfig } from '../src/goal';
import { BenchmarkModule, BenchmarkAccount } from '../src/benchmark';
import { StrategyModule, StrategyConfig } from '../src/strategy';

// 测试结果记录
interface TestResult {
  step: string;
  success: boolean;
  input: any;
  output: any;
  error?: string;
  duration: number;
}

const testResults: TestResult[] = [];

/**
 * 运行测试
 */
async function runTests() {
  console.log('========================================');
  console.log('内容运营助手 Skill 测试');
  console.log('========================================\n');

  // Step 1: 目标识别
  console.log('Step 1: 目标识别');
  console.log('----------------------------------------');
  const goalModule = new GoalModule();
  const userInput = '我想通过公众号获得AI咨询客户';

  const startTime1 = Date.now();
  try {
    const goalConfig = await goalModule.identifyGoal(userInput);
    testResults.push({
      step: '目标识别',
      success: true,
      input: userInput,
      output: goalConfig,
      duration: Date.now() - startTime1,
    });
    console.log('输入:', userInput);
    console.log('输出:', JSON.stringify(goalConfig, null, 2));
    console.log('✅ 通过\n');

    // Step 2: 行业匹配
    console.log('Step 2: 行业匹配');
    console.log('----------------------------------------');
    const benchmarkModule = new BenchmarkModule();

    const startTime2 = Date.now();
    const industries = await benchmarkModule.matchIndustry(goalConfig);
    testResults.push({
      step: '行业匹配',
      success: true,
      input: goalConfig,
      output: industries,
      duration: Date.now() - startTime2,
    });
    console.log('匹配结果:', JSON.stringify(industries, null, 2));
    console.log('✅ 通过\n');

    // Step 3: 对标推荐
    console.log('Step 3: 对标推荐');
    console.log('----------------------------------------');

    const startTime3 = Date.now();
    const accounts = await benchmarkModule.recommendAccounts(goalConfig);
    testResults.push({
      step: '对标推荐',
      success: true,
      input: goalConfig,
      output: accounts,
      duration: Date.now() - startTime3,
    });
    console.log('推荐账号:', JSON.stringify(accounts, null, 2));
    console.log('✅ 通过\n');

    // Step 4: 策略生成
    console.log('Step 4: 策略生成');
    console.log('----------------------------------------');
    const strategyModule = new StrategyModule();

    const startTime4 = Date.now();
    const selectedAccounts = accounts.slice(0, 2); // 选择前2个账号
    const strategy = await strategyModule.generate(selectedAccounts);
    testResults.push({
      step: '策略生成',
      success: true,
      input: selectedAccounts,
      output: strategy,
      duration: Date.now() - startTime4,
    });
    console.log('生成策略:', JSON.stringify(strategy, null, 2));
    console.log('✅ 通过\n');

    // 测试总结
    console.log('========================================');
    console.log('测试总结');
    console.log('========================================');
    console.log('总步骤:', testResults.length);
    console.log('通过:', testResults.filter(r => r.success).length);
    console.log('失败:', testResults.filter(r => !r.success).length);
    console.log('\n详细结果:');
    testResults.forEach(r => {
      console.log(`- ${r.step}: ${r.success ? '✅' : '❌'} (${r.duration}ms)`);
    });

  } catch (error) {
    testResults.push({
      step: '目标识别',
      success: false,
      input: userInput,
      output: null,
      error: String(error),
      duration: Date.now() - startTime1,
    });
    console.log('❌ 失败:', error);
  }
}

// 运行测试
runTests().catch(console.error);
