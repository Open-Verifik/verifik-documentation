# 🇨🇴 콜롬비아 — 선거청 신분증 유효성 증명서(CC)

> CC 번호·발급일로 Registraduría 공식 유효성 증명서(PDF)를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/colombia-registraduria-certificate/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/certificado`

CC(시민권 신분증) 전용입니다. 프로덕션은 documentType=CC, documentNumber, 발급일 date(DD/MM/YYYY)를 요구합니다. 동일 필드로 POST JSON 도 지원합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC 여야 합니다. |
| `documentNumber` | `string` | Yes | — | 공백·구두점 없는 CC 번호. Example: `123456789`. |
| `date` | `string` | Yes | — | 문서 발급일 DD/MM/YYYY. Example: `10/10/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "10/10/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codigoVerificacion": "ABC123XYZ",
    "novedad": "VIGENTE",
    "pdfBase64": "JVBERi0xLjQK...",
    "documento": {
      "cedula": "123456789",
      "fechaExpedicion": "10/10/2020",
      "lugarExpedicion": "BOGOTA D.C.",
      "nombre": "JUAN PEREZ"
    }
  },
  "signature": {
    "dateTime": "August 23, 2022 11:42 AM",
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
  "message": "date format required: DD/MM/YYYY\n"
}
```

### 참고(Notes)

- **`date`** 는 **발급일**입니다 (생년월일 아님).
- **`GET`** / **`POST`** 동일 처리.
- **pdfBase64** 등은 민감정보입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/certificado
```

- Query params: `documentType`, `documentNumber`, `date`
