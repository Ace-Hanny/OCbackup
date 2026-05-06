# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## 飞书知识库节点查询方法

### 问题
`feishu_wiki_space_node` 的 `list` action 容易用错参数，导致只返回根节点。

### 正确流程

**第一步：获取 space_id**
```json
// 1. 先搜索知识库获取 node_token
feishu_search_doc_wiki(query="知识库名称") → node_token

// 2. 用 get 获取 space_id
feishu_wiki_space_node(action="get", token=node_token) → space_id (数字格式)
```

**第二步：列出节点**
```json
// 列根节点
feishu_wiki_space_node(action="list", space_id="xxx")

// 列子节点 ← 关键！用 parent_node_token
feishu_wiki_space_node(action="list", space_id="xxx", parent_node_token="父节点token")
```

**第三步：递归**
对 `has_child: true` 的节点继续用 `parent_node_token` 查询。

### 常见错误

| 错误 | 正确 |
|------|------|
| `node_token` 参数 | `parent_node_token` 参数 |
| 字符串 space_id | 数字 space_id（从 get 接口获取） |

---

## 在知识库中创建多维表格

### 关键参数
必须传入 `node_type: "origin"`，否则 API 会报参数验证失败！

### 调用示例
```json
feishu_wiki_space_node({
  "action": "create",
  "space_id": "知识库SpaceID",
  "title": "表格名称",
  "obj_type": "bitable",
  "node_type": "origin"  // 关键！
})
```

### 返回值
- `node_token`: 知识库节点 token
- `obj_token`: 多维表格 App Token（用于后续操作表格）

---

## 飞书日期时间戳计算方法

### 问题
飞书多维表格的日期字段使用毫秒时间戳，isolated session 的 agent 容易计算错误。

### 时间戳计算规则
```
飞书日期字段 = 当天 00:00:00 的 UTC 时间戳（毫秒）

示例：
- 2026-04-21 00:00:00 UTC = 1776739200000 ms
- 2025-04-21 00:00:00 UTC = 1745251200000 ms
```

### 计算方法
1. 获取今天的日期（UTC）
2. 构造 `YYYY-MM-DDT00:00:00Z` 格式
3. 转换为毫秒时间戳

### 注意事项
- 飞书日期字段不存储时区，统一用 UTC 00:00:00
- 北京时间 00:00 = UTC 16:00（前一天）
- 写入前先计算并验证时间戳

### 查询技巧
- 用 `list` 查询后手动筛选日期字段
- 不要用 `filter`（容易报错）
- 遍历记录时检查「日期」字段是否等于目标时间戳

---

Add whatever helps you do your job. This is your cheat sheet.
