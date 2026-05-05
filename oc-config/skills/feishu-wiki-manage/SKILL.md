---
name: feishu-wiki-manage
description: "飞书知识库管理技能。用于查询知识库节点结构、批量修改标题、新建文档、填充内容。触发词：知识库管理, 查看知识库, 修改知识库标题, 新建知识库文档, 填充知识库内容, wiki管理, 知识库节点"
override-tools:
  - feishu_wiki_space_node
  - feishu_search_doc_wiki
  - feishu_create_doc
  - feishu_update_doc
  - feishu_fetch_doc
---

# 飞书知识库管理技能

本技能用于管理飞书知识库，包括查看节点结构、批量修改标题、新建文档、填充内容。

---

## 一、查看知识库节点结构

### 完整流程

```
搜索知识库 → 获取 space_id → 列出根节点 → 递归获取子节点
```

### 步骤详解

#### 步骤1：搜索知识库获取 node_token

```json
feishu_search_doc_wiki(action="search", query="知识库名称")
```

返回结果中的 `token` 字段即为 `node_token`。

#### 步骤2：获取 space_id

```json
feishu_wiki_space_node(action="get", token="node_token")
```

从返回结果中提取 `space_id`（**数字格式**，如 "7614062693431135193"）。

#### 步骤3：列出根节点

```json
feishu_wiki_space_node(action="list", space_id="数字space_id")
```

#### 步骤4：递归获取子节点

```json
feishu_wiki_space_node(
  action="list", 
  space_id="数字space_id",
  parent_node_token="父节点token"
)
```

**关键点：**
- 用 `parent_node_token` 参数获取子节点（不是 `node_token`）
- 对 `has_child: true` 的节点继续递归查询
- 直到所有节点的 `has_child: false`

### 常见错误

| 错误 | 原因 | 解决方法 |
|------|------|----------|
| "space_id is not int" | space_id 格式错误 | 从 get 接口获取数字格式 |
| 只返回根节点 | 用错参数 | 用 `parent_node_token` 不是 `node_token` |

---

## 二、修改知识库文档标题

### 方法

使用 `feishu_update_doc` 工具修改文档标题：

```json
feishu_update_doc(
  doc_id="文档token",
  mode="overwrite",
  new_title="新标题",
  markdown="文档内容"
)
```

### 重要提示

⚠️ **修改标题时必须同时传入 `markdown` 参数**，否则内容会被清空。

### 批量修改标题示例

```
1. 先获取文档当前内容
   feishu_fetch_doc(doc_id="文档token")

2. 修改标题并保持内容
   feishu_update_doc(
     doc_id="文档token",
     mode="overwrite",
     new_title="01. 新标题",
     markdown="原有内容或更新后的内容"
   )
```

---

## 三、在知识库中新建文档

### 方法1：直接在知识库节点下创建（推荐）

```json
feishu_create_doc(
  title="文档标题",
  markdown="文档内容",
  wiki_node="父节点token"
)
```

返回结果中的 `doc_url` 包含新创建的 wiki token。

### 方法2：先创建文档再添加到知识库

```json
// 1. 创建文档
feishu_create_doc(
  title="文档标题",
  markdown="文档内容"
)

// 2. 使用 feishu_wiki_space_node 的 create action 添加到知识库
// （需要授权）
```

### 参数说明

| 参数 | 说明 | 必填 |
|------|------|------|
| title | 文档标题 | 是 |
| markdown | 文档内容 | 是 |
| wiki_node | 父节点token | 否（不传则创建在根目录） |

---

## 四、填充文档内容

### 覆盖模式（完全替换）

```json
feishu_update_doc(
  doc_id="文档token",
  mode="overwrite",
  markdown="新的完整内容"
)
```

### 追加模式（在末尾添加）

```json
feishu_update_doc(
  doc_id="文档token",
  mode="append",
  markdown="追加的内容"
)
```

### 定位替换（替换指定部分）

