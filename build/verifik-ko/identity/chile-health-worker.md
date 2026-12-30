# 칠레 — 보건 종사자 및 의료 전문가 확인(SIS / RNPI)

> 칠레의 의사, 외과의사, 치과의사, 간호사, 조산사, 의료기사, 전문의를 공식 국가 개인 의료 제공자 등록부(RNPI / Superintendencia de Salud)에서 RUT 또는 전체 이름으로 확인합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/chile-health-worker/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/health-worker`

칠레의 의사, 외과의사, 치과의사, 간호사, 조산사, 의료기사, 전문의를 공식 국가 개인 의료 제공자 등록부(RNPI)에서 RUT 또는 전체 이름으로 확인합니다. 별칭 GET /v2/cl/medical-professional로도 사용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `rut` | `string` | Conditional | — | 칠레 RUT 번호(예: 4738039-1 또는 12443604-4). fullName을 생략하면 필수입니다. |
| `documentNumber` | `string` | Conditional | — | rut의 별칭. Example: `4738039-1`. |
| `documentType` | `string` | No | — | 문서 유형: RUT(기본값). |
| `fullName` | `string` | Conditional | — | 의료 전문가의 전체 이름(최소 3자). RUT를 생략하면 필수입니다. |

### Example Query

```json
{
  "documentNumber": "4738039-1",
  "documentType": "RUT"
}
```

### Sample Responses

#### 200 (Success)

```json
{
  "data": {
    "rut": "4738039-1",
    "documentType": "RUT",
    "documentNumber": "4738039-1",
    "fullName": "HERNANDEZ PARRA HECTOR",
    "profession": "MÉDICO CIRUJANO",
    "specialty": "CIRUGÍA GENERAL",
    "region": "BIOBÍO",
    "city": "CHILLÁN",
    "isHealthWorker": true,
    "isActive": true,
    "totalRegistrations": 1,
    "registrations": [
      {
        "rut": "4738039-1",
        "fullName": "HERNANDEZ PARRA HECTOR",
        "profession": "MÉDICO CIRUJANO",
        "specialty": "CIRUGÍA GENERAL",
        "category": "CONVENIO MÉDICOS",
        "entity": "RED NACIONAL DE PRESTADORES DE SALUD",
        "region": "BIOBÍO",
        "city": "CHILLÁN",
        "address": "CONSTITUCIÓN 664 OF. 214",
        "phone": "42-221469",
        "status": "ACTIVO",
        "source": "Datos.gob.cl / Registro Nacional de Prestadores de Salud"
      }
    ],
    "checkedSources": [
      "DATOS_GOB_CL_PRESTADORES_SALUD",
      "SUPERSALUD_RNPI_CHILE",
      "SERVICIOS_DE_SALUD_CHILE"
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
  "message": "Either rut (documentNumber) or fullName is required."
}
```

칠레 공화국의 의료 전문가와 개인 의료 제공자를 **RUT(`documentNumber` 또는 `rut`)** 또는 **전체 이름(`fullName`)** 으로 검증하고 확인합니다.

이 서비스는 **Superintendencia de Salud (SIS)** 가 관리하는 공식 **Registro Nacional de Prestadores Individuales de Salud (RNPI)** 를 조회하여 의학 학위, 공인 전문 분야, 발급 기관, 전문가 등록 상태를 공인된 정보로 확인해 줍니다.

- **공인 보건 직종:** 의사, 외과의사(*médico cirujano*), 치과의사(*cirujano dentista*), 간호사, 조산사, 의료기사, 물리치료사를 검증합니다.
- **공인 의학 전문 분야:** CONACEM 또는 공인 대학이 인증한 의학 전문 분야와 세부 전문 분야를 확인합니다.
- **공식 규정 준수:** 병원, 원격 진료 플랫폼, 건강보험사(FONASA / ISAPRE), 약국이 의료 제공자의 자격을 확인하는 데 필수적입니다.

---

## API 참조

### 참고

- `rut` / `documentNumber` 또는 `fullName` 중 하나를 사용하세요.
- RUT 번호는 점과 하이픈을 포함하거나 생략하여 입력할 수 있습니다(예: `4.738.039-1` 또는 `4738039-1`).
- 샌드박스 모드의 테스트 RUT에는 `4738039-1`(Médico Cirujano - Cirugía General)과 `12443604-4`(Médico Cirujano - Traumatología)가 있습니다.

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/cl/health-worker
```

- 쿼리 매개변수: `rut`, `documentNumber`, `documentType`, `fullName`
