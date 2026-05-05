# 飞书 API 配置

## 应用凭证

**App ID**: `cli_a93b8c73d4f95bd1`
**App Secret**: `3Tgwk4z6ZQgYGkjYOTqjCdbj052rjmjO`

## API 调用方式

### 1. 获取 access_token

```javascript
const response = await fetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    app_id: 'cli_a93b8c73d4f95bd1',
    app_secret: '3Tgwk4z6ZQgYGkjYOTqjCdbj052rjmjO'
  })
});

const data = await response.json();
const accessToken = data.tenant_access_token;
```

### 2. 获取多维表格记录

```javascript
const response = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records`, {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  }
});
```

### 3. 筛选今日数据

```javascript
// 今日时间戳（毫秒）
const today = new Date();
today.setHours(0, 0, 0, 0);
const todayTimestamp = today.getTime();

const response = await fetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${appToken}/tables/${tableId}/records`, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    filter: {
      conjunction: 'and',
      conditions: [
        {
          field_name: '日期',
          operator: 'isGreaterEqual',
          value: [todayTimestamp]
        }
      ]
    }
  })
});
```

## 数据源配置

- **App Token**: `Vz32b62HEaxiMNsGooeccohXnNb`
- **饮食明细表 ID**: `tblLjAb2JCQwrh77`
- **运动明细表 ID**: `tblBAYldJiWvQeD0`
- **每日汇总表 ID**: `tblNnnvQ5OfY6VF0`

## 注意事项

1. access_token 有效期 2 小时，需要缓存
2. 每次请求都需要带上 Authorization header
3. 日期字段使用毫秒时间戳格式