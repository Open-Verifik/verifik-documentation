# コロンビア — 市民証の状態（CC）

> コロンビア市民証の Registraduría 上の有効状態を読みます。番号の有無と生存記録を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-cedula-vigencia/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/vigencia`

成功時の応答には documentType（CC）、documentNumber、exists、isAlive、documentStatus があります。登録に番号が無いと exists は false です。情報源がその点を確定しないとき isAlive は true、false、または null です。現在の有効状態が必要な KYC ファイルで使います。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | コロンビアの市民証番号。5桁から10桁の数字で、空白や記号は付けません。 Example: `1121329661`. |

### Example Query

```json
{
  "documentNumber": "1121329661"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1121329661",
    "exists": true,
    "isAlive": true,
    "documentStatus": "VIGENTE"
  },
  "signature": {
    "dateTime": "November 27, 2026 12:00 PM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409 (パラメータ不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber"
}
```

#### 404 (該当なし)

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 401 (未認証)

```json
{
  "code": "UNAUTHORIZED",
  "message": "Authentication required"
}
```

#### 500 (情報源が利用不可)

```json
{
  "code": "InternalServerError",
  "message": "The official source is temporarily unavailable. Please retry shortly."
}
```

**コロンビア市民証の状態**照会は Registraduría の有効状態を読みます。`documentNumber` を送ります。応答は番号の有無、生存記録、登録機関が公開する状態文言を含みます。より広い本人確認の前に現在の CC 状態が必要なときに使います。

## 応答に含まれる項目

- `documentType` — CC
- `documentNumber` — 送った市民証番号
- `exists` — 登録に番号があるか
- `isAlive` — true、false、または null
- `documentStatus` — 登録機関の有効状態文言

## 用途

- 口座開設の前に CC が登録にあることを確認します。
- KYC で死亡記録と有効な市民証を分けます。
- 文書番号の横に状態文言を保存します。

---

## API リファレンス

### 注意

- `documentNumber` は必須で、5文字から10文字です。
- 登録が生死を確定しない状態を返すと `isAlive` は null になり得ます。
- この経路は有効状態の照会です。完全な市民プロファイルの代わりにはなりません。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `documentNumber: "1121329661"` | 上の項目を含む 200。 |
| 必須値が無い | Omit `documentNumber` | 409 MissingParameter。 |
| 不明な値 | `documentNumber: "0000000000"` | 情報源に記録が無いと 404 NotFound。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/cedula/vigencia
```

- Query params: `documentNumber`
