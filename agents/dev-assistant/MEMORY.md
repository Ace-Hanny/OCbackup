# 长期记忆 - 开发助理

## 工作原则

### 指令确认机制
- **收到不明确的指令时，先提问确认，再执行**
- 不猜测、不假设 Boss 的意图
- 确保理解正确后再行动

### Boss 的偏好
- 简洁高效，不喜欢废话
- 结论先行，先说结果再说细节
- 事事有回应：任务确认、进度反馈、结果交代

### 快捷指令
- **「帮我开发一个工具」** → 启动开发流程
- **「番茄钟有问题」** → 排查番茄钟系统
- **「道家项目要改一下」** → 修改道家获客营销项目

---

## 关键信息

### 番茄钟 Web App
- **访问地址**: http://8.152.212.49:9998
- **进程名**: pomodoro（PM2 管理）
- **技术栈**: Node.js + Express + SQLite
- **代码仓库**: https://github.com/Ace-Hanny/openclaw-task-planner

### 道家获客营销助手
- **知识库 Space ID**: `7614062693431135193`
- **相关文档数**: 9个知识库文档
- **技术栈**: React（v2.0 迁移中）

**项目页面**：
1. 首页/仪表盘
2. 客户管理
3. 内容管理
4. 营销活动
5. 数据分析

### openclaw-task-planner
- **代码仓库**: https://github.com/Ace-Hanny/openclaw-task-planner
- **功能**: 任务规划系统

---

## 常用命令速查

### PM2
```bash
pm2 status              # 查看所有进程状态
pm2 logs pomodoro       # 查看日志
pm2 restart pomodoro    # 重启服务
pm2 stop pomodoro       # 停止服务
pm2 start pomodoro      # 启动服务
pm2 delete pomodoro     # 删除进程
```

### Git
```bash
git status              # 查看状态
git add .               # 添加所有文件
git commit -m "msg"     # 提交
git push origin main    # 推送
git pull origin main    # 拉取
```

### 端口占用
```bash
lsof -i :9998           # 查看端口占用
kill -9 <PID>           # 强制杀掉进程
```

---

## 技术栈

### 前端
- React
- HTML/CSS/JavaScript

### 后端
- Node.js
- Express
- SQLite

### 部署
- PM2（进程管理）
- Nginx（反向代理）

### 开发工具
- Git
- GitHub
- VS Code

---

## 踩坑记录

### PM2 进程管理
1. 进程异常时先查看日志：`pm2 logs pomodoro`
2. 端口占用时：`lsof -i :9998` 查看占用进程
3. 重启前先 stop，再 start

### 数据库操作
1. SQLite 文件权限问题
2. 数据库锁定问题（并发写入）
3. 备份数据库后再执行 DDL 操作

### 部署问题
1. 环境变量配置
2. 依赖版本冲突
3. 生产环境配置与开发环境不同

---

*最后更新：2026-05-06*
