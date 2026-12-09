# DEA 배경 조회

> DEA 배경 조회 서비스.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/dea-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/dea`

documentType과 documentNumber, 또는 fullName을 사용해 미국 마약단속국(DEA) 감시 명단 대상으로 개인 또는 법인을 조회합니다. API는 일치 여부를 반환하며, 해당하는 경우 공식 DEA 기록의 URL도 함께 제공합니다.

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
    "documentNumber": "123456789",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInDEA": true,
    "urlDEA": "https://www.dea.gov/fugitives/ismael-zambada-garcia"
  },
  "signature": {
    "dateTime": "June 28, 2022 11:41 AM",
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

- **규제 컴플라이언스:** 미국 연방 규정상 DEA 관련 위험 신호를 점검합니다.
- **사기 예방:** 통제 약물 단속 기록과 연관된 위험을 식별합니다.
- **KYC 및 AML:** 의료, 제약, 물류, 금융 분야의 컴플라이언스 프로그램을 지원합니다.

### 비고

- 공개된 DEA 참조 정보가 존재하는 경우 `foundInDEA`와 함께 선택적으로 `urlDEA`가 반환됩니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/dea
```

- Query params: `documentType`, `documentNumber`, `fullName`
