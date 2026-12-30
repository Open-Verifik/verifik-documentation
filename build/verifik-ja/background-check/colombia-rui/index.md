# コロンビア — RUI 分類

> GET /v2/co/rui で DNP Ventanilla Social の Registro Universal de Ingresos（RUI）分類を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-rui/

### Endpoint

**GET** `https://api.verifik.co/v2/co/rui`

このエンドポイントは GET（クエリパラメータ）を使用します。同じフィールドを本文に入れた POST も受け付けます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、TI、PPT、PEP、RC のいずれか。 |
| `documentNumber` | `string` | Yes | — | スペースや記号を含まない書類番号（5～15 文字）。 Example: `10000001`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "codMpio": "11001",
    "departamento": "BOGOTA D.C.",
    "documentNumber": "10000001",
    "documentType": "CC",
    "edad": "26",
    "grupRui": "A",
    "grupoIngresos": "Solo ingreso estimado",
    "municipio": "BOGOTA",
    "nivelRui": "A01",
    "nombre": "MARIA ELENA LOPEZ GARCIA",
    "sexo": "Femenino"
  },
  "signature": {
    "dateTime": "August 10, 2026 8:00 PM",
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of [CC, CE, TI, PPT, PEP, RC]"
}
```

Verifik は、**`documentType`** と **`documentNumber`** を使い、**DNP Ventanilla Social** 経由で **Registro Universal de Ingresos（RUI）** を照会します。

> **INFO: SISBEN の後継**
この製品は、提供を終了した SISBEN 照会（`GET /v2/co/sisben`）に代わるものです。Ventanilla Social の現在の所得グループ分類を取得するには、**`GET /v2/co/rui`** を使用してください。

## この API が返す内容

- **`grupoIngresos`** — ソースから返された場合の所得グループの説明
- **`grupRui`** / **`nivelRui`** — RUI のグループ文字と分類レベル（例: `A` / `A01`）
- **所在地** — `municipio`、`departamento`、`codMpio`
- **個人フィールド** — 存在する場合は `nombre`、`sexo`、`edad`
- 書類の識別情報（`documentType`、`documentNumber`）と**署名付き**の Verifik レスポンス

## 注意事項

- **サンドボックス**: 書類番号 **`10000001`–`10000010`**（および標準のサンドボックス用エラーフィクスチャ）を使うと、実際のソースを呼び出さずに分類レスポンスを試せます。
- レスポンスは**機微な個人データ**として扱い、コロンビアのプライバシー規則を遵守してください。
- フィールドの有無はソースの可用性によって変わることがあります。任意の個人／所在地フィールドは、常に null を考慮して処理してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/rui
```

- クエリパラメータ: `documentType`、`documentNumber`
