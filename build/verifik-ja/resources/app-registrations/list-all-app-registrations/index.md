# アプリ登録の一覧

> 任意のフィルタリングとページネーションを使って、すべてのアプリ登録を取得します
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/app-registrations/list-all-app-registrations/

### Endpoint

**GET** `https://api.verifik.co/v2/app-registrations`

認証済みユーザーに紐づくすべてのアプリ登録を、ページ分割された一覧で取得します。ステータス、プロジェクトなどの条件で絞り込めます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `integer` | No | `1` | ページ番号（デフォルト: 1） |
| `limit` | `integer` | No | `10` | 1 ページあたりの件数（デフォルト: 10、最大: 100） |
| `wherestatus` | `string` | No | — | ステータスで絞り込み（STARTED、ONGOING、COMPLETED、COMPLETED_WITHOUT_KYC、FAILED、NEEDS_MANUAL_VERIFICATION、EXPIRED） |
| `whereproject` | `string` | No | — | プロジェクト ID で絞り込み |
| `whereprojectFlow` | `string` | No | — | プロジェクトフロー ID で絞り込み |
| `instatus` | `array` | No | — | 複数のステータスで絞り込み（["ONGOING", "COMPLETED"]） |
| `populates[]` | `array` | No | — | 関連オブジェクトを展開します。指定可能: project、projectFlow、emailValidation、phoneValidation、biometricValidation、documentValidation、informationValidation、person |

### Example Query

```json
{
  "page": 1,
  "limit": 10,
  "where_status": "ONGOING"
}
```

### Sample Responses

#### 200

```json
{
  "data": [
    {
      "_id": "674de8df21c72be3cc42b8a7",
      "client": "507f1f77bcf86cd799439013",
      "project": "507f1f77bcf86cd799439011",
      "projectFlow": "507f1f77bcf86cd799439015",
      "status": "ONGOING",
      "email": "user@example.com",
      "phone": "1234567890",
      "countryCode": "+1",
      "currentStep": "1",
      "language": "en",
      "createdAt": "2024-12-02T17:05:36.788Z",
      "updatedAt": "2024-12-02T17:05:36.788Z"
    }
  ],
  "total": 1,
  "limit": 10,
  "page": 1,
  "pages": 1
}
```

#### 401/403

```json
{
  "message": "Access forbidden",
  "code": "Forbidden"
}
```

#### 409

```json
{
  "message": "Invalid parameter: limit must be between 1 and 100",
  "code": "MissingParameter"
}
```

### 注意事項

-   **ページネーション**: `page` と `limit` パラメータで結果を移動します。デフォルトは 1 ページあたり 10 件、最大は 100 件です。
-   **フィルタリング**: 複数のクエリパラメータを組み合わせて結果を絞り込めます。例: `?where_status=ONGOING&where_project=507f1f77bcf86cd799439011`
-   **複数のステータス**: 複数のステータスで絞り込むには、`in_status` を配列として使用します: `?in_status[]=ONGOING&in_status[]=COMPLETED`
-   **レスポンスのメタデータ**: レスポンスには、ページネーション制御用の `total`（総件数）、`limit`、`page`、`pages` が含まれます。
-   **Populates**: `populates[]` を使うと、関連オブジェクトをレスポンスに含められるため、追加の API 呼び出しを減らせます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/app-registrations
```

- クエリパラメータ: `page`、`limit`、`wherestatus`、`whereproject`、`whereprojectFlow`、`instatus`、`populates[]`
