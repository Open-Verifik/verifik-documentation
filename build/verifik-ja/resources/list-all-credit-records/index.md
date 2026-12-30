# すべてのクレジットレコードを一覧表示する

> すべてのクレジットレコードの一覧を取得します。フィルタリングとページ分割も利用できます
> Canonical docs: https://docs.verifik.co/verifik-ja/resources/list-all-credit-records/

### Endpoint

**GET** `https://api.verifik.co/v2/credits`

Verifik システム内のクレジットレコードの一覧を取得します。このエンドポイントはクレジットオブジェクトの配列を返し、各オブジェクトには取引、残高、関連するクライアントアカウントの詳細情報が含まれます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `page` | `Number` | No | — | ページ分割で取得するページ番号を指定します。1 から始まります。 |
| `perPage` | `Number` | No | — | ページ分割での 1 ページあたりの件数を定義します。 Example: `20`. |
| `populates[]` | `String` | No | — | 指定したフィールドを展開し、識別子の参照を完全なオブジェクトに変換します。使用できる値: client、superAdmin Values: `client`, `superAdmin`. |
| `wherestatus` | `String` | No | — | ステータスで絞り込む where 条件。使用できる値: approved、pending、failed、postPaid Values: `approved`, `pending`, `failed`, `postPaid`. |
| `wherecategory` | `String` | No | — | カテゴリで絞り込む where 条件。使用できる値: purchase、usage Values: `purchase`, `usage`. |

### Example Query

```json
{
  "page": 1,
  "perPage": 20,
  "populates[]": [
    "client"
  ],
  "where_status": "approved",
  "where_category": "purchase"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": [
    {
      "_id": "credit_123456789",
      "amount": 1000,
      "status": "approved",
      "category": "purchase",
      "client": {
        "_id": "client_123456789",
        "name": "Example Client",
        "email": "client@example.com"
      },
      "description": "Credit purchase for API usage",
      "transactionId": "txn_123456789",
      "paymentMethod": "credit_card",
      "currency": "USD",
      "exchangeRate": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "page": 1,
    "perPage": 20,
    "total": 1,
    "pages": 1
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Invalid query parameters",
  "code": "INVALID_PARAMETERS"
}
```

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/credits
```

- クエリパラメータ: `page`、`perPage`、`populates[]`、`wherestatus`、`wherecategory`
