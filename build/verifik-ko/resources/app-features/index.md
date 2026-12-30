# Smart-Agent App Features 카탈로그

> Verifik App Features 카탈로그, 엔드포인트 정의, 동적 매개변수 종속성, 요금, 실행 모드에 대한 종합 가이드.
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/app-features/

> **INFO: 카탈로그 엔진**
App Features는 Verifik 플랫폼의 기본 구성 단위입니다. 신원, 신원 조회, 차량 등록, 기업 확인, 생체 인식에 걸친 모든 확인 엔드포인트는 **App Feature**로 등록되며, [ai.verifik.co/postman](https://ai.verifik.co/postman)의 **Smart-Agent**에서 입력 검증, 요금, 동적 UI 렌더링을 제어합니다.

Verifik 생태계에서 **App Feature**는 특정 확인 서비스의 규격과 런타임 동작을 정의합니다. 검증 규칙, UI 양식, 매개변수 정의를 클라이언트 애플리케이션에 하드코딩하는 대신 Verifik이 프로그래밍 방식으로 카탈로그를 제공합니다.

클라이언트, 연동 시스템, Smart-Agent 웹 플랫폼은 App Features를 동적으로 가져와 양식 필드를 렌더링하고, 제출 전에 페이로드를 검증하고, 크레딧 비용을 계산하며, 요청을 올바른 서비스 엔드포인트로 라우팅합니다.

---

## AppFeature 스키마 구조

각 App Feature 레코드에는 수명 주기, 실행 파이프라인, 입력 스키마를 결정하는 풍부한 구조 메타데이터가 포함됩니다:

```json
{
  "_id": "64e3f190bc1e92001a123456",
  "code": "co_citizen",
  "name": "Colombia - Citizen Identity Validation",
  "nameES": "Colombia - Validación de Cédula de Ciudadanía",
  "description": "Validates official identification credentials against national civil registries.",
  "descriptionES": "Valida documentos de identidad oficiales contra registros civiles nacionales.",
  "country": "CO",
  "baseCategory": "identity",
  "group": "smartCheck",
  "url": "v2/colombia/citizen",
  "price": 0.15,
  "smartCheckPrice": 0.15,
  "feeType": "fixed",
  "dependencies": [
    {
      "name": "documentType",
      "label": "Document Type",
      "labelES": "Tipo de Documento",
      "type": "string",
      "required": true,
      "enum": ["CC", "TI", "CE"],
      "default": "CC"
    },
    {
      "name": "documentNumber",
      "label": "Document Number",
      "labelES": "Número de Documento",
      "type": "string",
      "required": true,
      "regex": "^[0-9]{6,12}$",
      "placeholder": "e.g. 1234567890"
    }
  ]
}
```

### 핵심 스키마 필드

| 필드 | 유형 | 설명 |
|---|---|---|
| `code` | `string` | 기능의 고유 영숫자 식별자(예: `co_citizen`, `world_api_dea`, `mx_curp`). |
| `name` / `nameES` | `string` | 카탈로그와 대시보드에 표시되는 영어 및 스페인어 제목. |
| `description` / `descriptionES` | `string` | 확인 범위와 예상 출력에 대한 자세한 설명. |
| `country` | `string` | ISO 3166-1 alpha-2 국가 코드(예: `CO`, `US`, `MX`, `BR`, `CL`) 또는 국제 감시 목록의 경우 `ALL`. |
| `baseCategory` | `string` | 도메인 분류: `identity`, `background-check`, `vehicle`, `business`, `financial`, `biometrics`. |
| `group` | `string` | 실행 모드: `apiRequest`(직접 REST 엔드포인트), `smartCheck`(대화형 UI 서비스), `biometrics`. |
| `url` | `string` | 해당 REST API 실행 엔드포인트의 상대 경로. |
| `price` / `smartCheckPrice` | `number` | 성공한 조회당 크레딧 소비량. |
| `feeType` | `string` | 과금 모델(`fixed`, `hybrid`, `tiered`). |
| `dependencies` | `Array` | 양식 생성과 입력 검증에 사용되는 구조화된 매개변수 정의. |

---

## 종속성 시스템

`dependencies` 배열을 사용하면 엔드포인트마다 별도 코드를 작성하지 않고도 스스로 검증하는 동적 인터페이스를 만들 수 있습니다.

### 종속성 객체 속성
- `name`: 요청 본문이나 쿼리 문자열로 전달되는 정확한 매개변수 키.
- `label` 및 `labelES`: 입력 필드 렌더링용 현지화 라벨.
- `type`: 데이터 유형(`string`, `number`, `boolean`, `date`, `file`, `select`).
- `required`: 필드의 필수 여부를 나타내는 불리언.
- `enum`: 드롭다운/선택 입력에 허용되는 스칼라 옵션 목록.
- `regex`: 클라이언트 및 서버 측 검증용 정규식 문자열.
- `requiredWhen`: 조건부 로직 규칙(예: 필드 $X$ 값이 `"CE"`일 때만 필드 $Y$ 필수).
- `placeholder`: 사용자에게 표시되는 예시 입력값.

---

## Smart-Agent의 동적 UI 생성

Smart-Agent([ai.verifik.co/chat](https://ai.verifik.co/chat))는 App Features 카탈로그를 사용하여 코드 없는 확인 워크플로를 제공합니다:

1. **카탈로그 탐색**: 사용자가 국가, 범주, 요금별로 서비스를 둘러봅니다.
2. **양식 구성**: 서비스를 선택하면 Smart-Agent UI가 `dependencies` 배열을 기반으로 입력 항목을 동적으로 구성하고 적절한 정규식 검증기와 드롭다운 선택기를 연결합니다.
3. **SmartBatch CSV 생성**: 대량 CSV 템플릿을 준비할 때 `dependencies` 스키마가 예상 헤더 열과 검증 제약 조건을 자동으로 정의합니다.

---

## API로 App Features 카탈로그 조회

공개 엔드포인트와 인증이 필요한 엔드포인트를 사용하여 이용 가능한 기능, 요금, 필수 매개변수를 프로그래밍 방식으로 탐색할 수 있습니다.

### 1. 모든 공개 기능 목록 조회
활성화된 확인 기능의 전체 카탈로그를 조회합니다:

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features?country=CO&category=identity" \
  -H "Accept: application/json"
```

#### Node.js

```javascript
const axios = require('axios');

async function fetchCatalog() {
  try {
    const response = await axios.get('https://api.verifik.co/v2/public/app-features', {
      params: { country: 'CO', category: 'identity' }
    });
    console.log(`Found ${response.data.data.length} services:`);
    response.data.data.forEach(feature => {
      console.log(`- [${feature.code}] ${feature.name} (${feature.url})`);
    });
  } catch (error) {
    console.error('Error fetching catalog:', error.message);
  }
}

fetchCatalog();
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/public/app-features"
params = {"country": "CO", "category": "identity"}

response = requests.get(url, params=params)
data = response.json()

for feature in data.get("data", []):
    print(f"- [{feature.get('code')}] {feature.get('name')} -> {feature.get('url')}")
```

### 2. 특정 App Feature 확인
단일 서비스 코드의 정확한 종속성 요건을 가져옵니다:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/co_citizen" \
  -H "Accept: application/json"
```

### 3. 조직이 구독 중인 기능 목록 조회
협의된 맞춤 크레딧 요금을 포함하여 API 토큰에 활성화된 기능 목록을 조회합니다:

```bash
curl -X GET "https://api.verifik.co/v2/app-features/my-list" \
  -H "Authorization: Bearer <your_jwt_token>"
```

### 4. 지원 국가 목록 조회
현재 카탈로그에서 지원하는 모든 국가 목록을 조회합니다:

```bash
curl -X GET "https://api.verifik.co/v2/public/app-features/countries" \
  -H "Accept: application/json"
```

---

## 기능 메타데이터로 엔드포인트 호출

애플리케이션이 App Feature 정의를 확인한 후에는 서비스를 동적으로 실행할 수 있습니다:

```javascript
const axios = require('axios');

async function executeDynamicFeature(featureCode, inputValues, userJwt) {
  // 1. Get feature metadata
  const metaRes = await axios.get(`https://api.verifik.co/v2/public/app-features/${featureCode}`);
  const feature = metaRes.data.data;

  // 2. Validate required dependencies
  for (const dep of feature.dependencies) {
    if (dep.required && !inputValues[dep.name]) {
      throw new Error(`Missing mandatory parameter: ${dep.name}`);
    }
  }

  // 3. Dispatch execution to target URL
  const executionRes = await axios.post(
    `https://api.verifik.co/${feature.url}`,
    inputValues,
    {
      headers: {
        'Authorization': `Bearer ${userJwt}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return executionRes.data;
}
```

---

## 모범 사례

1. **카탈로그 응답 캐싱**: App Feature 정의는 자주 변경되지 않습니다. 성능을 최적화하려면 응답을 메모리나 Redis에 최대 1시간 동안 캐시하세요.
2. **정규식 제약 활용**: 클라이언트 양식에서 `dep.regex`를 사용하여 API로 요청을 보내기 전에 입력 중 즉각적인 피드백을 제공하세요.
3. **크레딧 비용 고려**: `price` 또는 `smartCheckPrice`를 확인하여 최종 사용자가 확정하기 전에 크레딧 소모량을 안내하세요.
