# 厄瓜多尔 — 按车牌查车辆（v3）

> 在 GET /v3/ec/vehiculo/placa 按车牌读取厄瓜多尔车辆，含识别字段、revision 和 technicalSheet。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/ecuador/vehicle-by-plate-v3/

**厄瓜多尔车辆 v3** 查询是 `GET /v3/ec/vehiculo/placa`。`plate` 必填。正文包含识别字段（`vin`、`brand`、`model`、`year`、`color` 及车牌数据）、带检验日期的 `revision`，以及含发动机、性能和尺寸的 `technicalSheet`。

## 调用返回的内容

- 识别：`vin`、`brand`、`model`、`year`、`color`
- 含检验的 `revision`
- `technicalSheet.engine`、`performance` 与 `dimensions`

## 使用场景

- 投保前确认车辆。
- 读取最近检验年份。
- 把 VIN 和车牌一起保存。

---

## API 参考

### Endpoint

```http
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

预期有 `plate`、识别字段、`revision` 和 `technicalSheet`。未知车牌为 404 `NotFound`。

### Headers

| 名称 | 值 | 说明 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 请求格式 |
| Accept | `application/json` | 响应格式 |
| Authorization | `Bearer <token>` | 客户端 JWT |

### Parameters

| 名称 | 类型 | 必填 | 示例 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | string | **是** | `ABC1234` | 厄瓜多尔车牌。必填。 |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v3/ec/vehiculo/placa",
  params: {
    plate: "ABC1234",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v3/ec/vehiculo/placa"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "plate": "ABC1234",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v3/ec/vehiculo/placa?plate=ABC1234" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### Response

#### 200（找到记录）

```json
{
  "data": {
    "plate": "ABC1234",
    "vin": "9BWZZZ377VT004251",
    "brand": "CHEVROLET",
    "model": "SAIL",
    "year": "2020",
    "color": "BLANCO",
    "revision": {
      "lastInspectionYear": "2024",
      "inspections": []
    },
    "technicalSheet": {
      "engine": {},
      "performance": {},
      "dimensions": {}
    }
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409（缺少参数）

```json
{
  "code": "MissingParameter",
  "message": "\"plate\" is required"
}
```

#### 404（未找到）

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401（未授权）

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500（数据源不可用）

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### 说明

- 路径是第 3 版：`/v3/ec/vehiculo/placa`。
- 唯一必填查询参数是 `plate`。
- 未知车牌为 404 `NotFound`。
- 在 `Authorization` 头中发送 Bearer JWT。
- JSON 示例只说明字段形状。实际调用返回你所发送数值对应的记录。
- 不要发送绕过缓存的标志。本页只记录客户端参数。

---

## 沙盒

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| 数据源有记录 | `plate: "ABC1234"` | 含识别、revision 和 technicalSheet 的 200。 |
| 缺少必填值 | Omit `plate` | 409 MissingParameter。 |
| 未知的值 | `plate: "ZZZ0000"` | 车牌未知时为 404 NotFound。 |

401 when the bearer token is missing or rejected.
