# 🇨🇴 RUNT — 운전면허

> 콜롬비아 RUNT에서 운전면허 상태·카테고리·유효기간 등을 문서번호로 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/vehicle-validation/colombia/runt-drivers-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/conductor`

RUNT 에 등록된 운전면허 정보를 명의자 documentType·documentNumber 로 조회합니다. 면허 상태, 카테고리, 적성·의무 교육 관련 데이터, 제재·과태료 요약 등이 응답에 포함될 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, TI, CE, PA, PPT 중 하나. 아래 표 참고 — PA는 여권, PPT는 여권이 아닙니다. |
| `documentNumber` | `string` | Yes | — | 운전자 문서 번호(공백·마침표 없음). Example: `123456789`. |
| `primerApellido` | `string` | Conditional | — | 첫 번째 성(최소 2자). PA는 필수. CC, TI, CE, PPT는 선택. 생략하면 Verifik가 성을 찾습니다(Premium). 보내면 v3과 같은 Basic. PA는 항상 primerApellido를 보내세요. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "63535709",
    "fullName": "ARLETH PATRICIA RUEDA CORREA",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "B1",
        "status": "ACTIVA",
        "dueDate": "19/09/2034",
        "expeditionDate": "19/09/2024"
      }
    ],
    "infractions": {
      "tieneMultas": "NO"
    }
  },
  "signature": {
    "dateTime": "October 10, 2025 7:29 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "3R2V0"
}
```

#### 200 (TI, 가짜)

아래 값은 모두 가짜입니다. 실제 응답은 같은 필드를 사용합니다.

```json
{
  "data": {
    "documentType": "TI",
    "documentNumber": "1002003001",
    "fullName": "ANA MARIA EJEMPLO FICTICIO",
    "driverStatus": "ACTIVO",
    "citizenStatus": "ACTIVA",
    "licenses": [
      {
        "category": "A2",
        "status": "ACTIVA",
        "dueDate": "01/06/2034",
        "expeditionDate": "01/06/2024"
      }
    ]
  },
  "signature": {
    "dateTime": "January 15, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "EXAMP"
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
  "message": "missing documentType. missing documentNumber"
}
```

### 문서 유형

RUNT에 **`P.`** 가 보이면 `PPT`를 보내지 마세요. 그것은 **여권(`PA`)** 입니다. `PPT`는 이민 허가입니다.

| 코드 | 정식 명칭 | 대상 | RUNT 표시 | `primerApellido` |
| --- | --- | --- | --- | --- |
| **`CC`** | *Cédula de Ciudadanía* | 콜롬비아 국민(주민등록증) | `C.` | 선택 |
| **`TI`** | *Tarjeta de Identidad* | 콜롬비아 tarjeta de identidad | — | 선택. 성이 없으면 `GET /v2/co/rui`와 같은 데이터로 성을 찾은 뒤 운전자를 조회합니다. 운전자 정가 + RUI 정가. |
| **`CE`** | *Cédula de Extranjería* | 콜롬비아 거주 외국인 | `E.` | 선택 |
| **`PA`** | *Pasaporte* (여권) | 여권 소지자 | `P.` | **필수** |
| **`PPT`** | *Permiso por Protección Temporal* | 베네수엘라 임시보호 허가 — **여권이 아님** | `Y.` | 선택 |

### 참고(Notes)

- 응답 필드는 **RUNT** 원천 데이터에 따라 달라질 수 있습니다.
- 이 경로에서 허용하는 문서 유형은 **`CC`**, **`TI`**, **`CE`**, **`PA`**(여권), **`PPT`** 입니다.
- `primerApellido`는 **`PA`에서 필수**이며 **`CC`**, **`TI`**, **`CE`**, **`PPT`** 에서는 선택입니다.
- `TI`이고 `primerApellido`가 없으면 운전자 정가와 RUI 정가를 합산합니다. 성 조회가 실패하면 409이며 RUI 요금은 없습니다.
- v2에서 `primerApellido`를 보내면 v3과 같은 Basic 요금입니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/conductor
```

- Query params: `documentType`, `documentNumber`, `primerApellido`
