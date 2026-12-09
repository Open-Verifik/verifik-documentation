# コロンビア — 警察記録照会

> GET または POST /v2/co/policia/consultar でコロンビアの警察記録を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/colombia-police-record-check/

### Endpoint

**GET** `https://api.verifik.co/v2/co/policia/consultar`

コロンビア警察記録照会は、憲法第248条に基づき、司法当局との未決事項があるかを確認します。documentType と documentNumber を GET（クエリ）または POST（JSON 本文）で送信します。成功時の data には documentType、documentNumber、firstName、lastName、fullName、arrayName、details が含まれます。採用、オンボーディング、デューデリジェンスの背景調査に利用できます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | 文書タイプ。許可値: CC、CE、PPT、PA、DP。DP は Documento Diplomático（外交文書）です。PPT は受け付けられ、警察ポータルではパスポートと同様に扱われます。 |
| `documentNumber` | `string` | Yes | — | 照会対象者の文書番号。スペースやドットを含めずに入力してください。 Example: `1032386359`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "1032386359"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "1032386359",
    "firstName": "LILIA MANUELA",
    "lastName": "LESPORT FERNANDEZ",
    "fullName": "LILIA MANUELA LESPORT FERNANDEZ",
    "arrayName": [
      "LILIA",
      "MANUELA",
      "LESPORT",
      "FERNANDEZ"
    ],
    "details": "NO TIENE ASUNTOS PENDIENTES CON LAS AUTORIDADES JUDICIALES de conformidad con lo establecido en el artículo 248 de la Constitución Política de Colombia."
  },
  "signature": {
    "dateTime": "March 13, 2024 10:48 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "7QS69"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 (パラメーター不足)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n. missing documentNumber\n"
}
```

#### 409 (無効な文書タイプ)

```json
{
  "code": "MissingParameter",
  "message": "documentType must be one of: [CC,CE,PPT,PA,DP]"
}
```

#### 409 (上流サービス停止)

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

> **INFO**
対応する **文書タイプ** とそれぞれの必須パラメーターの一覧については、[文書タイプ](/background-check/document-types) ガイドをご参照ください。

## API リファレンス

### 注意事項 (Notes)

- **GET** と **POST** の両方に対応しています。POST は同じフィールドを JSON 本文で送ります。
- 警察ポータルは **apellidos（姓）の後に nombres（名）** を表示します。Verifik は名を先に返します: `firstName` `LILIA MANUELA`、`lastName` `LESPORT FERNANDEZ`、`fullName` `LILIA MANUELA LESPORT FERNANDEZ`、`arrayName` は名の後に姓です。
- 本番の `data.details` は **NO TIENE** / **REGISTRA ASUNTOS** の一文のみです。憲法上の説明文は除去されます。
- サンドボックスは `legend` を含む場合があります。`legend` を本番の保証フィールドとして扱わないでください。
- 許可される `documentType` は **CC**、**CE**、**PPT**、**PA**、**DP**（Documento Diplomático）です。**PPT** は受け付けられ、ポータルではパスポートと同様に扱われます。
- このルートは発行 `date` を必要としません（RNMC は必要です）。
- 上流または captcha の一時障害は **409** と `Endpoint_out_of_service` または `captcha_failed` を返します。
- 未履行の是正措置は [コロンビア — RNMC 是正措置](/verifik-ja/background-check/colombia-police-compliance-corrective-measures)（`GET /v2/co/policia/rnmc`）を使用してください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/co/policia/consultar
```

- Query params: `documentType`, `documentNumber`
