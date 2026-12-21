# UN(ONU) 제재 명단 조회

> 본 API는 개인 또는 법인이 유엔 제재 명단에 포함되는지를 간단하고 효율적으로 검증하는 방법을 제공합니다. 문서 종류와 문서 번호 등 식별 정보를 전달하면, 해당 개인 또는 조직이 국제 제재 대상인지 신속하게 확인할 수 있습니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/background-check/international/onu-background-check/

### Endpoint

**GET** `https://api.verifik.co/v2/onu`

documentType과 documentNumber, 또는 fullName을 사용해 개인 또는 법인이 유엔 제재 명단에 포함되는지 조회합니다. 결과는 거래 상대 검증 시 글로벌 컴플라이언스, KYC, AML 워크플로우에 활용할 수 있습니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | No | — | 조회할 문서 종류 Example: `CC`. |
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
    "documentNumber": "1234567894",
    "fullName": "MATEO VERIFIK",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "foundInONU": true
  },
  "signature": {
    "dateTime": "August 4, 2022 3:57 PM",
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

> **INFO: 요금 및 과금 안내**
- **이름 조회 (`fullName` 포함):** 문서 파라미터가 함께 전달되어도 `world_api_onu`(표준 요금 **$0.10**)로 과금됩니다.
- **문서 조회 (`fullName` 없이 `documentType` + `documentNumber` 전달):** 공식 이름을 먼저 조회한 뒤 UN 제재 명단을 확인하므로 `world_api_onu_document`(표준 요금 **$0.30**, `dynamic_query_premium` 기록)로 과금됩니다.
- **목록 장애 시:** 공식 UN 명단을 불러올 수 없는 경우 **HTTP 409 (`data_source_unavailable_try_again`)** 를 반환하며 **비용은 $0**(크레딧 미차감)입니다.

> **INFO**
지원되는 **문서 종류**의 전체 목록과 각 종류별 필수 매개변수는 [Document Types](/background-check/document-types) 가이드를 참고해 주세요.

## API 레퍼런스

### 활용 사례

- **국제 컴플라이언스:** 온보딩 또는 거래 전에 개인 및 법인을 UN 제재 명단과 대조해 검증합니다.
- **위험 평가:** 제재 대상자와의 거래로 인한 재무 및 평판 리스크를 줄입니다.
- **규제 프로그램:** 은행, 금융, 보험 분야의 KYC/AML 요구사항을 지원합니다.

### 비고

- **UN 제재 검증**: 개인 및 법인을 대상으로 합니다.
- **구조화된 응답**: 통합에 적합한 형식으로 데이터를 반환하며, 위에서 JavaScript, Python, PHP, Swift 예제를 제공합니다.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/onu
```

- Query params: `documentType`, `documentNumber`, `fullName`
