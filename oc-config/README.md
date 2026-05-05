# OpenClaw 完整配置备份

## 备份时间
2026-05-05 15:30 UTC

## 目录结构

```
oc-config/
├── MEMORY.md              # 长期记忆（核心配置、踩坑记录、关键信息）
├── SOUL.md                # 人格定义（我是谁、工作原则、Boss偏好）
├── USER.md                # 用户信息（Boss基本信息）
├── HEARTBEAT.md           # 定期检查项配置
├── AGENTS.md              # Agent工作规则
├── TOOLS.md               # 工具使用笔记
├── IDENTITY.md            # 身份定义
│
├── memory/                # 每日记忆文件（2026-03-12 至 2026-05-05）
│   ├── 2026-03-*.md
│   ├── 2026-04-*.md
│   ├── 2026-05-*.md
│   ├── heartbeat-state.json
│   └── 其他研究文件
│
├── skills/                # 所有技能完整备份
│   ├── content-collector/
│   ├── content-ops-skill/
│   ├── create-feishu-doc-skill/
│   ├── feishu-wiki-manage/
│   ├── miaoda-doc-parse/
│   ├── miaoda-image-understanding/
│   ├── miaoda-speech-to-text/
│   ├── miaoda-text-gen-image/
│   ├── miaoda-web-fetch/
│   ├── miaoda-web-search/
│   ├── pptx-design-agent/
│   ├── second-brain/
│   └── xiangxin-xiangyang-writer/
│
├── extensions/            # OpenClaw 扩展插件
│   ├── openclaw-extension-miaoda/
│   ├── openclaw-extension-miaoda-coding/
│   ├── openclaw-lark/
│   └── openclaw-mem0-plugin/
│
├── openclaw-config/       # OpenClaw 主配置
│   └── openclaw.json      # 核心配置文件（含工具、技能、渠道配置）
│
├── scripts/               # 启动脚本
│   ├── start.sh
│   ├── stop.sh
│   └── restart.sh
│
├── spark-config/          # Spark 配置
│   ├── core-backup.json
│   └── meta.json
│
├── workspace-projects/    # Workspace 项目
│   ├── diet-exercise-dashboard/  # 饮食运动看板
│   ├── pomodoro/                  # 番茄钟项目
│   ├── second-brain/              # 第二大脑配置
│   └── github-repos/              # GitHub 仓库信息
│
└── agents-config/         # 子 Agent 配置
    └── reader-writer/
```

## 备份内容说明

### 核心配置文件
| 文件 | 说明 | 大小 |
|------|------|------|
| MEMORY.md | 定时任务清单、关键信息、踩坑记录 | ~26KB |
| SOUL.md | 人格定义、工作原则 | ~3KB |
| USER.md | Boss基本信息 | ~1KB |
| AGENTS.md | Agent工作规则 | ~13KB |
| openclaw.json | OpenClaw主配置 | ~16KB |

### Skills（13个）
完整备份每个技能的所有文件（SKILL.md + 相关脚本）

### Extensions（4个）
- openclaw-extension-miaoda: 妙搭基础扩展
- openclaw-extension-miaoda-coding: 妙搭代码生成
- openclaw-lark: 飞书集成
- openclaw-mem0-plugin: Memory插件

### Workspace项目
- diet-exercise-dashboard: 饮食运动数据看板
- pomodoro: 番茄钟 Web App
- second-brain: 第二大脑配置

### Cron定时任务（18个启用）
详见 MEMORY.md 中的「定时任务清单」

## 敏感信息提醒

⚠️ 以下文件包含敏感信息：
- openclaw.json（含 API endpoints、渠道配置）
- MEMORY.md（含多维表格 Token、知识库 ID）

建议：上传到私有仓库

---
*备份完成时间: 2026-05-05 15:30 UTC*