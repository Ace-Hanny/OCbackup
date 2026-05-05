# HEARTBEAT.md

## 定期检查项

### 飞书任务同步（每次 heartbeat）
1. 查询今日日计划表中状态为"已完成"的任务
2. 检查是否有"飞书任务ID"字段
3. 如果有，且飞书任务状态不是已完成，则同步更新飞书任务状态

### Memory 维护（每 2-3 天）
- 读取最近 3 天的 `memory/YYYY-MM-DD.md` 文件
- 提取重要事件、决策、洞察
- 更新 MEMORY.md（去重、精简、保留精华）
- 清理过时信息

### 执行方式
- 检查 `memory/heartbeat-state.json` 中的 `lastMemoryUpdate` 时间戳
- 距离上次更新超过 48 小时 → 执行 memory 维护
- 更新后记录新的时间戳
