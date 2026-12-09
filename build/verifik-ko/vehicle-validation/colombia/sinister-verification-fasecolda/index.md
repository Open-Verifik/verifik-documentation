# 🇨🇴 Fasecolda — 보험 청구·사고 이력

> Fasecolda 공식 데이터로 콜롬비아 차량의 보험 사고·청구 이력을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/sinister-verification-fasecolda/

### Endpoint

**GET** `https://api.verifik.co/v2/co/fasecolda/sinister`

Fasecolda 기록에서 차량의 보험 사고·청구(sinister) 이력을 조회합니다. 콜롬비아 번호판 plate 를 쿼리(?plate=)로 보냅니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 조회할 번호판. 공백·마침표 없이 입력합니다. Example: `ABC123`. |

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
    "plate": "KDK605",
    "sinister": [
      {
        "id": "1",
        "accidentDate": "20/01/2015",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "2",
        "accidentDate": "17/08/2012",
        "protection": "Pérdida Menor Cuantía"
      },
      {
        "id": "3",
        "accidentDate": "16/01/2017",
        "protection": "Pérdida Menor Cuantía"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 9, 2024 7:43 PM"
  },
  "id": "PFDB2"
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

- **sinister** 는 콜롬비아 보험에서 사고·청구를 가리키는 용어로 쓰입니다.
- **Pérdida Menor Cuantía** 는 소액/경미한 손해 구분의 예입니다.
- 각 항목에는 청구 ID·사고일·보장 유형 등이 포함될 수 있습니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/fasecolda/sinister
```

- Query params: `plate`