```json
feishu_update_doc(
  doc_id="文档token",
  mode="replace_range",
  selection_by_title="## 章节标题",
  markdown="替换后的内容"
)
```

### 全文替换

```json
feishu_update_doc(
  doc_id="文档token",
  mode="replace_all",
  selection_with_ellipsis="开头内容...结尾内容",
  markdown="替换后的内容"
)
```

---

## 五、完整工作流程

### 场景：优化知识库结构并填充内容

```
┌─────────────────────────────────────────────────────────────┐
│  第一步：查询知识库结构                                        │
├─────────────────────────────────────────────────────────────┤
│  1. feishu_search_doc_wiki → 获取 node_token                 │
│  2. feishu_wiki_space_node(get) → 获取 space_id              │
│  3. feishu_wiki_space_node(list) → 递归获取所有节点           │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  第二步：规划新的结构                                          │
├─────────────────────────────────────────────────────────────┤
│  - 确定需要新建的文档                                          │
│  - 确定需要修改的标题                                          │
│  - 确定需要填充的内容                                          │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  第三步：批量修改标题                                          │
├─────────────────────────────────────────────────────────────┤
│  feishu_update_doc(                                           │
│    doc_id="文档token",                                        │
│    mode="overwrite",                                          │
│    new_title="新标题",                                        │
│    markdown="保持原有内容"                                     │
│  )                                                            │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  第四步：新建文档                                              │
├─────────────────────────────────────────────────────────────┤
│  feishu_create_doc(                                           │
│    title="文档标题",                                          │
│    markdown="文档内容",                                       │
│    wiki_node="父节点token"                                    │
│  )                                                            │
└─────────────────────────────────────────────────────────────┘
                              ↓
┌─────────────────────────────────────────────────────────────┐
│  第五步：填充内容                                              │
├─────────────────────────────────────────────────────────────┤
│  feishu_update_doc(                                           │
│    doc_id="文档token",                                        │
│    mode="overwrite",  // 或 append, replace_range            │
│    markdown="内容"                                            │
│  )                                                            │
└─────────────────────────────────────────────────────────────┘
```

---

## 六、实战案例

### 案例1：查看知识库完整结构

**用户需求：** 查看「一人公司指南」知识库的所有节点

**执行步骤：**

```
1. feishu_search_doc_wiki(query="一人公司指南")
   → node_token: "UAjQwBotxixGlOkEP46cFKdtnf1"

2. feishu_wiki_space_node(action="get", token="UAjQwBotxixGlOkEP46cFKdtnf1")
   → space_id: "7610624941582535622"

3. feishu_wiki_space_node(action="list", space_id="7610624941582535622")
   → 返回根节点列表

4. 对每个 has_child=true 的节点：
   feishu_wiki_space_node(
     action="list", 
     space_id="7610624941582535622",
     parent_node_token="节点token"
   )
   → 返回子节点列表

5. 递归步骤4直到所有节点 has_child=false
```

### 案例2：批量修改标题格式

**用户需求：** 将所有标题改为 "01. 标题" 格式

**执行步骤：**

```
1. 获取所有节点信息（参考案例1）

2. 对每个文档：
   a. feishu_fetch_doc(doc_id="文档token")  // 获取当前内容
   b. feishu_update_doc(
        doc_id="文档token",
        mode="overwrite",
        new_title="01. 新标题",
        markdown="原有内容"
      )
```

### 案例3：新建文档并填充内容

**用户需求：** 在「一人公司指南」下新建「政策补贴」章节

**执行步骤：**

```
1. feishu_create_doc(
     title="07. 政策补贴与融资渠道",
     markdown="# 政策补贴与融资渠道\n\n> 用好政策红利...",
     wiki_node="BAIQw0BFfivIBwky8VZcNCurnne"  // 首页节点token
   )
   → 文档创建成功，返回 doc_url

2. 如需更新内容：
   feishu_update_doc(
     doc_id="文档token",
     mode="append",
     markdown="追加的新内容"
   )
```

