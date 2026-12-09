# ブラジルの本人確認

> Verifik の KYC API でブラジル国民の CPF を公式ソースと照合し、本人確認を数秒で完了します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/brazil/

### Endpoint

**GET** `https://api.verifik.co/v2/br/cedula`

ブラジル自然人の CPF を公式ソースと照合します。CPF、生年月日（DD/MM/YYYY）、および区切りの有無にかかわらない文書番号を渡します。データが一致すると、正規化された氏名の要素と識別子を返します。KYC、不正防止、規制対象のオンボーディング向けです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可される値: CPF。 |
| `documentNumber` | `string` | Yes | — | CPF 番号（区切りあり・なし）。 Example: `012.345.678-01`. |
| `dateOfBirth` | `string` | Yes | — | 生年月日。形式: DD/MM/YYYY。 Example: `17/02/2002`. |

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
    "arrayName": [
      "RAISSA",
      "LARA",
      "ROCHA",
      "ALVES",
      "FERREIRA"
    ],
    "dateOfBirth": "2002-02-17",
    "documentNumber": "01916658601",
    "documentType": "CPF",
    "firstName": "RAISSA LARA ROCHA",
    "fullName": "RAISSA LARA ROCHA ALVES FERREIRA",
    "lastName": "ALVES FERREIRA"
  },
  "signature": {
    "dateTime": "October 8, 2025 6:44 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "AMARG"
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

Verifik の本人確認 API は、**Cadastro de Pessoas Físicas（CPF）** を用いてブラジル国民を認証します。KYC（Know Your Customer）の効率化、不正防止、規制要件への対応を支援します。

## この API は何を検証しますか？

公式記録と接続し、次を検証します。

- **氏名と CPF 番号**: *Cadastro de Pessoas Físicas*（CPF）に対応します。
- **本人一致**: 入力された氏名が CPF 番号と一致するかを確認します。
- **生年月日**: 生年月日が公式記録と一致するかを検証します。

## API リファレンス

### メモ

- CPF は有効である必要があります。生年月日は必須で、記録と一致している必要があります。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/br/cedula
```

- Query params: `documentType`, `documentNumber`, `dateOfBirth`
