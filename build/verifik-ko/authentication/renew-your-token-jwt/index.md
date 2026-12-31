# 토큰(JWT) 갱신

> 액세스 토큰을 갱신하여 유효 기간을 연장합니다. 이 메서드는 유효 기간이 30일인, 다른 로그인 엔드포인트로 생성된 액세스 토큰을 갱신합니다.
> Canonical docs: https://docs.verifik.co/verifik-ko/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

30일 만료 전에 활성 Verifik JWT 액세스 토큰의 유효 기간을 연장하세요. 현재 유효한 토큰을 Authorization 헤더에 넣고 origin=refresh와 선택 항목인 expiresIn 기간(개월)을 함께 전달합니다.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | 토큰으로 수행할 작업을 정의합니다. 이 경우 작업은 "refresh"입니다. |
| `expiresIn` | `number` | No | — | 1부터 원하는 숫자까지 지정할 수 있습니다. 각 단위는 한 달을 의미합니다. 즉, 1: 1개월, 2: 2개월, 100: 100개월입니다. Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### 기능

-   **토큰 갱신**: 액세스 토큰을 갱신하여 유효 기간 연장
-   **30일 유효 기간**: 연장된 토큰은 30일간 유효
-   **간단한 절차**: 기존의 유효한 토큰만 있으면 됩니다
-   **구조화된 응답**: 연동하기 쉬운 정리된 데이터 형식
-   **다양한 프로그래밍 언어**: JavaScript, Python, PHP, Swift 지원
-   **오류 처리**: 다양한 시나리오에 대한 포괄적인 오류 응답

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/auth/session
```

- 쿼리 매개변수: `origin`, `expiresIn`
