# 콜롬비아 — 건강 및 사회보장 가입 정보

> GET /v2/co/afiliaciones로 콜롬비아의 EPS, ARL, 연금(AP), 가족수당기금, 퇴직금(cesantías)을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/verify-colombian-affiliations/

### Endpoint

**GET** `https://api.verifik.co/v2/co/afiliaciones`

쿼리 전용 GET입니다. documentType, documentNumber, date(DD/MM/YYYY)를 전달하세요.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PA, PE 중 하나. |
| `documentNumber` | `string` | Yes | — | 공백이나 구두점 없는 문서 번호(최소 길이는 API에서 적용). Example: `123456789`. |
| `date` | `string` | Yes | — | DD/MM/YYYY 형식의 문서 발급일. Example: `05/05/2020`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789",
  "date": "05/05/2020"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "informaciónPersonal": {
      "fechaCorte": "2022-08-19",
      "documentoIdentidad": "CC 123456789",
      "primerNombre": "MATEO",
      "segundoNombre": "",
      "primerApellido": "VERIFIK",
      "segundoApellido": "",
      "sexo": "M"
    },
    "eps": {
      "fechaCorte": "2022-08-19",
      "eps": "FAMISANAR E.P.S. LTDA - CAFAM - COLSUBSIDIO -CM",
      "regimen": "Subsidiado",
      "fechaAfiliacion": "01/09/2020",
      "estadoAfiliacion": "Activo",
      "tipoAfiliado": "CABEZA DE FAMILIA",
      "departamentoMunicipio": "BOGOTA D.C."
    },
    "ap": {
      "fechaCorte": "2022-08-19",
      "pensiones": [
        {
          "regimenPensional": "PENSIONES: AHORRO INDIVIDUAL",
          "administradoraPensional": "SOCIEDAD ADMINISTRADORA DE FONDOS DE PENSIONES Y CESANTIAS PORVENIR SA",
          "fechaAfiliacionPensional": "1996-03-01",
          "estadoPensional": "Inactivo"
        }
      ]
    },
    "arl": {
      "fechaCorte": "2022-08-19",
      "riesgos": [
        {
          "administradora": "POSITIVA COMPAÑIA DE SEGUROS",
          "fecha": "2016-09-01",
          "estado": "Activa",
          "actividad": "…",
          "municipioLaboral": "Bogotá, D.C.- BOGOTÁ"
        }
      ]
    },
    "cajaCompensacion": {
      "fechaCorte": "2022-08-19",
      "cajas": []
    },
    "cesantias": {
      "fechaCorte": "2022-08-19",
      "cesantias": []
    }
  },
  "signature": {
    "dateTime": "August 30, 2022 2:49 PM",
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

#### 404 - Incorrect date

```json
{
  "code": "NotFound",
  "message": "The expedition date is incorrect."
}
```

#### 409 - Missing Parameters

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, PA, PE]"
}
```

#### 409 - Connection

```json
{
  "code": "Conflict",
  "message": "Unable to connect to the source. Please try again later."
}
```

Verifik은 **문서 유형**, **문서 번호**, **문서 발급일**을 사용하여 공식 **건강 및 사회보장** 출처(**RUAF / SISPRO** 플로우 포함)에서 콜롬비아 개인의 **가입 및 개인 데이터**를 반환합니다. 일반적인 블록에는 **EPS**(건강), **ARL**(산업재해), **연금(AP)**, **caja de compensación**, **cesantías**가 있으며, 출처에서 반환하는 경우 **개인** 필드도 포함됩니다.

이 엔드포인트는 **GET 전용**입니다(쿼리 매개변수). 이 데이터의 사용이 허용되는 **고용**, **복리후생**, **규정 준수** 점검에 사용하세요.

## 이 API가 반환하는 내용

- 제공되는 경우 **개인** 요약(이름, 신분증 정보, 성별, 기준일)
- **EPS**: 제도 유형, 가입일, 상태, 지자체 등
- **ARL**: 관리 기관, 활동, 지자체가 포함된 위험 항목
- **연금(AP)**: 연금 제도 및 관리 기관
- **caja de compensación** 및 **cesantías** 블록(빈 배열일 수 있음)
- **서명된** Verifik 응답

## 기능

- 검증 시 **지원되는 문서 유형**: **CC**, **CE**, **PA**, **PE**
- **발급일**은 **`DD/MM/YYYY`** 형식이어야 합니다

## 사용 사례

- **직원** 및 **계약자** 온보딩
- **복리후생** 및 **급여** 자격 점검

### 참고

- **`date`** 는 생년월일이 아니라 **문서 발급일**입니다.
- 이 경로는 **쿼리 매개변수**만 사용하는 **GET**으로 제공됩니다(현재 백엔드에는 **POST** 없음).
- **`PE`** 는 (연동에서 사용되는 의미로) **permiso especial de permanencia**이며, 정치적 주요 인물을 뜻하는 ‘PEP’가 아닙니다.
- **404**(기록 없음 또는 잘못된 발급일)는 과금됩니다. 연결 실패(캡차, 시간 초과, 출처 장애)는 `Unable to connect to the source. Please try again later.` 메시지와 함께 **409**를 반환하며 과금되지 않습니다.
- 응답 필드에는 **특수 범주의 개인 데이터**가 포함될 수 있습니다. 법률과 정책이 허용하는 경우에만 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/afiliaciones
```

- 쿼리 매개변수: `documentType`, `documentNumber`, `date`
