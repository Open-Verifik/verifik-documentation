# 배경 조회 (CPF)

> CPF로 브라질 개인의 배경 조회를 수행합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/background-check`

브라질 개인 배경 조회를 CPF와 출생일로 수행합니다. 정상 응답에는 신원 관련 필드가 포함되며, 데이터 제공자가 제공할 경우 base64로 인코딩된 PDF 보고서가 함께 반환됩니다. 채용 검증, 실사, 컴플라이언스 목적에 적합합니다. PDF와 메타데이터의 처리 및 보존 정책은 자체 법적 기준에 따라 관리하시기 바랍니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 문서 종류. 허용 값: CPF. |
| `documentNumber` | `string` | Yes | — | 조회 대상자의 문서 번호. Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | 조회 대상자의 출생일. 형식: dd/mm/yyyy. Example: `17/02/2002`. |

### Example Query

```json
{
  "documentType": "CPF",
  "documentNumber": "012.345.678-01",
  "dateOfBirth": "17/02/2002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CPF",
    "documentNumber": "012.345.678-01",
    "firstName": "João",
    "lastName": "Silva",
    "fullName": "João Silva",
    "dateOfBirth": "17/02/2002",
    "certificationNumber": "123456789",
    "canIssueReports": true,
    "associatedNames": [
      "João Silva Santos"
    ],
    "pdfReport": "base64_encoded_pdf_content",
    "status": "clear"
  },
  "signature": {
    "dateTime": "April 11, 2023 12:25 PM",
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
  "message": "missing documentType\n. missing documentNumber\n. missing dateOfBirth\n"
}
```

#### 409 (잘못된 종류)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CPF]"
}
```

> **INFO**
지원되는 **문서 종류**의 전체 목록과 각 종류별 필수 매개변수는 [Document Types](/background-check/document-types) 가이드를 참고해 주세요.

## API 레퍼런스

### 주요 기능

-   **CPF 검증**: 브라질 CPF 문서의 진위를 확인합니다.
-   **종합 배경 데이터**: 전체 이름, 문서 상세 정보, 인증 번호, PDF 보고서를 반환합니다.
-   **구조화된 응답**: 통합이 용이하도록 정리된 데이터 형식을 제공합니다.
-   **다양한 프로그래밍 언어 지원**: JavaScript, Python, PHP, Swift 예제를 제공합니다.
-   **오류 처리**: 다양한 시나리오에 대한 상세한 오류 응답을 제공합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/br/background-check
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
