# TOOLS.md - Local Notes

Skills define _how_ tools work. This file is for _your_ specifics — the stuff that's unique to your setup.

## What Goes Here

Things like:

- Camera names and locations
- SSH hosts and aliases
- Preferred voices for TTS
- Speaker/room names
- Device nicknames
- Anything environment-specific

## Examples

```markdown
### Cameras

- living-room → Main area, 180° wide angle
- front-door → Entrance, motion-triggered

### SSH

- home-server → 192.168.1.100, user: admin

### TTS

- Preferred voice: "Nova" (warm, slightly British)
- Default speaker: Kitchen HomePod
```

## Why Separate?

Skills are shared. Your setup is yours. Keeping them apart means you can update skills without losing your notes, and share skills without leaking your infrastructure.

---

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

### 示例
```
1. search → node_token: "KJY9w3atziD2F3kKWhrcZN9RnJf"
2. get(token) → space_id: "7614062693431135193"
3. list(space_id) → 根节点列表
4. list(space_id, parent_node_token) → 子节点
5. 递归步骤4
```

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

### 完整流程
1. 用 `feishu_wiki_space_node` 创建多维表格节点（必须带 `node_type: "origin"`）
2. 用 `feishu_bitable_app_table` 创建数据表
3. 用 `feishu_bitable_app_table_field` 添加字段
4. 删除默认的 "Table" 表（`feishu_bitable_app_table action="delete"`）

### 支持的 obj_type
`doc`, `sheet`, `mindnote`, `bitable`, `file`, `docx`, `slides`, `wiki`

---

Add whatever helps you do your job. This is your cheat sheet.
