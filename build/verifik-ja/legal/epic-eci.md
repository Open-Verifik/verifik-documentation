# インド — EPIC（Voter ID）氏名照会

> 10文字のEPIC（Voter ID）でインド選挙管理委員会（ECI）由来の有権者名および関連フィールドをVerifik APIで取得します。
> Canonical docs: https://docs.verifik.co/verifik-ja/legal/epic-eci/

Verifik は、インドの **EPIC**（*Elector's Photo Identity Card*）に紐づく **有権者名** 情報を、**インド選挙管理委員会（ECI）** に整合したソースから照会する単一の REST エンドポイントを提供します。Voter ID が登録名と一貫したデータを返すことを確認する本人確認、オンボーディング、コンプライアンスの流れで利用できます。

## この API は何を検証しますか？

API は公式の選挙データに接続し、次を返します。

- **有権者名の構造**: 名・姓（利用可能な場合は現地文字の異表記を含む）。
- **フルネームと親族名**: ローマ字および現地文字での表示・照合に適したフィールド。
- **EPIC 一致**: 指定された **10文字** の EPIC（英数字）が認識され、関連レコードが返されることを確認します。

手作業の確認を減らし、選挙関連の検証を基盤レジストリと一貫させます。

## API リファレンス

### Endpoint

```
https://api.verifik.co/v2/in/epic
```

クエリパラメータ `documentNumber` に EPIC を指定して **GET** リクエストを送信します。成功時は構造化された氏名フィールド、任意の現地文字値、および Verifik の **signature** ブロックが返されます。

### Headers

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Parameters

| 名前             | 型     | 必須     | 説明                                                                            | 例          |
| ---------------- | ------ | -------- | ------------------------------------------------------------------------------- | ----------- |
| `documentType` | string | **はい** | **`EPIC`** のみ。 | `EPIC` |
| `documentNumber` | string | **はい** | EPIC / Voter ID。**ちょうど 10 文字**（発行どおりの英数字）である必要があります。 | `IHM2796746` |

### Request

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/in/epic", {
  params: { documentType: "EPIC", documentNumber: "IHM2796746" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/in/epic"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "EPIC", "documentNumber": "IHM2796746"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Response

#### 200

```json
{
  "data": {
    "arrayName": ["SHREEYA", "JAISWAL"],
    "arrayNameLocal": ["শ্রিয়া", "জয়সোয়াল"],
    "documentNumber": "IHM2796746",
    "documentType": "EPIC",
    "firstName": "SHREEYA",
    "firstNameLocal": "শ্রিয়া",
    "fullName": "SHREEYA JAISWAL",
    "fullNameLocal": "শ্রিয়া জয়সোয়াল",
    "lastName": "JAISWAL",
    "lastNameLocal": "জয়সোয়াল",
    "relativeFullName": "AJAY JAISWAL",
    "relativeFullNameLocal": "অজয় জয়সোয়াল"
  },
  "signature": {
    "dateTime": "March 25, 2026 11:38 AM",
    "message": "Certified by Verifik.co"
  },
  "id": "D4QMS"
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

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### Notes

- `documentNumber` は **ちょうど 10 文字** である必要があります。無効な長さや形式では `409` が返る場合があります。
- データは **Verifik 経由** で取得され、対象 EPIC の ECI 可用性に従います。
- **投票所・選挙区の位置** の詳細は、併用エンドポイント [**インド — EPIC 投票 / 投票所情報**](/verifik-ja/legal/voting-eci-epic)（`GET /v2/in/epic/votacion`）を使用してください。

---

## 一般的なユースケース

- 返却された氏名・親族名で Voter ID を裏付けたい **KYC・本人確認プログラム**。
- EPIC 確認後に資格やアクセスを発行する **行政・市民サービス**。
- 選挙身分確認がより広いリスク・不正対策の一部である **フィンテック・コンプライアンス**。

## 公式ソースと信頼性

Verifik は信頼できる選挙ソースへリクエストをルーティングし、ECI の公開検索挙動と整合したデータを返します。すべての呼び出しは転送時に TLS を使用します。EPIC はログ・保管ポリシー上 **機微な個人データ** として扱ってください。

## 主なメリット

- **シンプルな統合**: `documentNumber` と標準の `Authorization` ヘッダーによる 1 回の GET。
- **構造化レスポンス**: ソースが提供する場合の氏名配列と現地文字フィールド。
- **Verifik 認証**: 成功レスポンスに監査用の `signature` ブロックを含められます。

## コンプライアンスとセキュリティ

HTTPS のみを使用してください（上記 URL は TLS 保護されています）。トークンを安全に保管し、API キーをローテーションし、選挙・身分データについて管轄の個人情報保護ルールに従ってください。Verifik プラットフォームは高可用性と監視されたアクセス向けに設計されています。

## Verifik について

Verifik は多くの国で本人確認・コンプライアンス・不正防止 API を提供し、単一の統合モデルで公式・権威あるデータソースにアプリケーションを接続します。
