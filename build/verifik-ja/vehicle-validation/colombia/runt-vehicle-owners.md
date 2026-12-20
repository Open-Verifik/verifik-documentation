# RUNT — ナンバー別の車両所有者

> ナンバーのみでコロンビア車両と所有履歴を取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/runt-vehicle-owners/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/propietarios`

レスポンスには plate、brand、line、model と owners 配列が含まれます。利用可能な場合は、所有者の身元、所有期間、融資、担保、登録情報も返されます。GET /v2/co/runt/vehiculo/owners は同じハンドラーのレガシーエイリアスです。新規連携では propietarios を使用してください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 5〜9文字の英数字で構成されるコロンビアのナンバーです。 Example: `CRL299`. |

### Example Query

```json
{
  "plate": "CRL299"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CRL299",
    "brand": "CHEVROLET",
    "line": "CRUZE",
    "model": "2012",
    "owners": [
      {
        "documentIssueDate": null,
        "documentNumber": "********",
        "documentType": "CC",
        "entity": "ENTIDAD FINANCIERA",
        "financingTime": 42.03,
        "financingType": "Prenda",
        "firstName": "OWNER",
        "fullName": "OWNER EXAMPLE",
        "lastName": "EXAMPLE",
        "ownerId": 10000001,
        "ownershipDuration": {
          "days": 23,
          "months": 6,
          "years": 8
        },
        "ownershipEndDate": "2020-02-13T05:00:00.000+0000",
        "ownershipStartDate": "2011-07-21T05:00:00.000+0000",
        "pledge": "Prenda levantada",
        "registraduriaStatus": null,
        "vehicleRegistryNumber": "15514772"
      }
    ]
  },
  "signature": {
    "dateTime": "September 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "missing plate"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

ナンバーのみでコロンビア車両の基本情報と所有履歴を取得します。所有権の確認、車両登録、デューデリジェンスに利用できます。

### 注記

- AppFeature コードは **`colombia_api_runt_owners`** です。
- サンドボックスでは **`CRL299`** を使用してください。
- 利用できない所有者フィールドは `null` になることがあり、`owners` には複数の履歴が含まれる場合があります。
- **`GET /v2/co/runt/vehiculo/owners`** は同じエンドポイントのレガシーエイリアスであり、結果も課金も変わりません。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

- Query params: `plate`