---

## 七、工具速查表

| 操作 | 工具 | 关键参数 |
|------|------|----------|
| 搜索知识库 | feishu_search_doc_wiki | query |
| 获取 space_id | feishu_wiki_space_node | action="get", token |
| 列出根节点 | feishu_wiki_space_node | action="list", space_id |
| 列出子节点 | feishu_wiki_space_node | action="list", space_id, parent_node_token |
| 获取文档内容 | feishu_fetch_doc | doc_id |
| 修改标题 | feishu_update_doc | doc_id, mode, new_title, markdown |
| 新建文档 | feishu_create_doc | title, markdown, wiki_node |
| 覆盖内容 | feishu_update_doc | doc_id, mode="overwrite", markdown |
| 追加内容 | feishu_update_doc | doc_id, mode="append", markdown |
| 替换内容 | feishu_update_doc | doc_id, mode="replace_range", selection_by_title, markdown |

---

## 八、常见问题 FAQ

### Q1: list 返回的是根节点，不是子节点？

**原因：** 用错了参数

**解决：** 使用 `parent_node_token` 参数，不是 `node_token` 参数

```json
// ❌ 错误
feishu_wiki_space_node(action="list", space_id="xxx", node_token="父节点")

// ✅ 正确
feishu_wiki_space_node(action="list", space_id="xxx", parent_node_token="父节点")
```

### Q2: space_id 报错 "is not int"？

**原因：** space_id 格式错误

**解决：** 从 `get` 接口获取数字格式的 space_id

```json
// 先用 get 获取
feishu_wiki_space_node(action="get", token="node_token")
// 返回 space_id: "7614062693431135193" (数字格式)

// 再用 list
feishu_wiki_space_node(action="list", space_id="7614062693431135193")
```

### Q3: 修改标题后内容丢失？

**原因：** 没有传入 markdown 参数

**解决：** 修改标题时必须同时传入 markdown 参数

```json
// ❌ 错误 - 内容会丢失
feishu_update_doc(doc_id="xxx", mode="overwrite", new_title="新标题")

// ✅ 正确 - 保持内容
feishu_update_doc(
  doc_id="xxx", 
  mode="overwrite", 
  new_title="新标题",
  markdown="原有内容或新内容"
)
```

### Q4: 新建文档没有出现在知识库中？

**原因：** 没有指定父节点

**解决：** 传入 `wiki_node` 参数

```json
// ❌ 错误 - 文档创建在根目录
feishu_create_doc(title="标题", markdown="内容")

// ✅ 正确 - 文档创建在指定节点下
feishu_create_doc(
  title="标题", 
  markdown="内容",
  wiki_node="父节点token"
)
```

### Q5: 如何获取文档的 node_token？

**方法1：** 从 wiki URL 中提取

```
https://my.feishu.cn/wiki/KJY9w3atziD2F3kKWhrcZN9RnJf
                              ↑ 这部分是 node_token
```

**方法2：** 通过 list 接口获取

```json
feishu_wiki_space_node(action="list", space_id="xxx")
// 返回每个节点的 node_token
```

---

## 九、最佳实践

### 1. 先查询再操作

在修改或删除前，先获取完整的知识库结构，避免误操作。

### 2. 批量操作前备份

批量修改标题或内容前，建议先导出原有内容作为备份。

### 3. 使用有意义的标题格式

推荐使用编号格式，如：
- 一级：01. 首页、02. 公司注册指南
- 二级：01. 注册类型选择、02. 注册流程

### 4. 内容结构化

使用 Markdown 标准格式：
- 一级标题 `#` 作为文档标题
- 二级标题 `##` 作为章节
- 三级标题 `###` 作为小节

### 5. 递归查询时注意性能

对于大型知识库，分批查询子节点，避免一次性获取过多数据。

---

*最后更新：2026年3月*