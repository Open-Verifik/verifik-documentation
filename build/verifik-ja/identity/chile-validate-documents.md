# チリ — 身分証明書の検証

> チリの RUN または RUT と文書のシリアル番号を、戸籍または税務の検証フローに対して照会します。物理的な ID チェック向けに有効性ステータスを返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/chile-validate-documents/

### Endpoint

**GET** `https://api.verifik.co/v2/cl/validate/documents`

RUN または RUT、文書番号、印字シリアル を送信し、戸籍または税務の検証ソースから 有効性ステータス を取得します。番号だけでなく物理 ID を確認する必要がある場合に使用します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | RUN（戸籍カードのフロー）または RUT（税務向けフロー）。 |
| `documentNumber` | `string` | Yes | — | 識別子。統合ガイドラインに従い、スペースなしで指定します。 Example: `18562530-3`. |
| `serialNumber` | `string` | Yes | — | 文書に印字されたシリアル。下層の検証ソースで必須となります。 Example: `A123456789`. |

### Example Query

```json
{
  "documentType": "RUN",
  "documentNumber": "18562530-3",
  "serialNumber": "A123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "RUN",
    "documentNumber": "18.562.530-3",
    "serialNumber": "A123456789",
    "status": "Vigente"
  },
  "signature": {
    "dateTime": "April 9, 2026 4:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CLVAL1"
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
  "message": "documentType must be one of: [RUT, RUN]"
}
```

本エンドポイントは、識別子に加えて、物理 ID に印字された **シリアル番号** を用いて、チリの **RUN** または **RUT** に対する **文書の有効性** を確認します。番号が存在することだけでなく、**カード自体が有効** であることを確認する必要がある場合（例: **高保証 KYC** や、単なる cedula 照会を超えた **コンプライアンス** 手続き）に使用します。

シリアル番号なしで戸籍登録に対する氏名のみの照会を行う場合は、**[チリの本人確認](/identity/chile)**（`v2/cl/cedula`）を使用してください。

## API リファレンス

### 注意事項

- 正確な `status` の文字列は上流の登記の表現に依存します。**有効性インジケーター** として扱い、法的助言の代替とはしないでください。
- 物理文書から **`serialNumber`** を取得してください。これがない場合、戸籍 **Registro Civil** フローでの検証は完了できません。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/cl/validate/documents
```

- Query params: `documentType`, `documentNumber`, `serialNumber`
