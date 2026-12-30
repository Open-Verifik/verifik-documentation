# メキシコ — INE 検証

> CIC、OCR、または clave de elector を使い、メキシコ有権者証（INE）を選挙人名簿に対して検証します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/mexico-ine/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/ine`

Submit an INE identifier to obtain electoral status, validity, emission metadata, and related registry fields when the credential is recognized. The INE nominal list validation can take around 50 seconds, so set the client request timeout to at least 60 seconds.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Allowed value: INE. Values: `INE`. |
| `documentNumber` | `string` | Yes | — | CIC (cic, 9 digits), OCR (ocr, 13 digits), or clave de elector (elector_key, 18 alphanumeric uppercase). Example: `187639699`. |
| `citizenIdentifier` | `string` | No | — | Citizen identifier (citizen_identifier, 9 digits) from the back of the card. Needed for models E–H with CIC. Example: `031206745`. |
| `emissionNumber` | `string` | No | — | Emission number (emission_number, 1–2 digits). Needed for model C. |
| `model` | `string` | No | — | Optional card model hint: C, D, E, F, G, or H. |

### Example Query

```json
{
  "documentType": "INE",
  "documentNumber": "187639699",
  "citizenIdentifier": "031206745",
  "emissionNumber": "1",
  "model": "E"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "cic": "187639699",
    "documentNumber": "187639699",
    "documentType": "INE",
    "electorKey": "CSFTGV76061131H400",
    "emissionNumber": "1",
    "emissionYear": "2018",
    "federalDistrict": "04",
    "identifierType": "cic",
    "localDistrict": "03",
    "message": "Vigente como medio de identificacion y puede votar",
    "messageCode": "3",
    "ocr": "0276031206745",
    "registrationYear": "2010",
    "status": "OK",
    "validity": "31 de diciembre de 2030"
  },
  "signature": {
    "dateTime": "July 14, 2026 10:00 AM",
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
  "message": "missing documentNumber\n"
}
```

#### 409 - Timeout

```json
{
  "code": "Conflict",
  "message": "Endpoint timed out, try again later."
}
```

メキシコの **INE**（*Credencial para Votar*）を選挙人名簿に対して検証します。`documentType=INE` と `documentNumber` の主識別子を送信してください。API は値が **CIC**（`cic`、9桁）、**OCR**（`ocr`、13桁）、または **clave de elector**（`elector_key`、英数字大文字 18 文字）かを自動判定します。

任意フィールドは INE 名簿（lista nominal）検証で使うカードモデルの組み合わせに対応します:

- **`citizenIdentifier`**（`citizen_identifier`、9桁） — モデル **E, F, G, H** で CIC と併用が必要
- **`emissionNumber`**（`emission_number`、1–2桁） — モデル **C** で OCR と clave de elector と併用が必要
- **`model`** — 正しい組み合わせを選ぶ任意ヒント（`C`–`H`）

**CURP** の氏名照会は **[メキシコ市民（CURP）](/verifik-ja/identity/mexico)**（`v2/mx/curp`）を使用してください。画像から項目を抽出するには **[メキシコ — INE OCR](/verifik-ja/identity/mexico-ine-ocr)**（`v2/mx/ine/ocr`）を使用してください。

## API リファレンス

### 備考

- `documentType` は `INE` を指定してください。
- `documentNumber` は、CIC（`cic`、9 桁）、OCR（`ocr`、13 桁）、clave de elector（`elector_key`、大文字英数字 18 文字）を自動判別します。
- `citizenIdentifier`（`citizen_identifier`）は 9 桁、`emissionNumber`（`emission_number`）は 1～2 桁です。無効な形式は課金前に拒否されます。
- モデル E～H では通常、CIC とともに `citizenIdentifier` が必要です。モデル C では、OCR と clave de elector に加えて `emissionNumber` が必要です。
- INE 選挙人名簿の検証には 50 秒ほどかかることがあります。クライアントのリクエストタイムアウトは 60 秒以上に設定してください。
- **4xx** と **5xx** のレスポンスは課金されません。選挙人判定が否定的な場合も含め、成功した **200** のみ課金されます。
- Negative electoral verdicts (for example not vigente) still return HTTP **200** with `status` and `message` reflecting the registry result.
- 照会が時間内に完了しない場合やサービスが一時的に利用できない場合、API は再試行可能な **409** とメッセージ `Endpoint timed out, try again later.` を返します。後で再試行しても安全で、二重に課金されることはありません。
- サンドボックスのテストデータ: `187639699`、`0276031206745`、`CSFTGV76061131H400`。書類番号 `900404019` は **404** を返します。
- Related: [Mexican Citizen (CURP)](/verifik-ja/identity/mexico), [Mexico — INE OCR](/verifik-ja/identity/mexico-ine-ocr).

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/mx/ine
```

- Query params: `documentType`, `documentNumber`, `citizenIdentifier`, `emissionNumber`, `model`
