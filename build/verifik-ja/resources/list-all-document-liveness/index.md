# すべての書類ライブネス検証を一覧表示する

> テナント内の書類ライブネス検証の一覧をページ分割で取得します。フィルタリングと関連データの展開も利用できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-document-liveness/

### Endpoint

**GET** `https://api.verifik.co/v2/document-liveness`

認証済みクライアント（または有効なオンボーディングの AppRegistration）が所有する書類ライブネス検証レコードの一覧を、ページ分割で返します。保存された imageUrl フィールドは、自動的に有効期限付きの署名付き URL として返されます。

- 無料の読み取り呼び出し（0 クレジット）
- ページネーションと絞り込みに対応

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `number` | No | `1` | 取得するページ番号。 Example: `1`. |
| `perPage` | `number` | No | `25` | 1 ページあたりのレコード数。 Example: `10`. |
| `sort` | `string` | No | `-createdAt` | 並べ替え順（例: `-createdAt`、`aggregatedScore`）。 |
| `where_isLive` | `boolean` | No | — | 総合判定で絞り込みます（`true` または `false`）。 |
| `where_appRegistration` | `string` | No | — | 関連する `AppRegistration` の ObjectId で絞り込みます。 |
| `populates[]` | `string[]` | No | — | 展開する関連オブジェクト（任意。`client`、`appRegistration`）。 Values: `client`, `appRegistration`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 10,
  "where_isLive": "false"
}
```

### Sample Responses

#### 200 OK

ページ分割された書類ライブネス検証レコードの一覧。

```json
{
  "data": [
    {
      "_id": "69001b0d3440483cbaae2d69",
      "client": "68f18d25aafc7dbd2a0bd416",
      "imageSaved": false,
      "imageUrl": null,
      "validateScreenReplay": true,
      "validatePrintedCopy": true,
      "validatePortraitSubstitution": true,
      "validateDigitalManipulation": true,
      "screenReplayProbability": 0.085,
      "printedCopyProbability": 0.842,
      "portraitSubstitutionProbability": 0.911,
      "digitalManipulationProbability": 0.887,
      "isLive": false,
      "aggregatedScore": 0.085,
      "aggregateWarnings": [],
      "createdAt": "2026-12-08T17:31:00.000Z",
      "updatedAt": "2026-12-08T17:31:00.000Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401 / 403

認証がないか、読み取り権限が不足しています。

```json
{
  "code": "Forbidden",
  "message": "forbidden"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/document-liveness
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- クエリパラメータ: `page`、`perPage`、`sort`、`where_isLive`、`where_appRegistration`、`populates[]`
