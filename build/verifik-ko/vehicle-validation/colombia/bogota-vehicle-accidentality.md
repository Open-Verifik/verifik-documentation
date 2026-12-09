# 🇨🇴 보고타 — 사고 이력

> 보고타 등록 차량의 사고 이력(일자·양식·심각도)을 번호판으로 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/bogota-vehicle-accidentality/

### Endpoint

**GET** `https://api.verifik.co/v2/co/bogota/vehicle/accidentality`

보고타에 등록된 차량의 사고 이력을 조회합니다. 쿼리 plate 에 번호판을 넣습니다. 응답의 accident 배열에 일자, 서식 번호(form), 심각도(seriousness)가 포함됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판. 5–6자. 공백·마침표 없음. Example: `ABC123`. |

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
    "accident": [
      {
        "date": "VIERNES, 20 FEBRERO 2015 00:00",
        "form": "A1689",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "LUNES, 10 FEBRERO 2014 00:00",
        "form": "A1428611",
        "seriousness": "SOLO DAÑOS"
      },
      {
        "date": "SÁBADO, 9 MARZO 2013 00:00",
        "form": "A1247163",
        "seriousness": "SOLO DAÑOS"
      }
    ],
    "plate": "TSP331"
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "July 3, 2024 3:58 PM"
  },
  "id": "3C9YY"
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
  "message": "missing plate"
}
```

### 참고(Notes)

- **SOLO DAÑOS** 는 재산 피해만 있음(부상 없음)을 뜻합니다.
- **`form`** 은 공식 사고 보고서 참조 번호입니다.
- **`date`** 는 스페인어 형식(요일 포함)일 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/bogota/vehicle/accidentality
```

- Query params: `plate`
