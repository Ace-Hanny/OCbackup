# 样式修改要求

## 边框修改
- **去掉黑色边框**
- **改用阴影效果**：使用 `box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1)` 或类似的柔和阴影
- 保持绿色主色调（用户喜欢）

## 真实数据对接

**飞书多维表格 API 配置：**
- App Token: `Vz32b62HEaxiMNsGooeccohXnNb`
- 饮食明细表 ID: `tblLjAb2JCQwrh77`
- 运动明细表 ID: `tblBAYldJiWvQeD0`
- 每日汇总表 ID: `tblNnnvQ5OfY6VF0`

**API 调用方式：**
```javascript
// 获取记录列表
GET /open-apis/bitable/v1/apps/{app_token}/tables/{table_id}/records

// 筛选今日数据
{
  "filter": {
    "conjunction": "and",
    "conditions": [
      {
        "field_name": "日期",
        "operator": "isGreater",
        "value": [今日时间戳]
      }
    ]
  }
}
```

**字段映射：**
- 饮食明细表：日期、内容、卡路里、进食时间、备注
- 运动明细表：日期、内容、卡路里、运动时间、备注
- 每日汇总表：日期、体重、体脂率(%)、总摄入、运动消耗、基础代谢(BMR)、总消耗、热量差、当日建议

**数据计算逻辑：**
1. 今日总摄入 = 饮食明细表今日记录的卡路里求和
2. 今日运动消耗 = 运动明细表今日记录的卡路里求和（绝对值）
3. 热量差 = 总消耗 - 总摄入
4. 目标进度 = 当前体重 - 目标体重(60kg)