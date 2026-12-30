# 부정적 보도 및 뉴스 심사

> AML/CFT 규정 준수를 위한 실시간 부정적 언론 보도 스크리닝으로, 대상을 금융 범죄 및 부패 관련 뉴스 피드와 대조합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/adverse-media-google-rss/

### Endpoint

**GET** `https://api.verifik.co/v2/co/media/adverse`

*글로벌 다중 지역 뉴스 검색 경로:* GET https://api.verifik.co/v2/media/google-rss

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 개인의 전체 이름 또는 등록된 상호. documentNumber를 생략하면 필수입니다. Example: `PEDRO PABLO RAMIREZ GOMEZ`. |
| `documentNumber` | `string` | Conditional | — | 국가 신분 번호(CC, NIT, CE). 제공하면 API가 조회 전에 국가 등록부에서 공식 이름을 자동으로 확인합니다. |
| `documentType` | `string` | No | — | 문서 유형: CC(기본값), NIT, CE, PAS. |
| `country` | `string` | No | — | 지역 관할 필터: co(콜롬비아, 기본값), mx(멕시코), us(미국) 또는 global. |
| `lang` | `string` | No | — | 언론 검색 언어: es(스페인어, 기본값) 또는 en(영어). |
| `limit` | `number` | No | `20` | 반환되는 최대 기사 수(기본값: 20, 최대: 50). |

### Example Query

```json
{
  "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
  "country": "co",
  "lang": "es"
}
```

### Sample Responses

#### 200 (Adverse Media Detected - High Risk)

```json
{
  "data": {
    "fullName": "PEDRO PABLO RAMIREZ GOMEZ",
    "hasAdverseMedia": true,
    "riskScore": 85,
    "riskLevel": "HIGH",
    "totalArticles": 2,
    "matchedKeywords": [
      "captura",
      "fiscalia",
      "lavado de activos",
      "extincion de dominio"
    ],
    "articles": [
      {
        "title": "Fiscalía ocupó bienes por presunto lavado de activos en Bogotá",
        "url": "https://www.eltiempo.com/justicia/investigacion-lavado-activos-bogota-2025",
        "sourceName": "El Tiempo",
        "publishedAt": "2025-08-14T14:32:00.000Z",
        "snippet": "En operativo conjunto con la Policía Judicial, fue ordenada la captura de presuntos implicados vinculados a operaciones comerciales irregulares...",
        "matchedKeywords": [
          "fiscalia",
          "captura",
          "lavado de activos"
        ],
        "severity": "HIGH"
      },
      {
        "title": "Medida cautelar sobre activos societarios en investigación financiera",
        "url": "https://www.elespectador.com/judicial/medida-cautelar-sociedades-2025",
        "sourceName": "El Espectador",
        "publishedAt": "2025-06-20T09:15:00.000Z",
        "snippet": "Sociedades vinculadas entraron a proceso de extinción de dominio por solicitud de autoridades judiciales...",
        "matchedKeywords": [
          "extincion de dominio"
        ],
        "severity": "MEDIUM"
      }
    ]
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Clean / No Adverse Media)

```json
{
  "data": {
    "fullName": "MARIA FERNANDA ROJAS",
    "hasAdverseMedia": false,
    "riskScore": 0,
    "riskLevel": "LOW",
    "totalArticles": 0,
    "matchedKeywords": [],
    "articles": []
  },
  "signature": {
    "dateTime": "2026-10-30 20:30:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (Missing Query Parameters)

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

**국제자금세탁방지기구(FATF / GAFI)** 권고와 자금세탁방지 및 테러자금조달방지(AML/CFT) 법규에 따라, 공식 유죄 판결이나 기소가 공공 기록에 나타나기 전에 불법 활동을 탐지하려면 부정적 언론 보도 스크리닝이 필수적입니다.

Verifik의 부정적 언론 보도 API는 Google News RSS 피드를 통해 색인된 뉴스 기사, 규제 기관 보도자료, 탐사 보도를 실시간으로 검색하며, 대상자 이름을 특정 법률 및 범죄 유형과 조합합니다. API는 감성을 추출하고, 오탐을 걸러내고, 중복 헤드라인을 제거하고, 표준화된 **AML 위험 점수(0–100)** 를 계산합니다.

---

## 대상 범죄 유형

엔진은 현지화된 다국어 범죄 분류 키워드로 검색어를 자동 확장합니다:

- **금융 및 기업 범죄:** 사기(*estafa*), 횡령(*peculado*), 뇌물(*soborno*), 탈세(*evasión fiscal*), 폰지 사기(*captación ilegal*).
- **AML / CFT:** 자금세탁(*lavado de activos*), 테러 자금 조달(*financiación del terrorismo*), 유령회사(*empresas de fachada*).
- **공공 부패:** 입찰 담합(*cartelización*), 영향력 행사(*tráfico de influencias*), 부정 축재(*enriquecimiento ilícito*).
- **조직범죄 및 형사:** 마약 밀매(*narcotráfico*), 갈취(*extorsión*), 재산 몰수(*extinción de dominio*), 체포영장(*orden de captura*).

---

## API 참조

### 사용 사례

- **강화된 실사(EDD):** 고위험 고객, PEP, 기업 거래 상대방에 대한 표준 감시 목록 확인을 보완하세요.
- **가맹점 및 임원 온보딩:** 공식 제휴나 채용 전에 논란을 파악하여 브랜드 평판을 보호하세요.
- **지속적인 AML 모니터링:** 규제 조사나 범죄 수사의 조기 경고 신호를 찾기 위해 공급업체를 주기적으로 검사하세요.

---

## 샌드박스 테스트

샌드박스 모드에서 결정론적 위험 프로필을 테스트하세요:

| 입력 쿼리 | 국가 | 예상 결과 |
| :--- | :--- | :--- |
| `PEDRO PABLO RAMIREZ GOMEZ` / `75086330` | `co` | AML 고위험 프로필(`hasAdverseMedia: true`, `riskScore: 85`, `riskLevel: "HIGH"`). |
| `MARIA FERNANDA ROJAS` / `12345678` | `co` | 문제 없는 기록(`hasAdverseMedia: false`, `riskScore: 0`, `riskLevel: "LOW"`). |

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/co/media/adverse
```

- 쿼리 매개변수: `fullName`, `documentNumber`, `documentType`, `country`, `lang`, `limit`
