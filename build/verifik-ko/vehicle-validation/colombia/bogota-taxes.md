# 🇨🇴 보고타 — 차량세

> 보고타 등록 차량의 세금 의무·체납 여부를 소유자 서류와 번호판으로 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/bogota-taxes/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/tax`

보고타에 등록된 차량의 세금 의무 정보를 조회합니다. 소유자 documentType, documentNumber 와 차량 plate 를 쿼리 문자열로 보냅니다. 응답에는 차량 세부 정보와 과세 연도별 의무 상태가 포함됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판. 5–6자. 공백·마침표 없음. Example: `ABC123`. |
| `documentNumber` | `string` | Yes | — | 조회할 신분/사업자 번호. 공백·마침표 없음. Example: `123456789`. |
| `documentType` | `string` | Yes | — | 증명 유형. 허용: CC, NIT. Values: `CC`, `NIT`. |

### Example Query

```json
{
  "plate": "ABC123",
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "details": "",
    "documentNumber": "123456789",
    "documentType": "CC",
    "obligation": {
      "vehicle": [
        {
          "brand": "MAZDA",
          "form": "2020003010100010240",
          "linea": "050365",
          "model": "2021",
          "obligation": "1.080.000",
          "obligationStatus": "Moroso",
          "plate": "ABC123",
          "reference": "0000020034588543",
          "taxableYear": "2020",
          "totalToPay": "1.080.000"
        }
      ]
    },
    "plate": "ABC123"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:59 PM"
  },
  "id": "5P20N"
}
```

#### 400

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
  "message": "missing plate"
}
```

### 참고(Notes)

- **`CC`** 는 콜롬비아 시민 신분증, **`NIT`** 은 납세자(사업자) 식별번호입니다.
- **`obligationStatus`** 가 `Moroso` 이면 미납 세금이 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/tax
```

- Query params: `plate`, `documentNumber`, `documentType`
