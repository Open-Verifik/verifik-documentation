# アイルランド不法組織抑圧命令

> アイルランド政府が公開するアイルランド不法組織抑圧命令に対して、人物または組織を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/ireland-unlawful-organisations/

### Endpoint

**GET** `https://api.verifik.co/v2/ireland-unlawful-organisations`

成功レスポンスには data.fullName、原資料が氏名を分ける場合の data.firstName と data.lastName、送信した場合の data.documentNumber、data.foundInIrelandUnlawfulOrganisations、data.details が含まれます。一致時の details には指定名、当局、指定日、原資料がある場合の別名、備考が含まれます。signature には dateTime とメッセージ Certified by Verifik.co が含まれます。foundInIrelandUnlawfulOrganisations が false のとき details は空のオブジェクトです。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `fullName` | `string` | Conditional | — | 個人の法的氏名、または組織の登録名です。documentNumber を送らない場合は必須です。 Example: `SAMPLE DESIGNATED NAME`. |
| `documentNumber` | `string` | Conditional | — | 空白を含まない識別番号または法人登録番号です。fullName を送らない場合は必須です。 Example: `A1234567`. |

### Example Query

```json
{
  "fullName": "SAMPLE DESIGNATED NAME",
  "documentNumber": "A1234567"
}
```

### Sample Responses

#### 200（一致）

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInIrelandUnlawfulOrganisations": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Ireland Unlawful Organisation Suppression Orders",
      "sourceList": "ireland-unlawful-organisations",
      "authority": "the Government of Ireland",
      "designationDate": "2024-01-01",
      "aliases": [
        "SAMPLE ALIAS"
      ],
      "remarks": "Sample designation payload."
    }
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200（不一致）

```json
{
  "data": {
    "fullName": "CLEAN SAMPLE NAME",
    "firstName": "CLEAN",
    "lastName": "SAMPLE NAME",
    "foundInIrelandUnlawfulOrganisations": false,
    "details": {}
  },
  "signature": {
    "dateTime": "2026-11-27 16:00:00",
    "message": "Certified by Verifik.co"
  }
}
```

#### 409（パラメータ不足）

```json
{
  "code": "MissingParameter",
  "message": "Either fullName or documentNumber must be provided"
}
```

人物または組織が**アイルランド不法組織抑圧命令**に掲載されているかを照会します。アイルランド政府がアイルランド向けにこのリストを公開しています。

アイルランドは、不法組織として抑圧命令の対象である組織を公開します。一致は、照会した名称がその公開リストにあることを意味します。

`fullName`、`documentNumber`、またはその両方を送信します。少なくとも一方は必須です。照会が公開記録と一致すると `foundInIrelandUnlawfulOrganisations` は `true`、一致しないと `false` です。一致時の `details` には指定名、当局、指定日、原資料がある場合の別名、備考が含まれます。KYC、AML/CFT、取引先登録、支払い審査に使います。結果を用いる前に一致を確認してください。この呼び出しは公式リストの代わりではなく、法的判断でもありません。

## API リファレンス

### 用途

- **テロ指定の照会:** この公開指定リストと相手方を照合します。
- **CFT 管理:** 支払い審査とテロ資金供与対策の確認に結果を使います。
- **エスカレーション:** 進める前に、一致をコンプライアンス審査へ回します。

### Notes

- `fullName` または `documentNumber` を送ってください。少なくとも一方は必須です。両方がない場合、API は HTTP 409、コード `MissingParameter`、メッセージ `Either fullName or documentNumber must be provided` を返します。
- `foundInIrelandUnlawfulOrganisations` は、このリストの記録と一致すると `true`、一致しないと `false` です。不一致のとき `details` は空のオブジェクトです。
- 一致例はレスポンスの形を示します。実際の一致では、このリストに公開されているその記録の属性が返ります。
- 一致はコンプライアンス審査のためのスクリーニング結果です。法的判断ではなく、公式の情報源に代わるものでもありません。
- `Authorization` ヘッダーの Bearer JWT で認証してください。
- 結果は呼び出し時点のリストを反映します。後の結果が必要なときは、改めてリクエストしてください。

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/ireland-unlawful-organisations
```

- Query params: `fullName`, `documentNumber`
