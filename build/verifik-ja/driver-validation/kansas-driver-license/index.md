# カンザス州（米国）— 運転免許の照会

> GET /v2/usa/kansas/driver-license。免許番号・生年月日・氏名でカンザス州の運転免許を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/driver-validation/kansas-driver-license/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/kansas/driver-license`

documentNumber（免許番号）、dateOfBirth（生年月日、DD/MM/YYYY）、firstName、lastName をクエリパラメータで指定します。日付形式は API の要件に合わせてください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | カンザス州の運転免許番号。 Example: `K12345678`. |
| `dateOfBirth` | `string` | Yes | — | 生年月日（DD/MM/YYYY）。 Example: `29/01/1974`. |
| `firstName` | `string` | Yes | — | 名。 Example: `MATEO`. |
| `lastName` | `string` | Yes | — | 姓。 Example: `VERIFIK`. |

### Example Query

```json
{
  "documentNumber": "K12345678",
  "dateOfBirth": "29/01/1974",
  "firstName": "MATEO",
  "lastName": "VERIFIK"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cdlStatus": "",
    "currentCredentialInformation": [
      {
        "credentialType": "Driver's License",
        "issueDate": "03/04/2020",
        "expirationDate": "01/29/2026"
      }
    ],
    "dateOfBirth": "29/1/1974",
    "dlNumber": "K02884565",
    "dlStatus": "Valid",
    "documentNumber": "K12345678",
    "firstName": "MATEO",
    "lastName": "VERIFIK",
    "systemGeneratedDl": "N"
  },
  "signature": {
    "dateTime": "January 19, 2024 4:36 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "1Q8UH"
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
  "message": "missing documentNumber\n. missing dateOfBirth\n. missing firstName\n. missing lastName\n"
}
```

#### 409（形式）

```json
{
  "code": "MissingParameter",
  "message": "dateOfBirth format required: DD/MM/YYYY\n"
}
```

**カンザス州**で発行された運転免許の **状態、制限、裏書、指定** などを API で照会します。有効な免許番号と、必須の本人確認パラメータを指定すると、免許の状態・有効期限・制限・裏書・指定などの情報を返します。

州の規制に沿った **運転者資格の確認** に利用できます。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/usa/kansas/driver-license
```

- Query params: `documentNumber`, `dateOfBirth`, `firstName`, `lastName`
