# 모든 앱 로그인 목록

> 상세한 검증 정보와 함께 모든 앱 로그인 시도 목록을 조회합니다
> Canonical docs: https://docs.verifik.co/verifik-ko/resources/list-all-app-logins/

### Endpoint

**GET** `https://api.verifik.co/v2/app-logins`

상세한 검증 정보와 함께 모든 앱 로그인 시도 목록을 조회합니다

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 조회할 결과 페이지를 지정합니다. 기본값은 1입니다 |
| `populates[]` | `array` | No | — | 포함할 검증을 지정하는 배열(예: emailValidation, phoneValidation, biometricValidation) |
| `sort` | `string` | No | `by` | 결과를 정렬할 필드. 기본값은 생성일(-createdAt)입니다 |
| `where-existsemailValidation` | `number` | No | — | 이메일 검증이 있는 결과만 필터링(포함하려면 1) |
| `where-existsphoneValidation` | `number` | No | — | 전화 검증이 있는 결과만 필터링(포함하려면 1) |
| `where-existsbiometricValidation` | `number` | No | — | 생체 인증이 있는 결과만 필터링(포함하려면 1) |
| `likename` | `string` | No | — | 이름으로 결과 검색(부분 일치 지원) |

### Example Query

```json
{
  "page": 1,
  "populates[]": [
    "emailValidation",
    "phoneValidation",
    "biometricValidation"
  ],
  "sort": "-createdAt"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "66e49e46dbfa9731ceb9d477",
      "client": "613375a1eab2fe08527f81e2",
      "name": "Verifik Main Account",
      "status": "validated",
      "project": "6266193db77ccc8111730c90",
      "projectFlow": "658ed28b0990f300134d7b78",
      "type": "email",
      "emailValidation": {
        "_id": "66e49e45dbfa9731ceb9d475",
        "client": "613375a1eab2fe08527f81e2",
        "project": "6266193db77ccc8111730c90",
        "projectFlow": "658ed28b0990f300134d7b78",
        "status": "validated",
        "validationMethod": "verificationCode",
        "email": "alex.rivera@example.com",
        "emailData": {
          "firstName": "Alex Rivera",
          "title": "Acme Client App",
          "projectName": "Acme Client App",
          "contactEmail": "support@example.com",
          "logo": "https://cdn.verifik.co/projects/example-logo.png",
          "authLink": "https://access.verifik.co/sign-in/6266193db77ccc8111730c90?email=alex.rivera@example.com&otp=",
          "buttonColor": "#14AE5C",
          "buttonTxtColor": "#FFF"
        },
        "otp": "<bcrypt_hashed_otp>",
        "expiresAt": "2024-09-13T20:29:17.000Z",
        "extraParams": [],
        "type": "login",
        "redirectUrl": "https://example.com/dashboard",
        "requires2FA": false,
        "ipAddress": "::ffff:172.17.0.1",
        "updatedAt": "2024-09-13T20:19:47.927Z",
        "createdAt": "2024-09-13T20:19:18.660Z",
        "__v": 0
      }
    }
  ]
}
```

일반 텍스트 Markdown 레퍼런스

### 엔드포인트

```
GET https://api.verifik.co/v2/app-logins
```

- 쿼리 매개변수: `page`, `populates[]`, `sort`, `where-existsemailValidation`, `where-existsphoneValidation`, `where-existsbiometricValidation`, `likename`
