# 阅读创作助手

## 用途

这是一个专门用于**阅读**和**创作**的子 Agent。

## 如何调用

在主 Agent 中使用 `sessions_spawn` 调用：

```
sessions_spawn(
  task: "你的阅读/创作任务描述",
  runtime: "subagent",
  mode: "run",
  cwd: "/home/gem/workspace/agent/workspace"
)
```

## 适用场景

- 读取大量文档并总结
- 基于资料撰写文章
- 分析多个文件提取关键信息
- 任何需要大量阅读但不想占用主上下文的任务

## 特点

- 独立上下文，不占主会话
- 任务完成后自动释放
- 专注阅读创作，不做其他事

## 示例任务

```
"阅读 /home/gem/workspace/agent/workspace/docs/ 目录下所有 md 文件，写一篇产品介绍"

"读取这三个文档，分析它们的共同点和差异"

"基于这份资料，写一篇 2000 字的行业分析报告"
```

---

创建时间：2026-03-12
