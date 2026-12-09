# 경찰 시정 조치 이행 확인

> 콜롬비아 RNMC에서 시정 조치 준수 여부를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia/verify-police-compliance-with-corrective-measures/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/rnmc`

경찰 RNMC 서비스는 개인이 미이행 상태의 시정 조치를 보유하고 있는지 검증합니다. 대상자의 이름, 문서 종류, 문서 번호, 검증 기준일을 입력하면 미이행 상태인 시정 조치의 상세 정보를 조회할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 문서 종류. 허용 값: CC, CE. |
| `documentNumber` | `string` | Yes | — | 조회 대상자의 문서 번호. 공백이나 점 없이 입력합니다. Example: `123456789`. |
| `date` | `string` | Yes | — | 문서 발급일. 형식: DD/MM/YYYY. Example: `10/10/2020`. |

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
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "correctiveMeasures": [
      {
        "attribution": "INSPECTOR DE POLICÍA",
        "address": "KR 12 26 25",
        "status": "IMPONER O RATIFICAR MEDIDA",
        "measure": "Multa General Tipo 2",
        "referredTo": "INSPECCION PERMANENTE TURNO 3"
      }
    ],
    "date": "22/07/2005",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "lastName": "VERIFIK",
    "records": [
      {
        "date": "16/12/2023 01:46:37 p. m.",
        "department": "CALDAS",
        "file": "17-001-6-2023-20697",
        "format": "002",
        "identification": "123456789",
        "municipality": "MANIZALES",
        "offender": "MATEO VERIFIK"
      }
    ]
  },
  "signature": {
    "dateTime": "April 18, 2024 6:33 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "12NC7"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (매개변수 누락)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (잘못된 문서 종류)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE]"
}
```

> **INFO**
지원되는 **문서 종류**의 전체 목록과 각 종류별 필수 매개변수는 [Document Types](/background-check/document-types) 가이드를 참고해 주세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/rnmc
```

- Query params: `documentType`, `documentNumber`, `date`
