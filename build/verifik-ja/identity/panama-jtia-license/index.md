# パナマ — 工学・建築の免許（JTIA）

> 市民証、免許、または氏名で JTIA の工学・建築・技術免許を確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/panama-jtia-license/

### Endpoint

**GET** `https://api.verifik.co/v2/pa/professional/jtia`

一致には正規化された市民証、氏名、免許、状態があります。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | パナマの市民証。cedula でも受けます。API が正規化します（例: 8-224-2444）。 |
| `licenseNumber` | `string` | Conditional | — | 適格または免許。別名 idoneidad。 Example: `JTIA-100`. |
| `fullName` | `string` | Conditional | — | 氏名 3–160文字。これだけで足ります。 Example: `ANA RUIZ`. |

### Example Query

```json
{
  "documentNumber": "8-224-2444",
  "licenseNumber": "JTIA-100",
  "fullName": "ANA RUIZ"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "documentNumber": "8-0224-02444",
    "fullName": "ANA RUIZ",
    "licenseNumber": "JTIA-100",
    "status": "IDONEO"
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
  "message": "One of cedula/documentNumber, idoneidad/licenseNumber, or fullName must be provided."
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

**JTIA 免許**照会は技術者、建築家、技能者の適格を読みます。`documentNumber`（または `cedula`）、`licenseNumber`（または `idoneidad`）、`fullName` のいずれかを送ります。正規化できない市民証は 409 です。評議会に行が無いと 404 `NotFound` です。

## 応答に含まれる項目

- 正規化された市民証
- `licenseNumber` と `fullName`
- `status`

## 用途

- 建築許可の前に技術者を確認します。
- 免許番号が無ければ市民証で検索します。
- 契約しか無ければ氏名で検索します。

---

## API リファレンス

### 注意

- 市民証、免許、または氏名を送ります。
- 形が不正な市民証は 409 です。
- JTIA の行が無いと 404 `NotFound` です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `documentNumber: "8-224-2444"` | 正規化された市民証と免許のある 200。 |
| 必須値が無い | Omit cédula, license, and name | 409 MissingParameter。 |
| 不明な値 | `documentNumber: "1-1-1"` | 市民証を正規化できなければ 409、JTIA に行が無ければ 404。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pa/professional/jtia
```

- Query params: `documentNumber`, `licenseNumber`, `fullName`
