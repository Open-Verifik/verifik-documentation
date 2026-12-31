# 🇺🇸 美国 - 按 VIN 查询车辆

> 通过 17 位 VIN 验证美国车辆（NHTSA 解码）
> Canonical docs: https://docs.verifik.co/verifik-zh/vehicle-validation/united-states/vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

使用 vin 查询参数（必须为 17 个字符）按 VIN 解码美国车辆。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | 17 位 VIN（字母和数字，不含空格）。 Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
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
  "message": "Validation error message for VIN."
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

此服务解码美国市场车辆的 **17 位车辆识别码（VIN）**，并返回来自 NHTSA VPIC 类数据的结构化车辆属性（品牌、型号、车型年份、发动机、车身类型及相关字段）。

## 功能

- **VIN 解码**：17 位 VIN 验证与解码
- **符合 NHTSA 的数据**：在可用时提供结构化的技术和描述字段
- **与车牌查询一致**：在适用情况下，采用与美国车牌接口相同的规范化车辆对象结构

纯文本 Markdown 参考

### 端点

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- 查询参数：`vin`
