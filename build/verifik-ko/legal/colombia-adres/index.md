# 콜롬비아 — ADRES(BDUA 가입 정보)

> GET /v2/co/adres로 콜롬비아 ADRES / BDUA 건강보험 가입 상태를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-adres/

### Endpoint

**GET** `https://api.verifik.co/v2/co/adres`

이 엔드포인트는 GET 전용입니다(쿼리 매개변수).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PA, PE, PEP, PPT 중 하나. |
| `documentNumber` | `string` | Yes | — | 공백과 구두점이 없는 문서 번호. Example: `123456789`. |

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
    "affiliations": [
      {
        "affiliationType": "COTIZANTE",
        "effectiveDate": "01/02/2025",
        "endDate": "31/12/2999",
        "entity": "EPS EJEMPLO S.A.",
        "regime": "CONTRIBUTIVO",
        "status": "ACTIVO"
      }
    ],
    "arrayName": [
      "NOMBRE",
      "EJEMPLO"
    ],
    "department": "CUNDINAMARCA",
    "documentNumber": "123456789",
    "documentType": "CC",
    "firstName": "NOMBRE",
    "fullName": "NOMBRE EJEMPLO",
    "lastName": "EJEMPLO",
    "municipality": "BOGOTA D.C."
  },
  "signature": {
    "dateTime": "August 10, 2026 3:00 PM",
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
  "message": "documentType must be one of [CC, CE, PA, PE, PEP, PPT]"
}
```

Verifik은 **`documentType`** 과 **`documentNumber`** 로 **ADRES**(*Administradora de los Recursos del Sistema General de Seguridad Social en Salud*) / **BDUA** 가입 상태를 조회합니다.

ADRES/BDUA의 **EPS 가입**, **제도 유형**, **상태**가 필요할 때 이 엔드포인트를 사용하세요. 더 넓은 RUAF/SISPRO 사회보장 데이터(EPS, ARL, 연금, cajas, cesantías)를 반환하고 문서 발급일 **`date`** 가 필요한 [`GET /v2/co/afiliaciones`](/verifik-ko/legal/verify-colombian-affiliations)와는 **다릅니다**.

## 이 API가 반환하는 내용

- 제공되는 경우 **신원** 필드(`firstName`, `lastName`, `fullName`, `arrayName`, 문서 유형/번호)
- 출처에서 반환하는 경우 **위치**(`department`, `municipality`)
- **`affiliations`** — `status`, `entity`(EPS), `regime`, `effectiveDate`, `endDate`, `affiliationType`이 포함된 가입 행 배열
- **서명된** Verifik 응답

## 참고

- 출처에 따라 **`affiliations`** 가 비어 있거나 비활성 과거 행을 포함할 수 있습니다.
- 응답을 **민감한 개인/건강 데이터**로 취급하고 콜롬비아 개인정보 보호 규정을 준수하세요.
- 여러 블록으로 구성된 RUAF/SISPRO 제품(EPS + ARL + 연금 + …)이 필요하면 [`GET /v2/co/afiliaciones`](/verifik-ko/legal/verify-colombian-affiliations)를 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/adres
```

- 쿼리 매개변수: `documentType`, `documentNumber`
