# 🇨🇴 콜롬비아 — RUES 전체 기업 검증 (v3)

> 콜롬비아 RUES에서 NIT와 등록 구분으로 전체 기업 정보를 조회합니다. GET /v3/co/rues-complete.
> Canonical docs: https://docs.verifik.co/verifik-ko/business-validation/rues-complete-v3/

### Endpoint

**GET** `https://api.verifik.co/v3/co/rues-complete`

동일 경로: GET https://verifik.app/v3/co/rues-complete

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 반드시 NIT. |
| `documentNumber` | `string` | Yes | — | NIT(서버에서 비영숫자 문자 제거). Example: `1121329661`. |
| `category` | `string` | Yes | — | 필수. RM, PROP, RUNEOL, RNT, ESAL, RESAL, JUEGOS, EXTRANJERAS. |

### Example Query

```json
{
  "documentType": "NIT",
  "documentNumber": "1121329661",
  "category": "RM"
}
```

콜롬비아 **RUES**(*Registro Único Empresarial y Social*)에서 **NIT**와 **등록 구분(category)**으로 **전체(풀)** 기업 정보를 조회합니다. 요약 수준의 응답이 필요하면 **`GET /v3/co/rues`**를 사용하세요(영문: [Colombia RUES (v3)](https://docs.verifik.co/business-validation/colombia-rues-v3)).

## API 참고

### 참고

- 이 경로는 위 매개변수만 허용합니다. **`municipality`**, **`chamber`**, **`page`**는 지원하지 않습니다.
- 상세한 응답 예시와 필드 설명은 영문 문서 [RUES Complete Business Validation (v3)](https://docs.verifik.co/business-validation/rues-complete-v3)를 참고하세요.

일반 텍스트 Markdown 레퍼런스

### Endpoint

```
GET https://api.verifik.co/v3/co/rues-complete
```

- Query params: `documentType`, `documentNumber`, `category`
