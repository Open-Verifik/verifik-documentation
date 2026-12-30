# スペイン — 納税者番号の検証（NIF / NIE / CIF）

> スペインの納税者識別コード（NIF、NIE、CIF）を、暗号学的チェックサム検証、事業体の種類の判別、VIES 登録状況とともに検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/spain-tax-id-validation/

### Endpoint

**GET** `https://api.verifik.co/v2/es/tax-id/validate`

スペインの納税者識別子を、公式の暗号学的な検証式と税務当局の公式データベースで検証します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | 検証するスペインの納税者識別子（例: A28015865、12345678Z、Y1234567X）。 |
| `documentType` | `string` | No | — | 書類区分の明示的な指定（NIF、NIE、CIF）。省略した場合は、構文から種類を自動的に推定します。 |

### Example Query

```json
{
  "documentNumber": "A28015865",
  "documentType": "CIF"
}
```

### Sample Responses

#### 200 (Valid Corporate CIF)

```json
{
  "data": {
    "valid": true,
    "documentNumber": "A28015865",
    "documentType": "CIF",
    "category": "CORPORATION_CIF",
    "entityTypeDescription": "Sociedad Anónima",
    "province": "Madrid",
    "viesRegistered": true,
    "businessName": "TELEFONICA SA"
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 (Invalid Checksum)

```json
{
  "data": {
    "valid": false,
    "documentNumber": "A28015869",
    "documentType": "CIF",
    "category": "INVALID_CHECKSUM",
    "entityTypeDescription": null,
    "province": null,
    "viesRegistered": false,
    "businessName": null
  },
  "signature": {
    "dateTime": "October 31, 2026 12:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 400 (Bad Request)

```json
{
  "code": "MissingParameter",
  "message": "documentNumber is required."
}
```

#### 500 (Internal Server Error)

```json
{
  "code": "InternalServerError",
  "message": "The official tax authority service is temporarily unavailable. Please retry shortly."
}
```

**スペイン納税者番号検証 API** は、スペインの納税者識別コードを認証し、国民（*NIF*）、外国人居住者（*NIE*）、法人（*CIF*）を確認します。

このサービスは、公式のチェックディジットアルゴリズム（個人の NIF/NIE にはモジュロ 23 の検査文字、法人の CIF にはモジュロ 11 のチェックサム）を評価し、法的形態と設立県を分類し、欧州の VIES データベースで登録状況を照合します。

---

## API リファレンス

### 注意事項

- **CIF の事業体の種類:** 先頭の文字は法的形態を示します（`A`: Sociedad Anónima、`B`: Sociedad de Responsabilidad Limitada、`C`: Sociedad Colectiva、`G`: Asociaciones など）。
- **県の判定:** 数字ブロックの最初の 2 桁は、設立地の県支局を示します（例: `28` はマドリード、`08` はバルセロナ）。
- **VIES 登録:** `viesRegistered` フラグは、その事業体が税務当局に EU 域内 VAT 事業者として有効に登録されているかどうかを示します。

---

## サンドボックスでのテスト

サンドボックスモードで次のテスト用パラメータを使うと、本番クレジットを消費せずに各レスポンスを再現できます。

| シナリオ | 渡すパラメータ | 想定される HTTP ステータスと結果 |
| :--- | :--- | :--- |
| **有効な法人 CIF（Sociedad Anónima）** | `documentNumber: "A28015865"` | `200 OK` — `valid: true`, `documentType: "CIF"`, `entityTypeDescription: "Sociedad Anónima"`, `province: "Madrid"`, `businessName: "TELEFONICA SA"` |
| **有効な個人の DNI / NIF** | `documentNumber: "12345678Z"` | `200 OK` — `valid: true`, `documentType: "NIF"`, `category: "INDIVIDUAL_DNI"` |
| **無効なチェックディジット** | `documentNumber: "A28015860"` | `200 OK` — `valid: false`, `expectedCheckCharacter: "5"` |
| **見つかりません** | `documentNumber: "999999999"` | `404 Not Found` — `code: "NotFound"` |
| **パラメータ不足** | `documentNumber` を省略 | `409 Conflict` — `code: "MissingParameter"` |

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/es/tax-id/validate
```

- クエリパラメータ: `documentNumber`、`documentType`
