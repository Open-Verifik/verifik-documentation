# 美国 — 车辆安全召回

> 按 VIN 或品牌/型号/年份查询美国车辆的官方汽车安全召回、安全活动和缺陷调查。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/united-states/vehicle-safety-recalls/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle/recalls`

按 VIN 或车辆品牌/型号/年份组合查询未完成的汽车安全召回和缺陷活动。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Conditional | — | 标准化的 17 位车辆识别码（例如 5YJSA1E26MF123456）。未提供 make、model 和 modelYear 时必填。 |
| `make` | `string` | Conditional | — | 车辆制造商品牌（例如 TESLA、FORD、TOYOTA）。未提供 vin 时必填。 |
| `model` | `string` | Conditional | — | 车辆型号名称（例如 MODEL S、F-150、CAMRY）。未提供 vin 时必填。 |
| `modelYear` | `string` | Conditional | — | 4 位数的车型年份（例如 2021）。未提供 vin 时必填。 |

### Example Query

```json
{
  "vin": "5YJSA1E26MF123456"
}
```

### Sample Responses

#### 200 (Active Recalls Found)

```json
{
  "data": {
    "vin": "5YJSA1E26MF123456",
    "make": "TESLA",
    "model": "MODEL S",
    "modelYear": "2021",
    "recallsCount": 2,
    "hasRecalls": true,
    "recalls": [
      {
        "campaignNumber": "21V001000",
        "component": "FORWARD COLLISION AVOIDANCE",
        "summary": "The forward-facing cameras may experience intermittent communication loss.",
        "consequence": "Intermittent camera communication may disable safety assist features, increasing crash risk.",
        "remedy": "The manufacturer will inspect and deploy an over-the-air firmware update free of charge.",
        "reportReceivedDate": "2021-01-15"
      },
      {
        "campaignNumber": "21V002000",
        "component": "SEAT BELTS:FRONT:RETRACTOR",
        "summary": "Front row seat belt shoulder anchors may not have been secured properly during assembly.",
        "consequence": "An unanchored seat belt may not adequately restrain an occupant in a collision.",
        "remedy": "Dealers will inspect and tighten the anchor fasteners to proper torque specification.",
        "reportReceivedDate": "2021-06-20"
      }
    ]
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (No Open Recalls)

```json
{
  "data": {
    "vin": "1HGCR2F83HA000000",
    "make": "HONDA",
    "model": "ACCORD",
    "modelYear": "2017",
    "recallsCount": 0,
    "hasRecalls": false,
    "recalls": []
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "Either vin or the combination of (make, model, modelYear) must be provided."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official vehicle safety authority service is temporarily unavailable. Please retry shortly."
}
```

**美国车辆安全召回 API** 查询联邦官方车辆安全记录，获取影响美国道路上机动车的有效安全活动、尚未完成的缺陷补救以及制造商召回信息。

无论是通过唯一的 17 位车辆识别码（VIN）检查单辆汽车，还是按制造商品牌、型号和车型年份筛查整个商用车队，此接口都会直接从官方车辆安全主管部门提供缺陷摘要、风险后果、补救措施和召回活动编号。

---

## API 参考

### 说明

- **联邦安全标准：** 召回活动反映由官方车辆安全主管部门依据 Federal Motor Vehicle Safety Standards（FMVSS）协调的官方缺陷认定和安全通知。
- **车队管理与承保：** 保险公司、汽车贷款机构和车队管理者可利用此接口，在批准租赁或签发商业保单前识别需要紧急维修的车辆。
- **补救费用豁免：** 根据美国联邦法律，无论车辆所有权历史或保修状态如何，安全召回维修均由品牌授权经销商免费进行。

---

## 沙盒测试

在沙盒模式下使用以下测试参数，可模拟每种响应场景，且不消耗生产额度：

| 场景 | 需传入的参数 | 预期的 HTTP 状态与结果 |
| :--- | :--- | :--- |
| **有召回的车辆（按 17 位 VIN）** | `vin: "5YJSA1E26MF123456"` | `200 OK` — `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"`, `recallsCount: 2`, `hasRecalls: true` |
| **有召回的车辆（按品牌/型号/年份）** | `make: "TESLA"`, `model: "MODEL S"`, `modelYear: "2021"` | `200 OK` — `recallsCount: 2`、`hasRecalls: true`，完整的召回活动详情 |
| **未找到 VIN** | `vin: "00000000000000000"` | `404 Not Found` — `code: "NotFound"` |
| **缺少参数** | 省略 `vin` 和 `make`/`model`/`modelYear` | `409 Conflict` — `code: "MissingParameter"` |

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/usa/vehicle/recalls
```

- 查询参数：`vin`、`make`、`model`、`modelYear`
