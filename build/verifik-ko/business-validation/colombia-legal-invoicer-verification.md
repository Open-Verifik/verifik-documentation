# 🇨🇴 콜롬비아 — DIAN 전자 청구 (법적 청구자)

> 콜롬비아 DIAN 전자세금계산서(전자 청구) 등록·법적 청구자 정보를 NIT로 조회합니다. GET /v2/co/company/dian/invoicer.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/colombia-legal-invoicer-verification/

### Endpoint

**GET** `https://api.verifik.co/v2/co/company/dian/invoicer`

동일 경로: GET https://verifik.app/v2/co/company/dian/invoicer

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 반드시 NIT. |
| `documentNumber` | `string` | Yes | — | NIT. 서버에서 공백 제거; 검증 자릿수 포함·미포함 가능. API 검증상 최소 5자. Example: `901708460`. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "901708460"
}
```

콜롬비아 국세청 **DIAN**에 등록된 **전자 청구(전자세금계산서, facturación electrónica)** 및 **법적 청구자(legal invoicer)** 정보를 **NIT**로 조회합니다. 일반 납세자 상태·의무는 **`GET /v2/co/company/dian`**([세금 정보 확인](https://docs.verifik.co/business-validation/colombia-dian-verification))를 사용하세요. 상세 응답 예시는 영문 [Colombia Legal Invoicer Verification](https://docs.verifik.co/business-validation/colombia-legal-invoicer-verification)를 참고하세요.

## API 참고

### 참고

- **`GET` 쿼리만** 사용합니다(본문 없음). upstream에서 청구자 **이메일**이 없으면 **404**가 날 수 있습니다.
- JSON 응답에는 **`Accept`** 헤더를 사용하세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v2/co/company/dian/invoicer
```

- Query params: `documentType`, `documentNumber`
