# 玻利维亚 - 车辆 SOAT

> 通过车牌号查询玻利维亚强制交通事故保险（SOAT）。返回保险有效期、车辆分类、省（department）及计算状态。
> Canonical docs: https://docs.verifik.co/verifik-zh/transit/bolivia/vehicle-soat/

Verifik 通过**车牌号**查询玻利维亚官方 **SOAT**（*Seguro Obligatorio de Accidentes de Tránsito*）登记。可用于**车队合规**、**保险核验**和**交通检查**。

在数据源提供时，返回 SOAT 保险详情：

- **`plate`** — 车辆车牌号（**5–8** 位），规范为大写
- **`managementYear`** — SOAT 管理或保险年度
- **`validFrom`** / **`validTo`** — 保险有效期（DD/MM/YYYY）
- **`vehicleType`** — 车辆类别（如 AUTOMOVIL、VAGONETA、MOTOCICLETA）
- **`useType`** — 使用分类（PARTICULAR、COMERCIAL）
- **`department`** — 保单关联的省（department）
- **`status`** — 计算状态：VIGENTE、VENCIDO 或 PENDIENTE
- Verifik **签名** 响应

### Endpoint

```
GET v2/bo/vehicle-soat
```

### Headers

| Header | Value | Description |
| --- | --- | --- |
| Accept | application/json | 响应格式 |
| Authorization | Bearer \<token\> | 您的 Verifik JWT |

### Parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| plate | String | Yes | 无空格的车牌号（**5–8** 位）。 |
| force | String | No | 设为 `true` 可绕过缓存并获取最新数据。 |

### Request

#### JavaScript

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/bo/vehicle-soat", {
  params: { plate: "1852PHD" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/bo/vehicle-soat"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "1852PHD"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "plate": "1852PHD",
    "managementYear": "2026",
    "validFrom": "01/01/2026",
    "validTo": "31/12/2026",
    "vehicleType": "VAGONETA",
    "useType": "PARTICULAR",
    "department": "LA PAZ",
    "status": "VIGENTE"
  },
  "signature": {
    "dateTime": "July 2, 2026 3:00 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### Notes

- **`plate`** 为必填；中间件会将其规范为大写。
- **`status`** 根据当前日期相对 **`validFrom`** 和 **`validTo`** 计算。
- 需要绕过 MongoDB 缓存记录时使用 **`force=true`**。
- 响应包含**敏感车辆数据**；请遵守适用的隐私法规。
