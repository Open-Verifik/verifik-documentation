# 콜롬비아 — Juzgados de Ejecución de Penas y Medidas de Seguridad(JEPMS)

> 콜롬비아 25개 JEPMS 사법 관할구의 형 집행 사건 기록, 형 이행 여부, 수감 상태(PPL), 가석방 명령을 조회합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/colombia-rama-jepms/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rama/jepms`

*별칭 경로:* GET https://api.verifik.co/v2/co/rama/juzgado/expedientes

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | 콜롬비아 국민 신분증 또는 외국인 신분증 번호. lastName을 지정하지 않으면 필수입니다. Example: `75086330`. |
| `documentType` | `string` | No | — | 문서 유형: CC(기본값), CE, PAS, TI. |
| `lastName` | `string` | Conditional | — | 피고인의 성. documentNumber를 제공하지 않으면 필수입니다. |
| `city` | `string` | No | `s` | 사법 관할 도시 슬러그(예: bogota, medellin, cali). 기본값은 bogota입니다. all로 설정하면 모든 주요 사법 관할구를 동시에 검색합니다. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "75086330",
  "city": "bogota"
}
```

### Sample Responses

#### 200 (Sentence Docket Found)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "75086330",
    "city": "BOGOTA",
    "hasRecords": true,
    "totalRecords": 1,
    "records": [
      {
        "radicado": "11001600000020180123400",
        "juzgado": "JUZGADO 15 DE EJECUCION DE PENAS Y MEDIDAS DE SEGURIDAD DE BOGOTA",
        "delito": "HOMICIDIO CULPOSO / HURTO CALIFICADO",
        "condena": "48 MESES",
        "estado": "ACTIVO",
        "pplStatus": "EN_LIBERTAD_CONDICIONAL",
        "fechaReparto": "2018-05-14",
        "ultimaActuacion": "AUTO - LIQUIDACION DEFINITIVA DE PENA",
        "fechaActuacion": "2024-02-10"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean Record / No Dockets)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "12345678",
    "city": "BOGOTA",
    "hasRecords": false,
    "totalRecords": 0,
    "records": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:25:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or lastName must be provided"
}
```

**Juzgados de Ejecución de Penas y Medidas de Seguridad(JEPMS)** 는 콜롬비아 사법부(**Rama Judicial**) 소속 전문 법원으로, 콜롬비아 형법(*Ley 599 de 2000*)과 형사소송법(*Ley 906 de 2004*)에 따른 형사 판결 및 보안 처분의 집행, 시행, 준수를 감독합니다.

일반 재판 법원의 사건 기록과 달리 JEPMS 기록은 공식적인 형사 유죄 판결을 받은 개인만을 추적합니다. 이 시스템은 수감 집행 상태(*PPL - Persona Privada de la Libertad*), 가택 구금(*prisión domiciliaria*), 가석방(*libertad condicional*), 외부 통근 혜택, 형 종료 명령을 실시간으로 보여줍니다.

---

## 지원되는 사법 관할구

API는 **25개 사법 관할구**의 공식 사법 정보 시스템에 직접 연결합니다:

| 지역 | 지원되는 도시 슬러그 |
| :--- | :--- |
| **수도 및 중부** | `bogota`, `tunja`, `ibague`, `neiva`, `villavicencio`, `acacias` |
| **안티오키아 및 커피 지대** | `medellin`, `pereira`, `manizales`, `armenia` |
| **남서부** | `cali`, `palmira`, `buga`, `popayan`, `pasto`, `florencia` |
| **카리브 및 북부** | `barranquilla`, `cartagena`, `santamarta`, `valledupar`, `monteria`, `bucaramanga` |
| **국경 및 아마존** | `arauca`, `quibdo`, `leticia` |

---

## API 참조

### 사용 사례

- **강화된 범죄 경력 확인:** 진행 중인 형 집행 절차, 보호관찰 조건, 미집행 체포영장을 식별하여 경찰 범죄경력증명서보다 더 깊이 확인합니다.
- **높은 신뢰가 필요한 채용 및 보안 인가:** 경비원, 귀금속 운송, 장갑 물류, 교육 인력, 경영진 직책에 필수적입니다.
- **법규 준수:** 집행 중인 형사 판결로 인해 시민권 자격 제한(*inhabilidad para el ejercicio de funciones públicas*)을 받는지 확인하세요.

---

## 샌드박스 테스트

샌드박스 환경에서 결정론적 형 집행 시나리오를 테스트하세요:

| 식별자 | 유형 | 도시 | 예상 동작 |
| :--- | :--- | :--- | :--- |
| `75086330` | `CC` | `bogota` | 진행 중인 형 집행 사건(`hasRecords: true`, `pplStatus: "EN_LIBERTAD_CONDICIONAL"`). |
| `10254228` | `CC` | `medellin` | 형이 완료/소멸된 과거 사건 기록(`pplStatus: "EXTINGUIDA"`). |
| `12345678` | `CC` | `bogota` | 해당 기록 없음(`hasRecords: false`, `totalRecords: 0`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/rama/jepms
```

- 쿼리 매개변수: `documentNumber`, `documentType`, `lastName`, `city`
