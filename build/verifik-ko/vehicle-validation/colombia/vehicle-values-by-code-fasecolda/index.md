# 🇨🇴 Fasecolda — 코드별 차량 가치

> Fasecolda 코드로 차량 가치·사양 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/vehicle-values-by-code-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/values-by-code`

Fasecolda codeFasecolda(카탈로그 코드)를 쿼리로 보내 차량 속성과 상업 가격 정보를 조회합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `codeFasecolda` | `string` | Yes | — | Fasecolda 차량 구성 코드. Example: `08032036`. |

### Example Query

```json
{
  "codeFasecolda": "08032036"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "absShow": "NO",
    "airbags": "0",
    "airconditioningShow": "SI",
    "axles": "2",
    "bcpp": "64200",
    "brakes": "DISCO/TAMBOR",
    "capacityLoad": "0",
    "capacityPassengers": "5",
    "category": "LIVIANO PASAJEROS",
    "class": "AUTOMOVIL",
    "country": "COL",
    "cylinderCapacity": "1598",
    "doors": "5",
    "electricChairs": "0",
    "electricGlasses": "0",
    "electricMirrors": "0",
    "explorersShow": "NO",
    "foodSystem": "NO APLICA",
    "fuel": "GASOLINA",
    "groupUpdate": "1",
    "homoloCode": "08001151",
    "importedShow": "NO",
    "line1": "SANDERO [FL]",
    "line2": "AUTHENTIQUE",
    "line3": "MT 1600CC 8V AA",
    "long": "4057",
    "marke": "RENAULT",
    "novelty": "A",
    "observation": "",
    "plate": "ABC123",
    "power": "90",
    "rearSuspension": "NO APLICA",
    "reverseCameraShow": "NO",
    "segmentCylinder": "L",
    "segmentSize": "B",
    "sensorsShow": "NO",
    "service": "PARTICULAR",
    "sunroofShow": "NO",
    "tachometer": "NO APLICA",
    "traction": "DELANTERA",
    "transmission": "4X2",
    "typeAddress": "HIDRÁULICA",
    "typeAirConditioning": "MANUAL",
    "typeBox": "MECANICA",
    "typeHeadlights": "HALOGENO",
    "typology": "HATCHBACK",
    "upholsteryLeatherShow": "NO",
    "valueModel": [
      {
        "modelo": "2016",
        "valor": 34500,
        "estado": "USADO",
        "modeloId": 47,
        "idEstado": 1
      },
      {
        "modelo": "2015",
        "valor": 32800,
        "estado": "USADO",
        "modeloId": 46,
        "idEstado": 1
      }
    ],
    "weight": "1108"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "October 12, 2023 7:38 PM"
  },
  "id": "mhlt7"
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
  "message": "missing codeFasecolda"
}
```

### 참고(Notes)

- Fasecolda 코드는 모델·트림 조합을 가리키는 식별자입니다.
- 번호판 조회(values-by-plate)와 동일한 수준의 상세 정보가 반환될 수 있습니다.
- 금액은 콜롬비아 페소(COP)입니다.
- **`bcpp`** 는 기준 상업 기본 가격입니다.
- **`estado: "USADO"`** 는 중고 가치 구분 예시입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/values-by-code
```

- Query params: `codeFasecolda`
