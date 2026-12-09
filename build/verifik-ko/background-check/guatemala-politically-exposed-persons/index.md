# 과테말라 — 정치적 노출자 (PEP) 조회

> 과테말라의 공식 정치적 노출자 명부에서 Documento Personal de Identificación (DPI) 또는 성명을 조회합니다. FATF 권고 12와 국내 AML 기준을 따르며 5년 조회 기간을 포함합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/guatemala-politically-exposed-persons/

**과테말라**에서 **Documento Personal de Identificación (DPI)**(`documentNumber`) 또는 **법적 성명**(`fullName`)으로 공식 정치적 노출자(PEP) 명부를 조회합니다. **FATF 권고 12**와 아래 국내 AML 체계를 따르며, 공직 종료 후 **5년 조회 기간**을 유지합니다.

- **근거:** Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)
- **당국:** Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)
- **기본 출처:** Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT) (`https://www.congreso.gob.gt`)

- 국내 PEP의 고객 온보딩과 강화된 고객 확인.
- 임기 시작, 변경, 종료 시점의 정기 재조회.
- 국가 문서 번호가 아직 없을 때의 성명 검색.

---

## API 레퍼런스

### 엔드포인트

```http
GET https://api.verifik.co/v2/gt/politically-exposed-persons
```

성공 응답에는 `country`, `jurisdiction`, `documentType`, `documentNumber`, `fullName`, `isPEP`, `isActivePep`, `isFormerPep`, `totalMatches`, `matchCount`, `categories`, `includeFormer`, `lookbackYears`(5), `matches`, `checkedSources`, `regulation`, `dateTime`이 있습니다. 각 일치는 `position`, `entity`, `category`, `categoryDescription`, `status`(`ACTIVE` 또는 `FORMER_PEP`), `source`, `sourceUrl`을 포함합니다. 루트의 판정 필드는 `isPEP`이고, 각 일치는 `isPep`를 사용합니다. PEP가 아닌 경우에도 HTTP 200이며 `isPEP`는 false, `totalMatches`는 0입니다.

### 헤더

| 이름 | 값 |
| :--- | :--- |
| `Accept` | `application/json` |
| `Authorization` | `Bearer <your_token>` |

### 매개변수

| 이름 | 유형 | 필수 | 설명 |
| :--- | :--- | :--- | :--- |
| `documentNumber` | string | 조건부 | Documento Personal de Identificación (DPI). 3자에서 40자. `fullName`을 생략하면 필수입니다. 별칭: `id`, `dni`, `cedula`. 예: `GT-DPI-1958042100101`. |
| `fullName` | string | 조건부 | 법적 성명, 3자에서 160자. `documentNumber`를 생략하면 필수입니다. 별칭: `name`. 예: `CESAR BERNARDO AREVALO DE LEON`. |
| `documentType` | string | 아니오 | 문서 유형, 2자에서 20자. 기본값은 `DPI`이며 응답에 그대로 돌아옵니다. |
| `includeFormer` | boolean | 아니오 | 5년 조회 기간 안에 임기가 끝난 공직자를 포함합니다. 기본값은 `true`입니다. `false`를 보내면 `ACTIVE` 역할만 남습니다. 이전 공직만 있으면 `isPEP`는 false이고 `matches`는 빈 배열입니다. |

---

## PEP 분류

각 일치는 직함에서 다음 분류 중 하나로 나뉩니다.

| 분류 | 설명 |
| :--- | :--- |
| `HEAD_OF_STATE_OR_GOVERNMENT` | 국가 원수, 정부 수반 또는 내각 고위 당국 |
| `SENIOR_EXECUTIVE` | 행정부 고위 공직자 또는 각료 |
| `LEGISLATIVE` | 국회 또는 입법부 구성원 |
| `JUDICIAL_OR_OVERSIGHT` | 고위 사법, 헌법 또는 최고 감사 기관 |
| `DIPLOMATIC_MILITARY_OR_CENTRAL_BANK` | 고위 외교, 군 또는 중앙은행 공직자 |
| `PUBLIC_OFFICIAL_PEP` | FATF 권고 12에 따른 정치적 노출자 |

---

