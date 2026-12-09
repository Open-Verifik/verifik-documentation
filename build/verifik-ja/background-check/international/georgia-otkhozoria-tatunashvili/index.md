# ジョージアのオトホゾリア＝タトゥナシヴィリ・リスト

> ジョージア政府が公開するジョージアのオトホゾリア＝タトゥナシヴィリ・リストに対して、人物または組織を照会します。
> Canonical docs: https://docs.verifik.co/verifik-ja/background-check/international/georgia-otkhozoria-tatunashvili/

人物または組織が**ジョージアのオトホゾリア＝タトゥナシヴィリ・リスト**に掲載されているかを照会します。ジョージア政府がジョージア向けにこのリストを公開しています。

ジョージアは、その国家指定制度で名前が挙がった人のオトホゾリア＝タトゥナシヴィリ・リストを公開します。ジョージア関連の関係の前に、公開された氏名を照会してください。

`fullName`、`documentNumber`、またはその両方を送信します。少なくとも一方は必須です。照会が公開記録と一致すると `foundInGeorgiaOtkhozoriaTatunashvili` は `true`、一致しないと `false` です。一致時の `details` には掲載名、主体の種類、制度またはプログラム、措置、国、識別子、備考が含まれます。KYC、AML/CFT、取引先登録、支払い審査に使います。結果を用いる前に一致を確認してください。この呼び出しは公式リストの代わりではなく、法的判断でもありません。

## API リファレンス

### Endpoint

```http
GET https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili
```

成功レスポンスには `data.fullName`、原資料が氏名を分ける場合の `data.firstName` と `data.lastName`、送信した場合の `data.documentNumber`、`data.foundInGeorgiaOtkhozoriaTatunashvili`、`data.details` が含まれます。一致時の `details` には掲載名、主体の種類、制度またはプログラム、措置、国、識別子、備考が含まれます。`signature` には `dateTime` とメッセージ `Certified by Verifik.co` が含まれます。`foundInGeorgiaOtkhozoriaTatunashvili` が `false` のとき `details` は空のオブジェクトです。

### Headers

| 名前            | 値                  | 説明            |
| ------------- | ------------------ | ------------- |
| Content-Type  | `application/json` | リクエスト形式       |
| Accept        | `application/json` | レスポンス形式       |
| Authorization | `Bearer <token>`   | Verifik の JWT |

### Parameters

| パラメータ            | 型      | 必須   | 例                        | 説明                                                 |
| ---------------- | ------ | ---- | ------------------------ | -------------------------------------------------- |
| `fullName`       | string | 条件付き | `SAMPLE DESIGNATED NAME` | 個人の法的氏名、または組織の登録名です。`documentNumber` を送らない場合は必須です。 |
| `documentNumber` | string | 条件付き | `A1234567`               | 空白を含まない識別番号または法人登録番号です。`fullName` を送らない場合は必須です。    |

### 用途

- **制裁スクリーニング:** 取引開始や支払い実行の前に、顧客、相手方、受益者を照会します。
- **AML/CFT の確認:** この法域が公開している措置に対する照会を記録します。
- **監査証跡:** 認証済みレスポンスを案件ファイルに残します。

### Request

#### Node.js / JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili",
  params: {
    fullName: "SAMPLE DESIGNATED NAME",
  },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error.response ? error.response.data : error.message);
}
```

#### Python

```python
import requests

url = "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili"
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <token>",
}
params = {
    "fullName": "SAMPLE DESIGNATED NAME",
}

response = requests.get(url, headers=headers, params=params)
response.raise_for_status()
print(response.json())
```

#### cURL

```bash
curl -X GET "https://api.verifik.co/v2/georgia-otkhozoria-tatunashvili?fullName=SAMPLE%20DESIGNATED%20NAME" \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <token>"
```

### Response

#### 200（一致）

```json
{
  "data": {
    "fullName": "SAMPLE DESIGNATED NAME",
    "firstName": "SAMPLE",
    "lastName": "DESIGNATED NAME",
    "foundInGeorgiaOtkhozoriaTatunashvili": true,
    "details": {
      "name": "SAMPLE DESIGNATED NAME",
      "entityType": "Individual",
      "listName": "Georgian Otkhozoria–Tatunashvili List",
      "sourceList": "georgia-otkhozoria-tatunashvili",
      "regime": "Georgian Otkhozoria–Tatunashvili List",
      "measures": [
        "Asset freeze"
      ],
      "country": "Georgia",
      "identifiers": [
        "SAMPLE-ID-001"
      ],
      "remarks": "Sample match payload for this sanctions list."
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
    "foundInGeorgiaOtkhozoriaTatunashvili": false,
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

### Notes

- `fullName` または `documentNumber` を送ってください。少なくとも一方は必須です。両方がない場合、API は HTTP 409、コード `MissingParameter`、メッセージ `Either fullName or documentNumber must be provided` を返します。
- `foundInGeorgiaOtkhozoriaTatunashvili` は、このリストの記録と一致すると `true`、一致しないと `false` です。不一致のとき `details` は空のオブジェクトです。
- 一致例はレスポンスの形を示します。実際の一致では、このリストに公開されているその記録の属性が返ります。
- 一致はコンプライアンス審査のためのスクリーニング結果です。法的判断ではなく、公式の情報源に代わるものでもありません。
- `Authorization` ヘッダーの Bearer JWT で認証してください。
- 結果は呼び出し時点のリストを反映します。後の結果が必要なときは、改めてリクエストしてください。
