# 콜롬비아 — RETHUS(의료 전문인 등록부)

> GET /v2/co/cedula/rethus로 콜롬비아 RETHUS 등록부에서 보건 부문 인력 데이터를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

동일한 필드를 POST JSON 본문으로도 보낼 수 있습니다. GET은 아래의 쿼리 매개변수를 사용합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PPT 중 하나. |
| `documentNumber` | `string` | Yes | — | 공백이나 구두점 없는 문서 번호(길이 5~15). Example: `123456789`. |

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
    "documentNumber": "123456789",
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": [
        {
          "typeBenefit": "…",
          "typePlaceBenefit": "…",
          "placeBenefit": "…",
          "startDate": "…",
          "endDate": "…",
          "modalityBenefit": "…",
          "programBenefit": "…",
          "entity": "…"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

Verifik은 **`documentType`** 과 **`documentNumber`** 로 **RETHUS**(*Registro Único Nacional de Talento Humano en Salud*)에서 신원을 확인합니다. 먼저 콜롬비아 국민 조회로 개인을 확인한 다음, RETHUS에서 **등록 상태**, **학력** 자격, **사회보장/급여(SSO)** 행을 출처가 반환하는 범위에서 조회합니다.

RETHUS 데이터 사용이 허용되는 **자격 확인**, **규정 준수**, **인력** 점검에 이 엔드포인트를 사용하세요.

## 이 API가 반환하는 내용

- 기본 국민 조회 결과의 **신원** 필드(이름 구성 요소, 문서 유형/번호)
- **`rethus.status`** — RETHUS 결과 표의 등록 상태 텍스트
- **`rethus.academic`** — 제공되는 경우 학력/직업 행 배열(유형, 학위 출처, 직업, 날짜, 기관 등)
- **`rethus.dataSSO`** — 제공되는 경우 급여 / 방식 / 기관 행
- **서명된** Verifik 응답

## 기능

- 검증에서 허용하는 **문서 유형**: **CC**, **CE**, **PPT**
- 다른 일부 콜롬비아 엔드포인트와 달리 **발급일이 필요 없습니다**
- **GET**과 **POST**는 같은 핸들러를 사용합니다

## 사용 사례

- **병원** 및 **의원**의 자격 확인
- 보건 전문가에 대한 **규제** 및 **보험** 점검

### 참고

- RETHUS는 국민 조회가 성공한 **후에** 조회됩니다. 앞 단계에서 개인을 확인할 수 없으면 **404** 또는 다른 오류가 발생할 수 있습니다.
- 포털이 행을 반환하지 않으면 **`rethus.academic`** 과 **`rethus.dataSSO`** 가 **빈 배열**일 수 있습니다.
- 캡차나 출처 장애는 처리 방식에 따라 **5xx** 또는 **`Endpoint_out_of_service`** 유형의 오류로 나타날 수 있습니다.
- 응답을 **민감한 개인 데이터**로 취급하고 콜롬비아 건강 정보 보호 규정을 준수하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- 쿼리 매개변수: `documentType`, `documentNumber`
