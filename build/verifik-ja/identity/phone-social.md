# グローバル - 電話番号によるオンラインサービス照会

> GET または POST /v2/look-ups/phone-social で、世界中の電話番号のオンラインでの利用状況（番号が登録されているオンラインサービス）を取得します。成功した照会ごとの固定価格です。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/phone-social/

### Endpoint

**GET** `https://api.verifik.co/v2/look-ups/phone-social`

Phone Social サービスは、世界中の電話番号が登録されているオンラインサービス（メッセージング、SNS、EC など）を返します。所有者の氏名、性別、住所、回線情報は返しません。countryCode（数字の国番号）と phone（国番号を除く国内番号）を GET（クエリ）または POST（JSON 本文）で送信してください。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `countryCode` | `string` | Yes | — | ISO2 ではなく数字の国番号。例: コロンビアは 57、米国は 1。 |
| `phone` | `string` | Yes | — | 照会する回線の国内番号。国番号、スペース、記号は含めません。 Example: `3006094511`. |

### Example Query

```json
{
  "countryCode": "57",
  "phone": "3006094511"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "countryCode": "57",
    "internetAddresses": [
      {
        "caption": null,
        "id": "whatsapp",
        "service": "whatsapp",
        "type": "internet"
      },
      {
        "caption": null,
        "id": "amazon",
        "service": "amazon",
        "type": "internet"
      }
    ],
    "phone": "3006094511",
    "phones": [
      {
        "countryCode": "CO",
        "dialingCode": 57,
        "e164Format": "+573006094511",
        "nationalFormat": "3006094511"
      }
    ],
    "registeredServicesCount": 2
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (Missing Parameters)

```json
{
  "code": "MissingParameter",
  "message": "countryCode|phone is missing"
}
```

#### 409 (Upstream Unavailable)

```json
{
  "code": "Conflict",
  "message": "Endpoint out of service."
}
```

## API リファレンス

#### 料金

**成功した照会ごとの固定価格** — [Phone Lookup](/verifik-ja/identity/phone-lookup) の**オンラインでの利用状況**コンポーネントと同額です。このデータだけが必要で、呼び出しごとのコストを予測しやすくしたい場合に使用してください。**404**（該当なし）は課金されません。

[電話番号の照会](/verifik-ja/identity/phone-lookup)（`/v2/look-ups/phone`）は、身元、回線情報、オンライン上の存在をまとめて返し、**動的料金**（返された要素ごとの課金）が適用されます。単一要素のエンドポイントは次のとおりです。

| エンドポイント | 返される内容 | 料金 |
| --- | --- | --- |
| [`/v2/look-ups/id-enrichment`](/verifik-ja/identity/phone-identity-enrichment) | 所有者の身元: `name`、`gender`、`addresses` | 固定 |
| [`/v2/look-ups/phone-basic`](/verifik-ja/identity/phone-basic) | 回線情報: 通信事業者、回線種別、利用状況、番号ポータビリティ | 固定 |
| [`/v2/look-ups/phone-social`](/verifik-ja/identity/phone-social) | オンライン上の利用状況: 登録済みのオンラインサービス | 固定 |
| [`/v2/look-ups/phone`](/verifik-ja/identity/phone-lookup) | 上記すべて（取得できる場合） | 動的（返された要素の合計） |

プランごとの料金はダッシュボードの料金ページに記載されています。

### 注意事項

- **GET** と **POST** の両方に対応しています。POST では同じフィールドを JSON 本文で受け付けます。
- `countryCode` は `CO` のような ISO2 国コードではなく、**数字の国番号**（例: `57`）です。
- `phone` には**国内番号のみ**を送信し、国番号を重ねて付けないでください。
- 登録されたオンラインサービスがない番号は **404** を返し、課金されません。
- 成功した照会ごとに**固定料金**です。**404** は該当なしを意味し、**課金されません**。
- リクエストは 55 秒以内に応答します。時間がかかりすぎた場合は `Endpoint timed out, try again later.` とともに **409** を返し、課金されません。
- このエンドポイントは、呼び出し元が端末の所有者であることを**証明しません**。OTP による確認には[電話番号の検証](/verifik-ja/resources/phone-validations)を使用してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/look-ups/phone-social
```

- クエリパラメータ: `countryCode`、`phone`
