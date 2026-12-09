# 🇪🇨 에콰도르 — 차량 검증

> GET /v3/ec/vehiculo/placa로 번호판을 통해 에콰도르 등록 차량 상세와 가능한 경우 기술 사양서 데이터를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/ecuador/vehicle-by-plate/

### Endpoint

**GET** `https://api.verifik.co/v3/ec/vehiculo/placa`

plate(공백·점 없음)로 에콰도르 차량을 조회합니다. 응답에는 가능한 경우 brand, model, year, vin, engineNumber, vehicleClass, vehicleType, color, serviceType, revision, technicalSheet(engine, performance, dimensions)가 포함될 수 있습니다. 검증, 보험, 차량 관리, 컴플라이언스 워크플로에 사용하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판(공백·점 없음). Example: `PBB3239`. |

### Example Query

```json
{
  "plate": "PBB3239"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "CHEVROLET",
    "color": "BLANCO",
    "engineNumber": "ENG10000001",
    "manufactureCountry": "ECUADOR",
    "model": "ONIX LTZ",
    "plate": "PBB3239",
    "previousPlate": null,
    "revision": {
      "registrationFrom": "01-01-2023",
      "registrationUntil": "01-01-2028",
      "lastInspectionYear": "2024",
      "lastInspectionFrom": "01-06-2024",
      "lastInspectionTo": null,
      "inspections": []
    },
    "serviceType": "USO PARTICULAR",
    "technicalSheet": {
      "engine": {
        "engineDescription": "1.4L",
        "fuel": "Petrol (Gasoline)",
        "powerHp": "98 Hp"
      },
      "performance": {
        "cityConsumption": "8.5 l/100 km",
        "highwayConsumption": "6.2 l/100 km"
      },
      "dimensions": {
        "doors": "4",
        "occupants": "5",
        "length": "4500 mm"
      }
    },
    "vehicleClass": "AUTOMOVIL",
    "vehicleType": "SEDAN",
    "vin": "VIN10000001",
    "year": "2019"
  },
  "signature": {
    "dateTime": "July 17, 2026 3:00 PM",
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
  "message": "plate format invalid."
}
```

이 서비스는 번호판(**`plate`**)으로 에콰도르에 등록된 차량 정보를 반환합니다: 제조사, 모델, 연식, 차종, VIN, 엔진 번호, 검사 메타데이터, 가능한 경우 기술 사양서 필드.

### Notes

- 일치하는 기술 데이터가 없을 때 `technicalSheet`는 `null`이거나 부분적으로만 채워질 수 있습니다.
- `revision`은 가용성에 따라 `null`이거나 부분적으로만 채워질 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v3/ec/vehiculo/placa
```

- Query params: `plate`
