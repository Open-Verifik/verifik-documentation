# アメリカ合衆国 — SSN（社会保障番号）検証

> GET /v2/usa/ssn で米国 SSN を照会。documentNumber に SSN を指定します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/united-states/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/ssn`

米国の SSN を照会します。クエリパラメータ documentNumber に、書面どおりの形式で SSN を指定します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 照会する SSN。書面の表記どおり。 Example: `123-45-678`. |

### Example Query

```json
{
  "documentNumber": "123-45-678"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "firstYearIssued": "1936",
    "issuingState": "Oklahoma (OK)",
    "SSN": "123-45-678",
    "valid": true
  },
  "signature": {
    "dateTime": "April 11, 2023 3:42 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403

```json
{
  "message": "Access forbidden",
  "code": "FORBIDDEN"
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

米国で発行された **社会保障番号（SSN）** を公的データに照合して検証します。KYC、オンボーディング、不正防止ワークフロー向けです。

## この API で検証できること

-   **SSN**: 番号の有効性に関する情報を取得します。
-   **発行州**: どの州で発行されたかに関する情報を返します。
-   **初回発行年**: 初めて発行された年を返します。
-   **有効性**: 番号が有効とみなせるかのステータスを返します。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/usa/ssn
```

- Query params: `documentNumber`