### 요청

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/gt/politically-exposed-persons",
  params: {
    documentType: "DPI",
    documentNumber: "GT-DPI-1958042100101",
    includeFormer: true,
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/gt/politically-exposed-persons"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
params = {
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "includeFormer": "true",
}

response = requests.get(url, headers=headers, params=params)
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/gt/politically-exposed-persons?documentType=DPI&documentNumber=GT-DPI-1958042100101&includeFormer=true" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>"
```

---

### 응답

#### 200 (PEP 일치)

```json
{
  "data": {
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
    "documentNumber": "GT-DPI-1958042100101",
    "fullName": "CESAR BERNARDO AREVALO DE LEON",
    "isPEP": true,
    "isActivePep": true,
    "isFormerPep": false,
    "totalMatches": 1,
    "matchCount": 1,
    "categories": [
      "HEAD_OF_STATE_OR_GOVERNMENT"
    ],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [
      {
        "id": "sandbox-pep-gt-active",
        "fullName": "CESAR BERNARDO AREVALO DE LEON",
        "aliases": [],
        "country": "GT",
        "countries": [
          "GT"
        ],
        "documentNumber": "GT-DPI-1958042100101",
        "birthDate": null,
        "position": "PRESIDENTE CONSTITUCIONAL DE LA REPÚBLICA DE GUATEMALA",
        "entity": "PRESIDENCIA DE LA REPÚBLICA DE GUATEMALA",
        "category": "HEAD_OF_STATE_OR_GOVERNMENT",
        "categoryDescription": "Head of State, Head of Government, or Cabinet Executive Authority",
        "startDate": "2024-01-14",
        "endDate": null,
        "lastSeen": "2026-11-27",
        "status": "ACTIVE",
        "isPep": true,
        "isActivePep": true,
        "isFormerPep": false,
        "withinLookbackWindow": true,
        "score": 100,
        "matchType": "identifier",
        "dataset": "peps",
        "source": "Congreso de la República de Guatemala / Contraloría General de Cuentas / OpenSanctions PEP (GT)",
        "sourceUrl": "https://www.congreso.gob.gt"
      }
    ],
    "checkedSources": [
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (비일치)

```json
{
  "data": {
    "country": "GT",
    "jurisdiction": "Guatemala",
    "documentType": "DPI",
    "documentNumber": "55555555",
    "fullName": "JUAN CARLOS CIUDADANO NO PEP",
    "isPEP": false,
    "isActivePep": false,
    "isFormerPep": false,
    "totalMatches": 0,
    "matchCount": 0,
    "categories": [],
    "includeFormer": true,
    "lookbackYears": 5,
    "matches": [],
    "checkedSources": [
      "CONGRESO_GOB_GT",
      "CGC_PROBIDAD_GT",
      "OPENSANCTIONS_PEP_GT"
    ],
    "regulation": {
      "framework": "Ley Contra el Lavado de Dinero u Otros Activos (Decreto 67-2001) y Ley de Probidad (Decreto 89-2002)",
      "lookbackYears": 5,
      "authority": "Intendencia de Verificación Especial (IVE-SIB) / Contraloría General de Cuentas (CGC)"
    },
    "dateTime": "2026-11-27T17:00:00.000Z"
  },
  "signature": {
    "dateTime": "November 27, 2026 5:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404 (샌드박스 미발견)

```json
{
  "code": "NotFound",
  "message": "404:NotFound"
}
```

#### 409 (매개변수 누락)

```json
{
  "code": "MissingParameter",
  "message": "Either documentNumber or fullName must be provided."
}
```

---

## 샌드박스 조회

계정이 샌드박스 모드이면 아래 값은 결정적입니다.

| 문서 번호 | 성명 | includeFormer | 결과 |
| :--- | :--- | :--- | :--- |
| `GT-DPI-1958042100101` | `CESAR BERNARDO AREVALO DE LEON` | `true` | 현직 PEP (`isPEP` true, 분류 `HEAD_OF_STATE_OR_GOVERNMENT`) |
| `10000001` | `CESAR BERNARDO AREVALO DE LEON` | `true` | 현직 PEP (문서 `10000001`과 같은 픽스처) |
| `10000002` | `PEP FORMER MINISTER` | `true` | `includeFormer`가 true일 때 이전 PEP (`isFormerPep` true) |
| `10000002` | `PEP FORMER MINISTER` | `false` | `includeFormer`가 false일 때 비일치 |
| `55555555` | `JUAN CARLOS CIUDADANO NO PEP` | `true` | 비PEP (`isPEP` false, `totalMatches` 0) |
| `99999404` | `—` | `true` | 404 `NotFound` (샌드박스 프로브 전용) |

---

### 참고

- `documentNumber` 또는 `fullName`을 보냅니다. 문서 별칭은 `id`, `dni`, `cedula`이고 이름 별칭은 `name`입니다. 하나도 없으면 API는 409 `MissingParameter`와 메시지 `Either documentNumber or fullName must be provided.`를 반환합니다.
- `includeFormer`의 기본값은 true입니다. 5년 기간 안의 이전 공직은 `status` `FORMER_PEP`, `isFormerPep` true, `isPEP` true로 돌아옵니다. `false`는 그 행을 빼고 현직만 남깁니다.
- `documentType`의 기본값은 `DPI`입니다. 응답의 `jurisdiction`은 레지스트리 라벨 `Guatemala`입니다. `regulation.lookbackYears`는 5입니다.
- 샌드박스 현직 일치: 문서 `GT-DPI-1958042100101` 또는 이름 `CESAR BERNARDO AREVALO DE LEON`, 그리고 문서 `10000001`. 이전 공직: 문서 `10000002` 또는 `PEP FORMER`, `EX MINISTRO`, `FORMER MINISTER`가 들어간 이름. 비일치: 문서 `55555555`와 이름 `JUAN CARLOS CIUDADANO NO PEP`. `99999404`가 들어간 문서 번호 또는 `NOTFOUND`가 들어간 이름은 샌드박스에서 404입니다. 운영 환경의 미일치는 404가 아니라 `isPEP` false인 HTTP 200입니다.
- 이 경로는 과테말라(`GT`)만 조회합니다. 국경 간 검색은 [글로벌 PEP](/verifik-ko/background-check/world-politically-exposed-persons)를 사용합니다.
- `checkedSources`는 이 관할에서 조회한 레지스트리 키입니다. `regulation.framework`와 `regulation.authority`는 결과와 함께 반환되는 AML 근거입니다.
