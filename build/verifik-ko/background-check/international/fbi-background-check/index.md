# FBI 배경 조회

> FBI 배경 조회 서비스.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/fbi-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/fbi`

documentType과 documentNumber, 또는 fullName을 사용해 FBI가 공개한 기록을 조회합니다. 일치하는 항목이 있을 경우 응답에는 신원 필드와 대상자에 대한 공개 FBI URL이 포함될 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 조회할 문서 종류. Example: `CC`. |
| `documentNumber` | `string` | No | — | 조회할 문서 번호. 공백이나 점 없이 입력합니다. Example: `80251972`. |
| `fullName` | `string` | No | — | documentType과 documentNumber 대신 개인 또는 법인의 이름을 직접 전달할 수 있습니다. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "80251972"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80251972",
    "fullName": "WILVER VILLEGAS PALOMINO",
    "firstName": "WILVER",
    "lastName": "VILLEGAS PALOMINO",
    "arrayName": [
      "WILVER",
      "VILLEGAS",
      "PALOMINO"
    ],
    "foundInFBI": true,
    "urlFBI": "https://www.fbi.gov/wanted/cei/wilver-villegas-palomino-"
  },
  "signature": {
    "dateTime": "June 28, 2022 12:36 PM",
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
  "message": "missing documentType\n. missing documentNumber\n"
}
```

> **INFO**
지원되는 **문서 종류**의 전체 목록과 각 종류별 필수 매개변수는 [Document Types](/background-check/document-types) 가이드를 참고해 주세요.

## API 레퍼런스

### 활용 사례

- **신원 검증:** FBI가 공개한 정보를 기준으로 문서를 검증합니다.
- **컴플라이언스:** 민감한 직위 또는 거래에 대한 검증을 지원합니다.
- **사기 예방:** 관계 형성 전에 신원을 확인합니다.

### 비고

- 공개 FBI 페이지가 적용되는 경우 `foundInFBI`와 함께 선택적으로 `urlFBI`가 반환됩니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/fbi
```

- Query params: `documentType`, `documentNumber`, `fullName`
