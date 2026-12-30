# トークン（JWT）を更新する

> アクセストークンを更新して有効期間を延長します。このメソッドは、他のログインエンドポイントで生成された、有効期間 30 日のアクセストークンを更新します。
> Canonical docs: https://docs.verifik.co/verifik-ja/authentication/renew-your-token-jwt/

### Endpoint

**GET** `https://api.verifik.co/v2/auth/session`

有効な Verifik JWT アクセストークンの有効期間を、30 日の期限が切れる前に延長します。現在有効なトークンを Authorization ヘッダーで渡し、origin=refresh と、任意で月単位の expiresIn を指定します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `origin` | `string` | No | — | トークンに対して行う操作を指定します。この場合の操作は "refresh" です。 |
| `expiresIn` | `number` | No | — | 1 から任意の数まで指定できます。1 単位が 1 か月を表します（1: 1 か月、2: 2 か月、100: 100 か月）。 Example: `120`. |

### Example Query

```json
{
  "origin": "refresh",
  "expiresIn": 120
}
```

### Sample Responses

#### 200

```json
{
  "accessToken": "eyJhbGcpXVCJ9.eyJjbGllbnR...JZCIYiUzNjEaIWxYShWeBaRs",
  "tokenType": "bearer"
}
```

#### 401

```json
{
  "code": "Unauthorized",
  "message": "Invalid or expired token.",
  "signature": {
    "dateTime": "August 31, 2022 3:24 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing Authorization header"
}
```

### 機能

-   **トークンの更新**: アクセストークンを更新して有効期間を延長
-   **30 日間有効**: 延長したトークンは 30 日間有効
-   **簡単な手順**: 必要なのは既存の有効なトークンだけ
-   **構造化されたレスポンス**: 連携しやすい整理されたデータ形式
-   **複数のプログラミング言語**: JavaScript、Python、PHP、Swift に対応
-   **エラー処理**: さまざまなケースに対応した詳細なエラーレスポンス

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/auth/session
```

- クエリパラメータ: `origin`、`expiresIn`
