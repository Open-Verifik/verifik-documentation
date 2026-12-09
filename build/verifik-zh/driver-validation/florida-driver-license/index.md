# 佛罗里达驾照

> GET /v2/usa/florida/driver-license。查询佛罗里达驾照状态和限制。
> Canonical docs: https://docs.verifik.co/verifik-zh/driver-validation/florida-driver-license/

使用驾照号码查询佛罗里达州签发驾照的**状态、限制、背书和指定信息**。

### 接口地址

```
GET https://api.verifik.co/v2/usa/florida/driver-license
```

### 请求头

| 名称 | 值 |
| --- | --- |
| Content-Type | `application/json` |
| Authorization | `Bearer <token>` |

### 参数

| 名称 | 类型 | 必填 | 说明 | 示例 |
| --- | --- | --- | --- | --- |
| `documentNumber` | string | 是 | 佛罗里达驾照号码。 | `B123-456-78-910-0` |

### 请求

```bash
curl "https://api.verifik.co/v2/usa/florida/driver-license?documentNumber=B123-456-78-910-0" \
  -H "Authorization: Bearer <token>"
```

### 200 响应

```json
{
  "data": {
    "documentNumber": "B123-456-78-910-0",
    "status": "Valid",
    "restrictions": "None on Record",
    "endorsements": "None on Record",
    "designations": "None on Record"
  }
}
```
