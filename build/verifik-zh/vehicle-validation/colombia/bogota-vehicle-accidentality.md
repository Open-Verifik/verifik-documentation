# 波哥大 — 车辆事故记录

> 通过车牌查询哥伦比亚波哥大登记车辆的事故历史（日期、表单编号、严重程度）。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/bogota-vehicle-accidentality/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/accidentality`

查询波哥大登记车辆的事故历史。通过查询参数 plate 传入车牌。响应中的 accident 数组包含日期、表单编号（form）和严重程度（seriousness）。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询车牌，5–6 位，不含空格或圆点。 Example: `ABC123`. |

### Example Query

```json
{
  "plate": "ABC123"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:58 PM"
  },
  "id": "3C9YY"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate"
}
```

### 说明

- **SOLO DAÑOS** 表示仅财产损失（无人员伤亡）。
- **`form`** 为官方事故报告参考编号。
- **`date`** 可能以西班牙语格式返回（含星期）。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

- Query params: `plate`
