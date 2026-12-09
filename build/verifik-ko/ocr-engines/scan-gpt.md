# Scan Agent

> POST /v2/ocr/scan-gpt의 Scan Agent로 문서 필드를 추출합니다. image는 필수입니다. 기록의 validationMethod는 SCAN_AGENT입니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/ocr-engines/scan-gpt/

**Scan Agent**는 문서 이미지에서 구조화 필드를 추출합니다. **POST** `https://api.verifik.co/v2/ocr/scan-gpt`를 호출합니다. `image`는 필수입니다. `documentType`, `backImage`, `template`은 선택입니다. 이 본문에는 `country` 필드가 없습니다. 저장된 추출은 `validationMethod`를 `SCAN_AGENT`로 둡니다.

## 응답에 포함되는 값

- 추출된 `documentType`, `documentNumber`, 이름
- `validationMethod` — `SCAN_AGENT`

## 사용 사례

- 이미지 하나에서 신원 문서를 읽습니다.
- 카드에 뒷면이 있으면 뒷면 이미지를 더합니다.
- 레이아웃을 알면 템플릿을 고정합니다.

---

## API 레퍼런스

### Endpoint

```http
POST https://api.verifik.co/v2/ocr/scan-gpt
```

일치에는 추출된 문서 필드와 `validationMethod` `SCAN_AGENT`가 있습니다. URL은 `/v2/ocr/scan-gpt`입니다.

### Headers

| 이름 | 값 | 설명 |
| :--- | :--- | :--- |
| Content-Type | `application/json` | 요청 형식 |
| Accept | `application/json` | 응답 형식 |
| Authorization | `Bearer <token>` | 클라이언트 JWT |

### Parameters

| 이름 | 유형 | 필수 | 예시 | 설명 |
| :--- | :--- | :--- | :--- | :--- |
| `image` | string | **예** | `data:image/jpeg;base64,AAAA` | 앞면 이미지 base64 또는 data URI. 필수. |
| `documentType` | string | 아니오 | `CC` | 선택 문서 종류. 예: `CC`, `DNI`. |
| `backImage` | string | 아니오 | `data:image/jpeg;base64,BBBB` | 선택 뒷면 이미지. |
| `template` | string | 아니오 | `template_id` | 선택 템플릿 id. |

---

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "POST",
  url: "https://api.verifik.co/v2/ocr/scan-gpt",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
  data: {
    "image": "data:image/jpeg;base64,AAAA",
    "documentType": "CC"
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

url = "https://api.verifik.co/v2/ocr/scan-gpt"
headers = {
    "Content-Type": "application/json",
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
payload = {
    "image": "data:image/jpeg;base64,AAAA",
    "documentType": "CC",
}

response = requests.post(url, headers=headers, json=payload)
print(response.json())
```

#### cURL

```bash
curl -X POST "https://api.verifik.co/v2/ocr/scan-gpt" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"image":"data:image/jpeg;base64,AAAA","documentType":"CC"}'
```

---

### Response

#### 200 (레코드 있음)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1234567890",
    "fullName": "MARIA LOPEZ",
    "validationMethod": "SCAN_AGENT"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (파라미터 누락)

```json
{
  "code": "MissingParameter",
  "message": "\"image\" is required"
}
```

#### 404 (없음)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (인증 실패)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (원천 사용 불가)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

---

### 참고

- `image`는 필수입니다. `documentType`, `backImage`, `template`은 선택입니다.
- 국가 필드는 보내지 않습니다. 이 본문은 받지 않습니다.
- 기록된 메서드는 `SCAN_AGENT`이고 URL은 `/v2/ocr/scan-gpt`입니다.
- `Authorization` 헤더에 Bearer JWT를 보냅니다.
- JSON 예시는 필드 모양입니다. 실제 호출은 보낸 값의 레코드를 반환합니다.
- 캐시 우회 플래그는 보내지 않습니다. 이 페이지는 클라이언트 파라미터만 설명합니다.

---

## 샌드박스

| 시나리오 | 파라미터 | 결과 |
| :--- | :--- | :--- |
| 원천에 기록 있음 | `image` plus `documentType: "CC"` | 추출 필드와 validationMethod SCAN_AGENT가 있는 200. |
| 필수 값 누락 | Omit `image` | 409 MissingParameter. |
| 알 수 없는 값 | `image` and `backImage` | 뒷면 이미지도 보내면 200. |

401 when the bearer token is missing or rejected.
