# 波哥大 — 车辆罚单

> 通过车牌查询哥伦比亚波哥大车辆的交通罚单与处罚信息。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/colombia/bogota-vehicle-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/fines`

用于按 车牌（plate） 查询哥伦比亚波哥大登记车辆的罚单与处罚。响应包含类型、状态、编号、日期及付款相关信息。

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
    "fines": [
      {
        "type": "Comparendo - comparendera",
        "status": "vigente",
        "number": "11001000000035429360",
        "plate": "ABC123",
        "impositionDate": "14/11/2022",
        "notificationDate": "14/11/2022",
        "balance": "468500",
        "discountValue": "0",
        "pendingBalance": "549500",
        "interest": "81000",
        "total": "549500",
        "totalCollections": "0",
        "impositionMedium": "Control en vía apoyado en dispositivos móviles",
        "courseAttendanceMessage": null,
        "installmentNumber": "0",
        "installmentStatus": null,
        "installmentCount": "0",
        "documentType": "C",
        "documentNumber": "123456789",
        "name": "MATEO VERIFIK",
        "moratoryInterest": "0"
      }
    ],
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 4:03 PM"
  },
  "id": "Y5GS6"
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

- 状态 **vigente** 表示罚单仍有效，需要缴纳。
- **`total`** 可能包含原始金额与累计利息。
- 缴费或申诉时请用 **`number`** 引用具体罚单。

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/fines
```

- Query params: `plate`
