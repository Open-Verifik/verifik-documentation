# 拉美 — 教育与执照统一评分

> 为哥伦比亚、秘鲁、巴拿马、墨西哥或智利的学位和专业执照打分。country 必填，并再加一项身份。
> Canonical docs: https://docs.verifik.co/verifik-zh/identity/latam-education-score/

### Endpoint

**GET** `https://api.verifik.co/v2/score/education`

响应含 0 到 100 的 educationScore、educationTier、highestLevel、hasActiveLicense、hasSanctions 和 credentials。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `country` | `string` | Yes | — | 必填。CO、PE、PA、MX、CL，或英文名 COLOMBIA、PERU、PANAMA、MEXICO、CHILE。 |
| `documentNumber` | `string` | Conditional | — | 需要一项身份：此号码、licenseNumber、fullName，或同时提供 firstName 与 lastName。 Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | 专业执照。可作为必填身份。 Example: `AN205-27910`. |
| `fullName` | `string` | Conditional | — | 全名。可作为必填身份。 Example: `ANA PEREZ`. |

### Example Query

```json
{
  "country": "CO",
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200（找到记录）

```json
{
  "data": {
    "country": "CO",
    "documentNumber": "80123456",
    "educationScore": 70,
    "educationTier": "LICENSED_PROFESSIONAL",
    "highestLevel": "UNIVERSITY",
    "hasActiveLicense": true,
    "totalCredentials": 1,
    "credentials": []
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
  "validationError": "At least one of documentNumber, licenseNumber, fullName, or (firstName + lastName) is required"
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

**教育评分**把 `CO`、`PE`、`PA`、`MX` 或 `CL`（也接受英文国名）的大学学位和专业执照合成一个分数。`country` 必填。还必须发送一项身份：`documentNumber`、`licenseNumber`、`fullName`，或同时发送 `firstName` 与 `lastName`。409 正文是 `{ "validationError": "..." }`，不是 `MissingParameter`。不支持的国家也是 409。

## 调用返回的内容

- `educationScore` 与 `educationTier`
- `highestLevel` 与 `hasActiveLicense`
- `credentials` 与 `checkedSources`

## 使用场景

- 按学位和执照来源给候选人排序。
- 打分前必须有国家。
- 把处分读作分数下降。

---

## API 参考

### 说明

- `country` 必填。
- 409 使用 `validationError`，不是 `MissingParameter`。
- 支持的国家是 CO、PE、PA、MX 和 CL。
- 在 `Authorization` 头中发送 Bearer JWT。
- JSON 示例只说明字段形状。实际调用返回你所发送数值对应的记录。
- 不要发送绕过缓存的标志。本页只记录客户端参数。

---

## 沙盒

| 场景 | 参数 | 结果 |
| :--- | :--- | :--- |
| 数据源有记录 | `country: "CO"`, `documentNumber: "80123456"` | 含 educationScore 和等级的 200。 |
| 缺少必填值 | Omit `country` | 缺少 country 或身份时为 409 `{ validationError }`。 |
| 未知的值 | `country: "US"`, `documentNumber: "1"` | 国家代码不受支持时为 409。 |

401 when the bearer token is missing or rejected.

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/score/education
```

- Query params: `country`, `documentNumber`, `licenseNumber`, `fullName`
