# データの一括消去

> プロジェクト全体に保存されている KYC のメディアとレコードを非同期で一括消去します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/data-retention/erase-data-bulk/

### Endpoint

**POST** `https://api.verifik.co/v2/data-retention/erase`

非同期の一括消去処理を開始します。対象のプレフィックス配下に保存されている DigitalOcean Spaces のキーを完全に削除し、MongoDB の個人情報フィールドを消去します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `scope` | `string` | Yes | — | 対象範囲: "project" または "client" Example: `<scope>`. |
| `projectId` | `string` | Conditional | — | scope が "project" の場合は必須 |
| `before` | `string (ISO 8601)` | No | — | 基準となるタイムスタンプ（任意）。この日付より前に作成されたデータを消去します。 |
| `types` | `array` | No | — | 特定のメディアの種類で絞り込むフィルター（任意。例: ["documentImages", "faceImages"]） |

### Example Request Body

```json
{
  "scope": "<scope>"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "jobId": "erase_6add0c680b29eb28766c82ce",
    "status": "QUEUED",
    "scope": "project",
    "projectId": "6266193db77ccc8111730c90",
    "estimatedRecords": 1420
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

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/data-retention/erase
```

- 本文パラメータ: `scope`、`projectId`、`before`、`types`
