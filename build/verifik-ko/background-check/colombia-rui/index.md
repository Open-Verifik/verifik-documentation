# 콜롬비아 — RUI 분류

> GET /v2/co/rui로 DNP Ventanilla Social의 Registro Universal de Ingresos(RUI) 분류를 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

이 엔드포인트는 GET(쿼리 매개변수)을 사용합니다. 동일한 필드를 본문에 담은 POST도 허용됩니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, TI, PPT, PEP, RC 중 하나. |
| `documentNumber` | `string` | Yes | — | 공백이나 구두점을 제외한 문서 번호(5~15자). Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik은 **`documentType`** 과 **`documentNumber`** 를 사용하여 **DNP Ventanilla Social**을 통해 **Registro Universal de Ingresos(RUI)** 를 조회합니다.

> **INFO: SISBEN 대체**
이 제품은 종료된 SISBEN 조회(`GET /v2/co/sisben`)를 대체합니다. Ventanilla Social의 현재 소득 그룹 분류를 얻으려면 **`GET /v2/co/rui`** 를 사용하세요.

## 이 API가 반환하는 내용

- **`grupoIngresos`** — 출처에서 반환하는 경우의 소득 그룹 설명
- **`grupRui`** / **`nivelRui`** — RUI 그룹 문자와 분류 수준(예: `A` / `A01`)
- **위치** — `municipio`, `departamento`, `codMpio`
- **개인 정보 필드** — 존재하는 경우 `nombre`, `sexo`, `edad`
- 문서 식별자(`documentType`, `documentNumber`) 및 **서명된** Verifik 응답

## 참고

- **샌드박스**: 문서 번호 **`10000001`–`10000010`** (및 표준 샌드박스 오류 픽스처)를 사용하면 실제 출처를 호출하지 않고 분류 응답을 테스트할 수 있습니다.
- 응답을 **민감한 개인정보**로 취급하고 콜롬비아 개인정보 보호 규정을 준수하세요.
- 필드 존재 여부는 출처의 가용성에 따라 달라질 수 있습니다. 선택적인 개인/위치 필드는 항상 null 값을 처리하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/rui
```

- 쿼리 매개변수: `documentType`, `documentNumber`
