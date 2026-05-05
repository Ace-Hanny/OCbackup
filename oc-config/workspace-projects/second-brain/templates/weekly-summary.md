# 本周想法汇总 - {{date}}

## 📊 统计

- 总记录数：{{total_count}}
- 💡想法：{{idea_count}}
- 🔥灵感：{{inspiration_count}}
- 📋待办：{{todo_count}}
- 📝笔记：{{note_count}}
- ⭐收藏：{{bookmark_count}}

---

## 💡 想法类

{{#ideas}}
### {{title}}
- 内容：{{content}}
- 标签：{{tags}}
- 创建时间：{{created_time}}
{{/ideas}}

---

## 🔥 灵感类

{{#inspirations}}
### {{title}}
- 内容：{{content}}
- 标签：{{tags}}
- 创建时间：{{created_time}}
{{/inspirations}}

---

## 📋 待办类

{{#todos}}
### {{title}}
- 内容：{{content}}
- 优先级：{{priority}}
- 状态：{{status}}
{{/todos}}

---

## 🔗 发现关联

{{#connections}}
- "{{idea1}}" 与 "{{idea2}}" 都涉及 {{topic}}
{{/connections}}

---

## 📝 下周计划

- [ ] 处理待办事项
- [ ] 深化有价值的想法
- [ ] 归档已完成的内容

---

*生成时间: {{generated_time}}*
