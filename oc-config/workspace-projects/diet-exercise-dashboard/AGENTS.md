# AGENTS.md

## 组件文件与 parallel_write 分配

| 调用 | 文件路径 | 说明 |
|------|---------|------|
| 调用 1（基础） | `client/src/index.css` | 绿色主题变量 + 全局样式 |
| 调用 2（工具层） | `client/src/lib/lark-api.ts` | 飞书多维表格 API 调用封装 |
| 调用 3（类型定义） | `client/src/pages/DashboardPage/components/types.ts` | 仪表盘类型定义 |
| 调用 4（业务组件） | `client/src/pages/DashboardPage/components/today-overview.tsx` | 今日概览卡片组件 |
| 调用 5（业务组件） | `client/src/pages/DashboardPage/components/trend-chart.tsx` | 近7天趋势图组件 |
| 调用 6（业务组件） | `client/src/pages/DashboardPage/components/today-detail.tsx` | 今日明细列表组件 |
| 调用 7（业务组件） | `client/src/pages/DashboardPage/components/weight-chart.tsx` | 体重变化图组件 |
| 调用 8（页面入口） | `client/src/pages/DashboardPage/DashboardPage.tsx` | 页面入口文件 |
| 调用 9（路由注册） | `client/src/app.tsx` | 路由注册（最后执行） |
