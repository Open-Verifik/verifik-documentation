# 페루 — 차량 정보 (v3)

> GET /v3/pe/vehiculo/placa를 통해 번호판으로 페루 차량 정보 및 제원(technicalSheet)을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/peru/vehicle-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/vehiculo/placa`

페루 차량 정보 v3 서비스는 번호판(plate)으로 등록 차량 정보와 사용 가능한 경우 제원 시트 technicalSheet (engine, performance, 길이·너비·높이·축거·공차중량·연료탱크·도어·승차정원을 포함한 dimensions)를 반환합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 공백이나 마침표 없이 조회할 차량 번호판입니다. Example: `ABC123`. |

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
    "brand": "TOYOTA",
    "chasisSerial": "CH000001",
    "color": "PLATA METALICO",
    "engineSerial": "EN000001",
    "model": "COROLLA XLI",
    "office": "LIMA",
    "owners": [
      "SANDBOX OWNER"
    ],
    "plate": "ABC10001",
    "serial": "CH000001",
    "status": "EN CIRCULACION",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.5L",
        "fuel": "GASOLINA",
        "powerHp": "105"
      },
      "performance": {
        "cityConsumption": "12 km/L",
        "highwayConsumption": "15 km/L"
      },
      "dimensions": {
        "length": "4630 mm",
        "width": "1780 mm",
        "height": "1435 mm",
        "wheelbase": "2700 mm",
        "curbWeight": "1280 kg",
        "fuelTank": "50 l",
        "doors": "4",
        "occupants": "5"
      }
    },
    "vin": "CH000001",
    "year": "2022"
  },
  "signature": {
    "dateTime": "November 13, 2026 5:43 PM",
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

### 참고

- 일치하는 제원 데이터가 없는 경우 `technicalSheet`(`dimensions`: `length`, `width`, `height`, `wheelbase`, `curbWeight`, `fuelTank`, `doors`, `occupants`)는 `null`이거나 일부만 채워질 수 있습니다.
- **샌드박스 모드**에서는 `ABC10001`–`ABC10010` 번호판이 안정적인 데모 프로필을 반환합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v3/pe/vehiculo/placa
```

- Query params: `plate`
