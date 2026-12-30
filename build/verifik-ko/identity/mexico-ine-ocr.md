# 멕시코 — INE OCR

> OCR로 멕시코 INE 앞/뒤 이미지에서 개인 및 신분증 필드를 추출합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/mexico-ine-ocr/

### Endpoint

**POST** `https://api.verifik.co/v2/mx/ine/ocr`

Submit front (and optional back) images. Verifik runs OCR, then the INE nominal list validation on the extracted numbers, and returns nested ocr + validation + validateParamsUsed. A validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `front` | `string` | Yes | — | Front image as a public URL or base64 string (with or without data: prefix). Supported: JPG, JPEG, PNG, GIF, PDF. Example: `https://example.com/ine-front.jpg`. |
| `back` | `string` | No | — | Back image as a public URL or base64 string. Improves OCR accuracy. Example: `https://example.com/ine-back.jpg`. |

### Example Request Body

```json
{
  "front": "https://example.com/ine-front.jpg",
  "back": "https://example.com/ine-back.jpg"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "ocr": {
      "cic": "187639699",
      "citizenIdentifier": "031206745",
      "curp": "MAFC760611MYNRLR03",
      "documentType": "INE",
      "electorKey": "CSFTGV76061131H400",
      "fullName": "CARLA ISABEL MARTINEZ FERNANDEZ",
      "ocr": "0276031206745",
      "subType": "E",
      "type": "INE"
    },
    "validation": {
      "cic": "187639699",
      "documentNumber": "187639699",
      "documentType": "INE",
      "status": "OK",
      "validity": "31 de diciembre de 2030"
    },
    "validateParamsUsed": {
      "documentType": "INE",
      "documentNumber": "187639699",
      "ocr": "0276031206745",
      "citizenIdentifier": "031206745",
      "model": "E"
    }
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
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
  "message": "front is required"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

멕시코 **INE**(*Credencial para Votar*)의 앞면(및 선택적 뒷면) 이미지에서 필드를 추출합니다. JSON으로 다음을 전송하세요:

- **`front`**(필수) — 앞면의 URL 또는 base64 이미지/PDF
- **`back`**(선택) — 뒷면공개 URL 또는 base64; CIC, OCR, MRZ 정확도 향상

추출 성공 시 이름, CURP, clave de elector, CIC, OCR, 주소, 유효기간 및 관련 메타데이터를 반환합니다.

식별자로 선거 상태를 검증하려면 **[멕시코 — INE 검증](/verifik-ko/identity/mexico-ine)** (`v2/mx/ine`)을 사용하세요. CURP는 **[멕시코 시민(CURP)](/verifik-ko/identity/mexico)** (`v2/mx/curp`)을 사용하세요.

## API 참조

### 참고 사항

- `front` is required; `back` is optional but recommended for CIC, OCR, citizen identifier, and MRZ fields.
- Images may be public URLs or base64 (with or without `data:` prefix). Supported formats: JPG, JPEG, PNG, GIF, PDF.
- INE 선거인 명부 검증에 전송되는 식별자의 형식은 다음과 같습니다: `cic`와 `citizen_identifier`는 9자리, `ocr`은 13자리, `elector_key`는 대문자 영숫자 18자, `emission_number`는 1~2자리입니다. 잘못된 형식은 과금 전에 거부됩니다.
- INE 선거인 명부 검증에는 약 50초가 걸릴 수 있습니다. 클라이언트 요청 제한 시간을 최소 60초로 설정하세요.
- Verifik OCR과 INE 선거인 명부 검증을 합쳐 **`mexico_api_ine_ocr`** 로 한 번만 청구되며, 성공한 **200** 응답(부정적 선거인 판정 포함)에만 청구됩니다. **4xx** 및 **5xx** 응답은 과금되지 않습니다.
- 조회를 제시간에 완료할 수 없거나 서비스를 일시적으로 사용할 수 없는 경우 API는 재시도 가능한 **409**와 함께 `Endpoint timed out, try again later.` 메시지를 반환합니다. 나중에 재시도해도 안전하며 이중으로 과금되지 않습니다.
- Sandbox: any valid `front` string returns a fixture; a `front` value containing `404` returns **404**.
- Related: [Mexico — INE Validation](/verifik-ko/identity/mexico-ine), [Mexican Citizen (CURP)](/verifik-ko/identity/mexico).

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
POST https://api.verifik.co/v2/mx/ine/ocr
```

- 본문 매개변수: `front`, `back`
