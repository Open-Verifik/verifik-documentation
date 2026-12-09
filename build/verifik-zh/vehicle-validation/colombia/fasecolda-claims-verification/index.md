# Fasecolda — 理赔 / 事故记录

> 通过 Fasecolda 查询哥伦比亚车辆的保险事故与理赔历史。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/fasecolda-claims-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

从 Fasecolda 官方数据查询车辆的保险事故与理赔历史。通过查询参数 plate 传入哥伦比亚车牌。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 待查询车牌，不含空格或圆点。 Example: `ABC123`. |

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
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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

- 路径中的 **sinister** 对应哥伦比亚保险语境下的理赔 / 事故记录。
- **Pérdida Menor Cuantía** 表示小额损失类理赔（示例值）。
- 每条记录可包含理赔编号、事故日期与保障类型等字段。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Query params: `plate`
