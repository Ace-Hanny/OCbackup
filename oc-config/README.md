# OpenClaw 核心配置备份

## 目录结构

```
oc-config/
├── MEMORY.md          # 长期记忆（核心配置、踩坑记录、关键信息）
├── SOUL.md            # 人格定义（我是谁、工作原则、Boss偏好）
├── USER.md            # 用户信息（Boss的基本信息）
├── HEARTBEAT.md       # 定期检查项配置
├── AGENTS.md          # Agent工作规则
├── TOOLS.md           # 工具使用笔记
├── IDENTITY.md        # 身份定义
├── memory/            # 每日记忆文件（YYYY-MM-DD.md）
├── skills/            # Skill配置文件
│   ├── content-collector/
│   ├── content-ops-skill/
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
└── cron-config/       # 定时任务配置
    └── cron-jobs.json
```

## 备份内容

### 核心配置文件
- **MEMORY.md**: 定时任务清单、关键信息（知识库ID、多维表格Token）、踩坑记录
- **SOUL.md**: 人格定义、工作原则、Boss偏好
- **USER.md**: Boss基本信息、沟通风格
- **HEARTBEAT.md**: 定期检查项（飞书任务同步、Memory维护）

### 每日记忆
- memory/YYYY-MM-DD.md: 每日工作记录

### Skills
- 各技能的 SKILL.md 配置文件

### Cron 任务
- cron-jobs.json: 定时任务清单（19个启用任务）

## 敏感信息说明

⚠️ 以下信息已保留但需注意：
- 多维表格 App Token
- 知识库 Space ID
- 用户 Open ID

建议：上传到私有仓库，或在上传前进行脱敏处理。

---
*备份时间: 2026-05-05*
