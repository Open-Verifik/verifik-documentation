# 파나마 — 보건 종사자 및 의료 전문가 확인(MINSA / Consejo Técnico de Salud)

> 파나마의 의사, 전문의, 치과의사, 간호사, 약사, 의료기사를 보건부(MINSA)의 공식 인력 및 보건 전문가 등록부에서 Cédula 또는 전체 이름으로 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/panama-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/health-worker`

파나마의 의사, 전문의, 치과의사, 간호사, 약사, 의료기사를 보건부(MINSA) 공식 등록부에서 Cédula 또는 전체 이름으로 확인합니다. 별칭 GET /v2/pa/medical-professional로도 사용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `cedula` | `string` | Conditional | — | 파나마 Cédula(예: 8-224-2444 또는 8-0224-02444). fullName을 생략하면 필수입니다. |
| `documentNumber` | `string` | Conditional | — | cedula의 별칭. 표준 문서 번호 매개변수입니다. Example: `8-224-2444`. |
| `documentType` | `string` | No | — | 문서 유형: CEDULA(기본값) 또는 CCPA. |
| `fullName` | `string` | Conditional | — | 보건 전문가의 전체 이름(최소 3자). 문서 번호를 생략하면 필수입니다. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "documentType": "CEDULA"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "cedula": "8-224-2444",
    "cedulaPadded": "8-0224-02444",
    "documentType": "CEDULA",
    "documentNumber": "8-224-2444",
    "fullName": "LOURDES N SUAREZ",
    "position": "MEDICO ESPECIALISTA I",
    "professionCategory": "MÉDICO ESPECIALISTA",
    "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
    "startDate": "14-01-1993",
    "contractStatus": "PERMANENTE",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "cedula": "8-224-2444",
        "cedulaPadded": "8-0224-02444",
        "fullName": "LOURDES N SUAREZ",
        "position": "MEDICO ESPECIALISTA I",
        "professionCategory": "MÉDICO ESPECIALISTA",
        "entity": "MINISTERIO DE SALUD DE PANAMÁ (MINSA)",
        "employeeNumber": "42080",
        "startDate": "14-01-1993",
        "contractStatus": "PERMANENTE",
        "status": "ACTIVO",
        "source": "Ministerio de Salud de Panamá (MINSA) - Registro Oficial de Personal de Salud"
      }
    ],
    "checkedSources": [
      "MINSA_PANAMA_REGISTRO_PERSONAL_SALUD",
      "CONSEJO_TECNICO_SALUD_PANAMA"
    ],
    "valid": true
  },
  "signature": {
    "dateTime": "November 4, 2026 8:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (Not Found)

```json
{
  "code": "NotFound",
  "message": "Health worker record not found for the provided identifier."
}
```

#### 409 (Missing Parameter)

```json
{
  "code": "MissingParameter",
  "message": "Either cedula (documentNumber) or fullName is required."
}
```

파나마의 의사, 전문의, 치과의사, 간호사, 약사, 의료기사의 등록 정보를 검증하고 조회합니다. **Cédula(`documentNumber` 또는 `cedula`)** 또는 **전체 이름(`fullName`)** 으로 조회할 수 있습니다.

이 확인은 보건부(*Ministerio de Salud — MINSA*)와 보건기술위원회(*Consejo Técnico de Salud*)가 관리하는 공식 등록부를 조회하여 전문가 자격 상태, 범주, 직위, 소속 기관, 시작일을 반환합니다.

- **전국 범위:** 파나마 공화국 전역의 공공 의료 기관, 의료 인력, 면허 보유 전문가를 포함합니다.
- **다양한 직종 식별:** 일반의, 전문의, 치과의사, 등록 간호사, 약국 인력을 식별합니다.
- **신원 일관성:** 공식 파나마 Cédula 형식(표준 `X-XXX-XXXX` 및 0을 채운 `X-XXXX-XXXXX`)을 검증합니다.

---

## API 참조

### 참고

- 조회마다 `cedula` / `documentNumber` 또는 `fullName` 중 하나를 사용하세요.
- 파나마 cédula 번호는 하이픈 포함(`8-224-2444`), 0 채움(`8-0224-02444`) 또는 숫자만 있는 형식을 모두 허용합니다.
- 샌드박스 모드(`isSandbox`)에서는 테스트 cédula `8-224-2444`(Médico Especialista) 또는 `8-222-1461`(Odontólogo)을 사용하세요.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/pa/health-worker
```

- 쿼리 매개변수: `cedula`, `documentNumber`, `documentType`, `fullName`
