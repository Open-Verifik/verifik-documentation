# 멕시코 — INE 검증

> CIC, OCR 또는 clave de elector로 멕시코 유권자 신분증(INE)을 선거인명부에 대해 검증합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/identity/mexico-ine/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/ine`

Submit an INE identifier to obtain electoral status, validity, emission metadata, and related registry fields when the credential is recognized. The INE nominal list validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: INE. Values: `INE`. |
| `documentNumber` | `string` | Yes | — | CIC (cic, 9 digits), OCR (ocr, 13 digits), or clave de elector (elector_key, 18 alphanumeric uppercase). Example: `187639699`. |
| `citizenIdentifier` | `string` | No | — | Citizen identifier (citizen_identifier, 9 digits) from the back of the card. Needed for models E–H with CIC. Example: `031206745`. |
| `emissionNumber` | `string` | No | — | Emission number (emission_number, 1–2 digits). Needed for model C. |
| `model` | `string` | No | — | Optional card model hint: C, D, E, F, G, or H. |

### Example Query

```json
{
  "documentType": "INE",
  "documentNumber": "187639699",
  "citizenIdentifier": "031206745",
  "emissionNumber": "1",
  "model": "E"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cic": "187639699",
    "documentNumber": "187639699",
    "documentType": "INE",
    "electorKey": "CSFTGV76061131H400",
    "emissionNumber": "1",
    "emissionYear": "2018",
    "federalDistrict": "04",
    "identifierType": "cic",
    "localDistrict": "03",
    "message": "Vigente como medio de identificacion y puede votar",
    "messageCode": "3",
    "ocr": "0276031206745",
    "registrationYear": "2010",
    "status": "OK",
    "validity": "31 de diciembre de 2030"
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
  "message": "missing documentNumber\n"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

멕시코 **INE**(*Credencial para Votar*)를 선거인명부에 대해 검증합니다. `documentType=INE`와 `documentNumber`의 기본 식별자를 전송하세요. API는 값이 **CIC**(`cic`, 9자리), **OCR**(`ocr`, 13자리) 또는 **clave de elector**(`elector_key`, 영숫자 대문자 18자)인지 자동 감지합니다.

선택 필드는 INE 명부(lista nominal) 검증에 쓰이는 카드 모델 조합을 지원합니다:

- **`citizenIdentifier`** (`citizen_identifier`, 9자리) — 모델 **E, F, G, H**에서 CIC와 함께 필요
- **`emissionNumber`** (`emission_number`, 1–2자리) — 모델 **C**에서 OCR 및 clave de elector와 함께 필요
- **`model`** — 올바른 조합을 선택하기 위한 선택적 힌트(`C`–`H`)

**CURP** 이름 조회는 **[멕시코 시민(CURP)](/verifik-ko/identity/mexico)** (`v2/mx/curp`)을 사용하세요. 이미지에서 필드를 추출하려면 **[멕시코 — INE OCR](/verifik-ko/identity/mexico-ine-ocr)** (`v2/mx/ine/ocr`)을 사용하세요.

## API 참조

### 참고 사항

- `documentType`은 `INE`여야 합니다.
- `documentNumber`는 CIC(`cic`, 9자리), OCR(`ocr`, 13자리), clave de elector(`elector_key`, 대문자 영숫자 18자)를 자동으로 감지합니다.
- `citizenIdentifier`(`citizen_identifier`)는 9자리입니다. `emissionNumber`(`emission_number`)는 1~2자리입니다. 잘못된 형식은 과금 전에 거부됩니다.
- E~H 모델은 일반적으로 CIC와 함께 `citizenIdentifier`가 필요하고, C 모델은 OCR 및 clave de elector와 함께 `emissionNumber`가 필요합니다.
- INE 선거인 명부 검증에는 약 50초가 걸릴 수 있습니다. 클라이언트 요청 제한 시간을 최소 60초로 설정하세요.
- **4xx** 및 **5xx** 응답은 과금되지 않습니다. 부정적 선거인 판정을 포함하여 성공한 **200**만 과금됩니다.
- Negative electoral verdicts (for example not vigente) still return HTTP **200** with `status` and `message` reflecting the registry result.
- 조회를 제시간에 완료할 수 없거나 서비스를 일시적으로 사용할 수 없는 경우 API는 재시도 가능한 **409**와 함께 `Endpoint timed out, try again later.` 메시지를 반환합니다. 나중에 재시도해도 안전하며 이중으로 과금되지 않습니다.
- 샌드박스 테스트 데이터: `187639699`, `0276031206745`, `CSFTGV76061131H400`. 문서 `900404019`는 **404**를 반환합니다.
- Related: [Mexican Citizen (CURP)](/verifik-ko/identity/mexico), [Mexico — INE OCR](/verifik-ko/identity/mexico-ine-ocr).

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/mx/ine
```

- Query params: `documentType`, `documentNumber`, `citizenIdentifier`, `emissionNumber`, `model`
