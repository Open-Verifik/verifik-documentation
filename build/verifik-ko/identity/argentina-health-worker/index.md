# 아르헨티나 — 보건 종사자 및 의료 전문가 확인(SISA / REFEPS)

> 연방 보건 전문가 등록부(REFEPS / SISA / Ministerio de Salud)를 통해 국가 및 주 관할 전역의 아르헨티나 의사, 치과의사, 심리학자, 간호사, 보건 전문가를 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/argentina-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/health-worker`

연방 보건 전문가 등록부(REFEPS / SISA)를 통해 국가 및 주 관할 전역의 아르헨티나 의사, 치과의사, 심리학자, 간호사, 보건 전문가를 검증합니다. 별칭 GET /v2/ar/cedula/medico-profesional로도 사용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 아르헨티나 DNI(예: 20123456 또는 28456789). fullName을 생략하면 필수입니다. |
| `documentType` | `string` | No | — | 문서 유형: DNI(기본값). |
| `fullName` | `string` | Conditional | — | 의료 전문가의 전체 이름. DNI를 생략하면 필수입니다. |
| `matricula` | `string` | No | — | 주 또는 국가 전문 면허 번호(선택 필터). |

### Example Query

```json
{
  "documentNumber": "20123456",
  "documentType": "DNI"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "documentType": "DNI",
    "documentNumber": "20123456",
    "fullName": "ANDREA GOMEZ",
    "profession": "MÉDICO",
    "specialty": "CARDIOLOGÍA",
    "jurisdiction": "BUENOS AIRES",
    "licenseNumber": "142857",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "documentNumber": "20123456",
        "fullName": "ANDREA GOMEZ",
        "profession": "MÉDICO",
        "specialty": "CARDIOLOGÍA",
        "licenseNumber": "142857",
        "licenseType": "PROVINCIAL",
        "jurisdiction": "BUENOS AIRES",
        "status": "HABILITADO",
        "source": "SISA - Registro Federal de Profesionales de la Salud (REFEPS)"
      }
    ],
    "checkedSources": [
      "SISA_REFEPS_ARGENTINA",
      "MINISTERIO_SALUD_ARGENTINA"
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
  "message": "Either documentNumber (DNI) or fullName is required."
}
```

아르헨티나 공화국 전역의 의료 전문가와 보건 종사자를 **DNI(`documentNumber`)** 또는 **전체 이름(`fullName`)** 으로 검증하고 확인하며, 전문 면허 번호(**`matricula`**)를 선택적으로 사용할 수 있습니다.

이 서비스는 **Ministerio de Salud de la Nación (MSAL)** 의 **Sistema de Información Sanitaria Argentino (SISA)** 에 통합된 공식 **Registro Federal de Profesionales de la Salud (REFEPS)** 를 조회하여 전문 면허 번호, 학위, 전문 분야, 주 보건 당국, 허가 상태를 확인합니다.

- **국가 및 주 범위:** 23개 주와 부에노스아이레스 자치시(CABA)의 기록을 통합합니다.
- **폭넓은 보건 분야:** 의사(*médicos*), 치과의사(*odontólogos*), 심리학자, 간호사, 약사, 생화학자를 검증합니다.
- **공인 전문 분야:** 주 전문가 협회와 국가 보건부에 등록된 의학 및 임상 전문 분야를 확인합니다.

---

## API 참조

### 참고

- `documentNumber`(DNI) 또는 `fullName` 중 하나를 사용하세요.
- `matricula`를 `documentNumber` 또는 `fullName`과 함께 전달하면 주별 등록 정보를 좁힐 수 있습니다.
- 샌드박스 모드의 테스트 DNI에는 `20123456`(Médico - Cardiología)과 `28456789`(Médico - Pediatría)가 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/ar/health-worker
```

- 쿼리 매개변수: `documentNumber`, `documentType`, `fullName`, `matricula`
