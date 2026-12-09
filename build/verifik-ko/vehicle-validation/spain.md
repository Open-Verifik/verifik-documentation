# 스페인

> Verifik으로 번호판(matrícula)으로 스페인 차량 등록 정보를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/vehicle`

스페인 차량 번호판에 대한 차량 정보를 반환합니다. 일치하는 항목이 있을 경우 제조사, 모델, 연식, 차량 종류 등의 필드가 포함됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판(공백 없이). Example: `5684CCD`. |

### Example Query

```json
{
  "plate": "5684CCD"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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

## 활용 사례

- **보험 및 인수 심사**: 번호판으로 차량 속성을 확인합니다.
- **마켓플레이스 및 물류**: 운영 차량 또는 등록 차량을 검증합니다.
- **컴플라이언스**: 스페인에 등록된 차량과 관련된 점검을 지원합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/es/vehicle
```

- Query params: `plate`
