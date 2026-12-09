# 🇨🇱 智利 — 公共交通车辆

> 通过 GET /v2/cl/transport-vehicle 按号牌查询智利公共交通 RNT 登记。
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/chile/transport-vehicle/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/transport-vehicle`

通过 GET /v2/cl/transport-vehicle 按号牌查询智利公共交通 RNT 登记。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Chilean license plate. Example: `BBCC12`. |

### Example Query

```json
{
  "plate": "BBCC12"
}
```

### Sample Responses

#### 200

```json
{
  "data": {},
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

智利公共交通车辆核验服务可查询 **RNT** 登记，获取公交车及其他公共交通号牌的运营商、服务与车辆详情。

## 公共交通车辆查询

### 说明

- Sandbox: plates `BBCC12`–`BBCC21`; `ERR404` → 404.

纯文本 Markdown 参考

### Endpoint

```
GET https://api.verifik.co/v2/cl/transport-vehicle
```

- Query params: `plate`
