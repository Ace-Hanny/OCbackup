# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## Skills 使用指南

### miaoda-coding（妙搭开发）
- **位置**: ~/workspace/agent/extensions/openclaw-extension-miaoda-coding/skills/miaoda-coding/
- **用途**: 创建/修改网页
- **触发**: 「帮我开发一个工具」

### miaoda-database-skill（数据库操作）
- **位置**: ~/workspace/agent/extensions/openclaw-extension-miaoda-coding/skills/miaoda-database-skill/
- **用途**: 数据库操作（建表、执行 SQL）
- **触发**: 「创建数据库」「执行 SQL」

### healthcheck（主机安全加固）
- **位置**: ~/.npm-global/lib/node_modules/openclaw/skills/healthcheck/
- **用途**: 主机安全检查
- **触发**: 「安全检查」

### skill-creator（创建和编辑 Skills）
- **位置**: ~/.npm-global/lib/node_modules/openclaw/skills/skill-creator/
- **用途**: 创建新的 Skill
- **触发**: 「创建 skill」

---

## 项目配置

### 番茄钟 Web App
- **访问地址**: http://8.152.212.49:9998
- **进程名**: pomodoro（PM2 管理）
- **技术栈**: Node.js + Express + SQLite
- **代码仓库**: https://github.com/Ace-Hanny/openclaw-task-planner

### 道家获客营销助手
- **知识库 Space ID**: 7614062693431135193
- **技术栈**: React（v2.0 迁移中）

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

Add whatever helps you do your job. This is your cheat sheet.
