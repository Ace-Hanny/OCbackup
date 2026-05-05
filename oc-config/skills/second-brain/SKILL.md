# 第二大脑 Skill

快速记录想法、自动整理、智能检索的知识管理系统。

## 触发词

记录想法、记一个想法、收藏、网页剪藏、整理想法、查询想法、第二大脑

## 功能

1. **快速记录** - 文字、语音、网页剪藏
2. **自动分类** - AI 分析内容类型并打标签
3. **每周整理** - cron 定时任务生成周报
4. **智能检索** - 按关键词或语义搜索

## 配置

### 多维表格

- **App Token**: `YDAcbV2AhadgVBsAXHPcZKwUnsf`
- **Table ID**: `tblzN13r2AhPlOml`
- **URL**: https://my.feishu.cn/base/YDAcbV2AhadgVBsAXHPcZKwUnsf

### 字段结构

| 字段 | 类型 | 说明 |
|------|------|------|
| 标题 | 文本（主键） | 想法的简短标题 |
| 备注 | 文本 | 链接或补充说明 |
| 类型 | 单选 | 💡想法、⭐收藏 |
| 标签 | 多选 | 自动/手动打的标签 |
| 来源 | 单选 | 手动记录、网页剪藏 |
| 优先级 | 单选 | 🟡中 |
| 状态 | 单选 | 待处理、已处理、已归档 |
| 创建时间 | 日期 | 自动记录 |

### 周报系统

- **周报目录 node_token**: `OXkGwtJdYiUdsDk7kvccZCEwnzg`
- **定时任务 Job ID**: `11c519d5-ea90-4e4b-b388-58f68bd89f67`
- **执行时间**: 每周日 21:00 (Asia/Shanghai)

### 本地配置

- **配置文件**: `/home/gem/workspace/agent/workspace/second-brain/config.json`

## 使用方法

### 记录想法

```
用户: 记一个想法：AI Agent 的未来是协作式的
```

执行：
1. 解析内容，提取标题
2. 自动分类（💡想法）
3. 提取关键词作为标签
4. 写入多维表格

### 网页剪藏

```
用户: 这篇文章不错，帮我收藏一下 https://xxx
```

执行：
1. 用 feishu_fetch_doc 或 miaoda-web-fetch 抓取内容
2. 提取标题和摘要
3. 写入多维表格（类型：⭐收藏，备注：链接）

### 查询想法

```
用户: 我之前记录过关于 AI 的想法吗？
```

执行：
1. 用 feishu_bitable_app_table_record 的 list action 搜索
2. 返回匹配的记录

### 整理想法

```
用户: 帮我整理一下本周的想法
```

执行：
1. 读取本周记录
2. 按类型分类
3. 生成周报文档
4. 写入飞书知识库

## API 调用示例

### 创建记录

```json
{
  "action": "create",
  "app_token": "YDAcbV2AhadgVBsAXHPcZKwUnsf",
  "table_id": "tblzN13r2AhPlOml",
  "fields": {
    "标题": "AI Agent 协作模式",
    "备注": "",
    "类型": "💡想法",
    "标签": ["AI", "Agent"],
    "来源": "手动记录",
    "优先级": "🟡中",
    "状态": "待处理",
    "创建时间": 1741795200000
  }
}
```

### 搜索记录

```json
{
  "action": "list",
  "app_token": "YDAcbV2AhadgVBsAXHPcZKwUnsf",
  "table_id": "tblzN13r2AhPlOml",
  "filter": {
    "conjunction": "and",
    "conditions": [
      {
        "field_name": "标题",
        "operator": "contains",
        "value": ["AI"]
      }
    ]
  }
}
```

## 相关链接

- [多维表格](https://my.feishu.cn/base/YDAcbV2AhadgVBsAXHPcZKwUnsf)
- [第二大脑实践文档](https://www.feishu.cn/wiki/VMs0wD7gcipXESkyR55cXBGLnue)
- [周报目录](https://www.feishu.cn/wiki/YoUAdhUIQoGxfyxgv4Tc6gWon6b)

## 注意事项

1. 创建时间字段需要手动填入时间戳（毫秒）
2. 标签字段会自动累积新标签
3. 周报定时任务每周日 21:00 自动执行