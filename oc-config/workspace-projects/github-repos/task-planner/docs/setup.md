# 安装指南

> ⚠️ 本项目尚在开发中，部分功能可能不稳定

## 前置要求

- [OpenClaw](https://github.com/openclaw/openclaw) 已安装并运行
- 飞书账号（企业版或个人版）
- 飞书多维表格权限
- 飞书日历权限（可选）

## 安装步骤

### 1. 创建飞书多维表格

1. 打开飞书，进入"多维表格"
2. 点击"新建"，选择"空白多维表格"
3. 命名为"任务规划系统"

### 2. 创建数据表

参考 `templates/bitable-structure.json`，创建以下5个表：

- 📆 月度任务
- 📊 周计划
- 📋 日计划
- ⏱️ 执行记录
- 📈 偏差分析

每个表的字段定义见 `templates/bitable-structure.json`。

### 3. 配置 OpenClaw

#### 3.1 启用飞书插件

确保 `openclaw.json` 中已启用飞书插件：

```json
{
  "plugins": {
    "allow": ["feishu-openclaw-plugin"],
    "entries": {
      "feishu-openclaw-plugin": {
        "enabled": true
      }
    }
  }
}
```

#### 3.2 启用飞书任务工具

```json
{
  "skills": {
    "entries": {
      "feishu-task": {
        "enabled": true
      }
    }
  }
}
```

#### 3.3 配置定时任务

使用 OpenClaw 的 cron 功能，设置每日日计划生成任务：

```json
{
  "name": "每日日计划生成",
  "schedule": {
    "kind": "cron",
    "expr": "0 8 * * *",
    "tz": "Asia/Shanghai"
  },
  "sessionTarget": "isolated",
  "payload": {
    "kind": "agentTurn",
    "message": "请执行每日日计划生成任务..."
  }
}
```

完整的 cron 配置参考 `config/cron-jobs.json`。

### 4. 配置环境变量

在 OpenClaw 中配置飞书应用凭证：

```json
{
  "channels": {
    "feishu": {
      "enabled": true,
      "appId": "your_app_id",
      "appSecret": {
        "source": "file",
        "path": "/path/to/secret"
      }
    }
  }
}
```

### 5. 测试运行

1. 重启 OpenClaw
2. 在飞书中与机器人对话，测试功能
3. 检查定时任务是否正常执行

## 下一步

- [使用指南](./usage.md)
- [常见问题](./faq.md)

## 故障排查

### 问题：定时任务不执行

检查：
1. OpenClaw 是否正常运行
2. cron 表达式是否正确
3. 时区设置是否正确

### 问题：飞书 API 报错

检查：
1. 飞书应用权限是否配置正确
2. 用户是否已授权
3. API 凭证是否有效
