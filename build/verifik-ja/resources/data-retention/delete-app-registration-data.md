# 登録者データを削除する（消去権）

> GDPR と Habeas Data に準拠して、登録者のすべての KYC 画像、自撮り、個人情報を完全に消去します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/delete-app-registration-data/

### Endpoint

**DELETE** `https://api.verifik.co/v2/app-registrations/{id}/data`

1 件の登録に対して消去権（GDPR / Ley 1581）のリクエストを実行します。関連するすべての書類画像、顔の自撮り、個人データ（氏名、日付、書類番号、生および暗号化された OCR）が、DigitalOcean Spaces と MongoDB から完全に削除されます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Path Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `id` | `string` | Yes | — | アプリ登録レコードの一意の識別子 |

### Example Path Parameters

```json
{
  "id": "id_123456"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "_id": "6add0c680b29eb28766c82ce",
    "status": "COMPLETED",
    "client": "6266193db77ccc8111730c90",
    "project": "6266193db77ccc8111730c91",
    "retention": {
      "purgedAt": "2026-10-26T22:35:00.000Z",
      "purgeReason": "right_to_erasure"
    }
  }
}
```

#### 403

```json
{
  "message": "Manual erase is disabled by policy",
  "code": "Forbidden"
}
```

#### 404

```json
{
  "message": "App registration not found",
  "code": "NotFound"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
DELETE https://api.verifik.co/v2/app-registrations/{id}/data
```

- パスパラメータ: `id`
