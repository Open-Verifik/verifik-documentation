# コロンビア — RETHUS（医療従事者の登録簿）

> GET /v2/co/cedula/rethus で、コロンビアの RETHUS 登録簿から医療分野の人材データを照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/colombia-rethus/

### Endpoint

**GET** `https://api.verifik.co/v2/co/cedula/rethus`

同じフィールドを POST の JSON 本文でも送信できます。GET では以下のクエリパラメータを使用します。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC、CE、PPT のいずれか。 |
| `documentNumber` | `string` | Yes | — | スペースや記号を含まない書類番号（長さ 5～15）。 Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "documentType": "CC",
    "documentNumber": "123456789",
    "firstName": "MARIA",
    "lastName": "GOMEZ LOPEZ",
    "fullName": "MARIA GOMEZ LOPEZ",
    "rethus": {
      "status": "ACTIVO EN RETHUS",
      "academic": [
        {
          "type": "Pregrado",
          "originDegree": "Nacional",
          "profession": "MÉDICO GENERAL",
          "startDate": "01/01/2010",
          "administrativeAct": "…",
          "entity": "…"
        }
      ],
      "dataSSO": [
        {
          "typeBenefit": "…",
          "typePlaceBenefit": "…",
          "placeBenefit": "…",
          "startDate": "…",
          "endDate": "…",
          "modalityBenefit": "…",
          "programBenefit": "…",
          "entity": "…"
        }
      ]
    }
  },
  "signature": {
    "dateTime": "January 16, 2024 3:44 PM",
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
  "message": "documentType must be one of [CC, CE, PPT]"
}
```

Verifik は、**`documentType`** と **`documentNumber`** を使って **RETHUS**（*Registro Único Nacional de Talento Humano en Salud*）で本人確認を行います。まずコロンビア国民の照会で本人を特定し、次に RETHUS で**登録ステータス**、**学歴**資格、ソースが返す場合は**社会保障・給付（SSO）**の行を照会します。

RETHUS データの利用が許可されている**資格確認**、**コンプライアンス**、**人材**のチェックに使用します。

## この API が返す内容

- 国民照会の一致結果から得られる**本人情報**フィールド（氏名の各要素、書類の種類・番号）
- **`rethus.status`** — RETHUS の結果一覧に表示される登録ステータスのテキスト
- **`rethus.academic`** — 学歴・職歴の行の配列（種類、学位の取得元、職業、日付、機関など。存在する場合）
- **`rethus.dataSSO`** — 給付 / 形態 / 機関の行（存在する場合）
- **署名付き**の Verifik レスポンス

## 機能

- 検証で受け付ける**書類の種類**: **CC**、**CE**、**PPT**
- **発行日は不要**（他の一部のコロンビア向けエンドポイントとは異なります）
- **GET** と **POST** は同じハンドラーを使用します

## ユースケース

- **病院**や**クリニック**での資格確認
- 医療専門職に関する**規制**および**保険**のチェック

### 注意事項

- RETHUS は、国民照会で一致した**後に**照会されます。前段で本人を特定できない場合、**404** やその他のエラーになることがあります。
- ポータルが行を返さない場合、**`rethus.academic`** と **`rethus.dataSSO`** は**空の配列**になることがあります。
- CAPTCHA やソースの障害は、処理方法によって **5xx** や **`Endpoint_out_of_service`** 形式のエラーとして返されることがあります。
- レスポンスは**機微な個人データ**として扱い、コロンビアの健康情報に関するプライバシー規則を遵守してください。

プレーンテキスト Markdown リファレンス

### エンドポイント

```
GET https://api.verifik.co/v2/co/cedula/rethus
```

- クエリパラメータ: `documentType`、`documentNumber`
