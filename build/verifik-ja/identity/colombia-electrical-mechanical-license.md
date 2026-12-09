# コロンビア — 電気・機械工学の免許

> コロンビアの電気・機械および関連工学の免許を市民証、免許番号、または氏名で確認します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-electrical-mechanical-license/

### Endpoint

**GET** `https://api.verifik.co/v2/co/consejo-profesional`

一致には fullName、licenseNumber、specialty、status、isRegistered、hasSanctions があります。評議会に行が無いと 404 NotFound です。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | コロンビアの身分番号。5文字から15文字。documentType は CC、CE、TI、PEP、PPT です。 Example: `80123456`. |
| `licenseNumber` | `string` | Conditional | — | 専門免許番号。例: AN205-27910。これだけで足ります。 |
| `fullName` | `string` | Conditional | — | 技術者の氏名または姓。3文字から160文字。これだけで足ります。 Example: `ANA PEREZ`. |

### Example Query

```json
{
  "documentNumber": "80123456",
  "licenseNumber": "AN205-27910",
  "fullName": "ANA PEREZ"
}
```

### Sample Responses

#### 200 (レコードあり)

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "80123456",
    "fullName": "ANA MARIA PEREZ",
    "licenseNumber": "AN205-27910",
    "specialty": "INGENIERIA ELECTRICA",
    "status": "VIGENTE",
    "isRegistered": true,
    "hasSanctions": false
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
  "message": "At least one of documentNumber, licenseNumber, or fullName must be provided."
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

**電気・機械工学の免許**照会は Consejo Profesional Nacional de Ingenierías Eléctrica, Mecánica y Profesiones Afines を読みます。`documentNumber`、`licenseNumber`、`fullName` のいずれかを送ります。応答には免許、専門、状態、制裁の有無があります。

## 応答に含まれる項目

- `licenseNumber` と `specialty`
- VIGENTE などの `status`
- `isRegistered` と `hasSanctions`
- 行が複数なら `registrations`

## 用途

- 現場作業の前に電気または機械の技術者を確認します。
- 免許の横の懲戒を読みます。
- 契約の氏名を評議会の行と突き合わせます。

---

## API リファレンス

### 注意

- `documentNumber`、`licenseNumber`、`fullName` の少なくとも一つを送ります。
- 評議会に行が無いときは空の 200 ではなく HTTP 404 です。
- `documentType` は任意です。
- `Authorization` ヘッダーに Bearer JWT を付けます。
- JSON サンプルは項目の形を示します。実呼出しは送った値のレコードを返します。
- キャッシュ迂回フラグは送りません。このページはクライアント向けパラメータだけを説明します。

---

## サンドボックス

| シナリオ | パラメータ | 結果 |
| :--- | :--- | :--- |
| 情報源に記録あり | `documentNumber: "80123456"` | 免許、専門、制裁フラグ付きの 200。 |
| 必須値が無い | Omit every search value | 409 MissingParameter。 |
| 不明な値 | `documentNumber: "000000000"` | 評議会に行が無いと 404 NotFound。 |

401 when the bearer token is missing or rejected.

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/consejo-profesional
```

- Query params: `documentNumber`, `licenseNumber`, `fullName`
