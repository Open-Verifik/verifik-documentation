# ライブネス検出

> 顔が実物か、静止画像・動画によるものかを検出します
> Canonical docs: https://docs.verifik.co/verifik-ja/biometrics/liveness/

### Endpoint

**POST** `https://api.verifik.co/v2/face-recognition/liveness`

送信された顔画像が実在の人物によるものか、なりすまし（印刷写真、画面の再撮影、動画の再生、3D マスク）かを検出します。1 枚の画像のライブネススコアと、liveness_min_score に基づく合否結果を返します。

- iBeta レベル 2 認定
- ISO 30107 レベル 1・2 PAD
- 1 枚の画像によるパッシブチェック

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Body Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `os` | `string` | Yes | — | キャプチャ元。推奨値: `DESKTOP`、`IOS`、`ANDROID`。 Values: `DESKTOP`, `IOS`, `ANDROID`. |
| `image` | `string` | Yes | — | Base64 image data (data URI or raw base64). If an `https` URL is provided, it will be downloaded and converted internally. Example: `<base64 or https url>`. |
| `collection_id` | `string` | No | — | ライブネスの試行に関連付ける任意のコレクション ID（認証済みクライアントに対して検証されます）。 |
| `liveness_min_score` | `number` | No | `0.6` | 合否のしきい値。合格は `liveness_score > min_score` で判定されます。 Example: `0.6`. |

### Example Request Body

```json
{
  "os": "DESKTOP",
  "image": "<base64 or https url>",
  "liveness_min_score": 0.6
}
```

### Sample Responses

#### 200 OK

liveness_min_score を上回るスコアで、実在の顔が検出されました。

```json
{
  "id": "JQ4RM",
  "data": {
    "passed": true,
    "min_score": 0.6,
    "liveness_score": 0.98
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "January 16, 2024 3:44 PM"
  }
}
```

#### 401 Unauthorized

Authorization の Bearer トークンがないか、無効です。

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
}
```

#### 403 Forbidden

有効期限切れの Bearer トークン。

```json
{
  "message": "token_expired",
  "code": "FORBIDDEN"
}
```

#### 409 MissingParameter

リクエスト本文に必須パラメータがありません。

```json
{
  "message": "\"os\" is required",
  "code": "MissingParameter"
}
```

#### 500 Error

予期しないサーバーエラーです。

```json
{
  "message": "internal_error",
  "code": "ERROR"
}
```

スコアに特化したエンドポイントは、[`POST /v2/face-recognition/liveness-score`](/verifik-ja/biometrics/liveness-score) をご覧ください。

> **TIP: 身分証のなりすまし対策をお探しですか？**
このエンドポイントは**顔のライブネス**（実在の人物か、なりすましのセルフィーか）を検証します。**身分証の画像**が、画面の再撮影、印刷コピー、顔写真の差し替え、デジタル編集ではなく、本物の物理カードであることを検証するには、[書類ライブネス](/verifik-ja/resources/document-liveness)をご覧ください。

## 提示型攻撃の検知（PAD）

Verifik の顔ライブネスは、プレゼンテーション攻撃検知（PAD）を備えた独自の生体認証技術を使用しています。**iBeta Level 2 認証済み**で、**ISO 30107 Level 1 および Level 2** に準拠しています。1 枚の画像によるライブネスチェックで、**印刷写真、動画の再生、3D マスク**などの一般的ななりすまし手法を検出できるように設計されています。

## 画像の要件

ライブネスでは、使用できないフレームはスコア算出前に却下されるため、撮影品質が合格率を左右します。フレームには、全体が見えている顔が 1 つだけ含まれている必要があります。顔枠は `224x224` ピクセル以上、画像の端からの余白は 25 ピクセル以上、瞳孔間は 80 ピクセル以上、ピッチまたはヨーは ±30 度以内でなければなりません。サングラスと魚眼レンズには対応していません。

すべてのルール、却下理由コード、各コードについてユーザーに表示する案内は、[顔画像の要件](/verifik-ja/biometrics/face-image-requirements)をご覧ください。

## 注意事項

- `Authorization: Bearer <token>` が含まれていることを確認してください。ない場合は `401`/`403` が返されます。
- `image` には base64 または `https` の URL を指定できます。URL の場合はサービス側で取得して変換します。
- 合否は `liveness_score > min_score` で判定されます（`min_score` のデフォルトは `0.6` で、`liveness_min_score` で設定できます）。
- 任意の `collection_id` は、認証されたクライアントに対して検証されます。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
POST https://api.verifik.co/v2/face-recognition/liveness
```

- ヘッダー: `Content-Type: application/json`、`Authorization: Bearer <token>`
- 必須パラメータ: `os`（`DESKTOP` | `IOS` | `ANDROID`）、`image`（base64 または https URL）。
- 任意パラメータ: `collection_id`（string）、`liveness_min_score`（number、デフォルト `0.6`）。
