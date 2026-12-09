# コロンビア — 婚姻民事登記（SCCRC）

> GET /v2/co/registraduria/matrimonio（Registraduría SCCRC）で書類・氏名・シリアルによりコロンビアの婚姻民事登記記録を検索します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/colombia-registraduria-matrimonio/

### Endpoint

**GET** `https://api.verifik.co/v2/co/registraduria/matrimonio`

婚姻登記 の検索にこのエンドポイントを使用します。同じ連携は JSON ボディの POST でも利用できます。GET は下記の クエリパラメーター を使用します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Conditional | — | NUIP/CC; sexo が必要 Example: `10000001`. |
| `sexo` | `string` | Conditional | — | 書類または氏名検索で必須（MASCULINO / FEMENINO） |
| `serial` | `string` | Conditional | — | 婚姻登記シリアル Example: `0042012345`. |
| `primerNombre` | `string` | Conditional | — | 第一名（氏名モード） Example: `JUAN`. |
| `primerApellido` | `string` | Conditional | — | 第一姓（氏名モード） Example: `PEREZ`. |
| `fecha` | `string` | Conditional | — | 婚姻日 DD/MM/YYYY（氏名モード） Example: `20/06/2015`. |
| `segundoNombre` | `string` | No | — | 第二名 Example: `CARLOS`. |
| `segundoApellido` | `string` | No | — | 第二姓 Example: `GOMEZ`. |

### Example Query

```json
{
  "documentNumber": "10000001",
  "sexo": "MASCULINO",
  "serial": "0042012345",
  "primerNombre": "JUAN",
  "primerApellido": "PEREZ",
  "fecha": "20/06/2015",
  "segundoNombre": "CARLOS",
  "segundoApellido": "GOMEZ"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "10000001",
    "firstName": "JUAN CARLOS",
    "lastName": "PEREZ GOMEZ",
    "fullName": "JUAN CARLOS PEREZ GOMEZ",
    "arrayName": [
      "JUAN",
      "CARLOS",
      "PEREZ",
      "GOMEZ"
    ],
    "sexo": "MASCULINO",
    "serial": "0042012345",
    "oficina": "NOTARIA UNICA - BOGOTA D.C.",
    "fecha": "20/06/2015",
    "recordType": "REGISTRO CIVIL DE MATRIMONIO"
  },
  "signature": {
    "dateTime": "July 20, 2026 12:00 PM",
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
  "message": "Provide serial, or documentNumber+sexo, or name fields with sexo and fecha"
}
```

**Registraduría Nacional del Estado Civil**（**SCCRC**）の **婚姻民事登記簿**（*registro civil de matrimonio*）を照会します。

検索モードは **いずれか 1 つ** を指定してください。

1. **`documentNumber` + `sexo`** — 書類検索（単一レコード）
2. **`primerNombre` + `primerApellido` + `sexo` + `fecha`** — 氏名検索（**`matches`** を返す場合あり）
3. **`serial`** — シリアル検索（単一レコード）

## この API が返す内容

- 単一レコード **または** **`matches`** 配列（氏名モード）
- **`documentNumber`**, **`documentType`**, 氏名, **`sexo`**, **`serial`**
- 利用可能な場合 **`oficina`** / **`expeditionPlace`**, **`fecha`**
- **`recordType`** — `REGISTRO CIVIL DE MATRIMONIO`
- **署名付き** Verifik レスポンスラッパー

## 機能

- 3 つの検索モード: **書類**、**氏名**、または **シリアル**
- 氏名モードは **`matches`** を返す場合あり; 書類/シリアルは単一オブジェクトを返す
- **GET** と **POST** は同一ハンドラーを共有

## ユースケース

- KYC / コンプライアンス向けに **婚姻登記** ヒットを確認
- 既知書類に紐づく婚姻シリアルを解決
- 伝記データのみの氏名ベース・スクリーニング

### Notes

- 検索モードは **正確に 1 つ** のみ指定してください（シリアルを書類/氏名フィールドと混在させないでください）。
- **サンドボックス:** 文書番号 **`10000001`–`10000010`**; 氏名モードは [氏名検索](/verifik-ja/identity-validation/colombia/colombian-citizen-by-name) と同じサンドボックスプロファイルに従います。
- ソースの一時的な可用性の問題は **409**（`Endpoint_out_of_service`）として現れることがあります。
- 関連: [書類による市民検索](/identity-validation/colombia/colombian-citizen)、[氏名による市民検索](/verifik-ja/identity-validation/colombia/colombian-citizen-by-name)、[シリアルによる民事登記検索](/verifik-ja/identity/colombia-registraduria-serial)、[Registraduría 証明書](/verifik-ja/identity/colombia-registraduria-certificate)。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/registraduria/matrimonio
```

- Query params: `documentNumber`, `sexo`, `serial`, `primerNombre`, `primerApellido`, `fecha`, `segundoNombre`, `segundoApellido`
