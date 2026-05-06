# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## Skills 使用指南

### cto-ai-insight（CTO × AI 落地方法论公众号写作）
- **位置**: ~/.npm-global/lib/node_modules/openclaw/skills/cto-ai-insight/
- **用途**: 写 CTO 向公众号文章
- **触发**: 「写公众号文章」+ CTO 内容

### xiangxin-xiangyang-writer（向心向阳公众号写作）
- **位置**: ~/workspace/agent/skills/xiangxin-xiangyang-writer/
- **用途**: 写普通人向公众号文章
- **触发**: 「写公众号文章」+ 普通人内容

### pptx-design-agent（PowerPoint 设计）
- **位置**: ~/workspace/agent/skills/pptx-design-agent/
- **用途**: 设计培训课程 PPT
- **触发**: 「写培训课程」

### miaoda-web-fetch（网页抓取）
- **位置**: ~/workspace/agent/skills/miaoda-web-fetch/
- **用途**: 抓取网页内容
- **触发**: 「抓取网页」「读取网页」

### miaoda-web-search（网页搜索）
- **位置**: ~/workspace/agent/skills/miaoda-web-search/
- **用途**: 搜索网页信息
- **触发**: 「搜索」「查一下」

### miaoda-doc-parse（文档解析）
- **位置**: ~/workspace/agent/skills/miaoda-doc-parse/
- **用途**: 解析 PDF/Word/Excel 等文档
- **触发**: 「解析文档」「读取 PDF」

### miaoda-image-understanding（图片理解）
- **位置**: ~/workspace/agent/skills/miaoda-image-understanding/
- **用途**: 理解图片内容
- **触发**: 收到图片时自动调用

### miaoda-text-gen-image（文字生成图片）
- **位置**: ~/workspace/agent/skills/miaoda-text-gen-image/
- **用途**: 生成配图
- **触发**: 「生成图片」「画图」

---

## 内容输出格式

### 公众号文章
```markdown
# 标题

## 引言
...

## 正文
...

## 总结
...
```

### 培训课程
```markdown
# 课程名称

## 课程目标
...

## 课程大纲
1. 模块一
2. 模块二
3. 模块三

## 详细内容
...
```

### 咨询报告
```markdown
# 企业 AI 落地诊断报告

## 企业信息
...

## 痛点分析
...

## 场景选择
...

## 落地方案
...

## ROI 测算
...
```

---

Add whatever helps you do your job. This is your cheat sheet.
