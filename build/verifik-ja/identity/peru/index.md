# ペルーの本人確認

> DNI v3 API を使用してペルー市民の本人確認を行います。
> Canonical docs: https://docs.verifik.co/verifik-ja/identity/peru/

Verifik の本人確認 API は、国民身分証（DNI）を用いてペルー市民を認証します。KYC（Know Your Customer）プロセスの効率化、不正防止、各種規制要件への対応を簡単に実現できるよう設計されています。

ユーザー、従業員、顧客の真の本人性を、迅速・安全・自動的に確認したいビジネス向けに構築しました。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **氏名と DNI**: *Documento Nacional de Identidad*（DNI）に対応します。
-   **個人情報**: 生年月日、性別、配偶者の有無、住所（`department`、`province`、`district`、`homeDistrict`）を返します。
-   **本人一致**: 入力された氏名が DNI 番号と一致するかを確認します。

これらを検証することで、相手が実在し有効な文書を保有していることを確認でき、なりすましや不正のリスクを大幅に低減できます。

## API リファレンス

### エンドポイント

```
https://api.verifik.co/v3/pe/cedula
```

ペルー国民の **DNI（v3）** の標準本人確認です。RENIEC の公式データと照合し、**文書番号**の有効性と氏名の一致などを確認します。`documentType=DNI` と 8 桁の `documentNumber` を指定します。住所フィールドは `department`（県または地域）、`province`（郡）、`district`（地区）、`homeDistrict`（`district` と同じ値）です。`area` は返されません。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| ---- | ---- | ---- | ---- |
| `documentType` | string | はい | 文書タイプ。許可される値: `DNI`。       |
| `documentNumber` | string | はい | 照会対象者の文書番号。                    |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v3/pe/cedula',
  params: {
    documentType: 'DNI',
    documentNumber: '1234567'
  },
  headers: {
    'Accept': 'application/json',
    'Authorization': 'Bearer <tu_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {}
conn.request("GET", "/v3/pe/cedula?documentType=DNI&documentNumber=1234567", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=1234567');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v3/pe/cedula?documentType=DNI&documentNumber=1234567")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### レスポンス

#### 200

```json
{
  "data": {
    "address": "CARACALLA",
    "arrayName": [
      "FELIPE",
      "TRUJILLO",
      "HERNANDEZ"
    ],
    "civilStatus": "SOLTERO",
    "dateOfBirth": "19-12-1995",
    "documentNumber": "71647369",
    "documentType": "DNI",
    "firstName": "FELIPE",
    "fullName": "FELIPE TRUJILLO HERNANDEZ",
    "lastName": "TRUJILLO HERNANDEZ",
    "sex": "M",
    "ubigeoReniec": "070101",
    "verificationDigit": "2",
    "department": "CALLAO",
    "province": "CALLAO",
    "district": "CALLAO",
    "homeDistrict": "CALLAO"
  },
  "signature": {
    "dateTime": "April 16, 2025 2:43 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "FHBCC"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Record not found."
}
```

#### 409 - documentNumber 不足

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 - 不正な documentNumber 長

```json
{
  "code": "MissingParameter",
  "message": "documentNumber maximum length: 8\n"
}
```

### レスポンスフィールド

| フィールド | 典型的な値 | 備考 |
| ---------- | ---------- | ---- |
| `department` | 文字列。例: `CALLAO`、`ANCASH` | 県または地域。 |
| `province` | 文字列。例: `CALLAO`、`HUAYLAS` | 郡。 |
| `district` | 文字列。例: `CALLAO`、`CARAZ` | 地区。 |
| `homeDistrict` | `district` と同じ値 | 地区。このエンドポイントでは `district` と同じ値です。 |
| `address` | 文字列 | 通りまたは地域の名称。 |

`area` は返されません。

---

## 一般的なユースケース

-   **フィンテックと銀行**: 口座開設や融資申請の際に本人確認を即時実施します。
-   **EC と配送**: プラットフォーム稼働前にユーザーや配達員を認証します。
-   **HR と採用**: 採用ワークフローの一部として候補者の文書を検証します。
-   **保険と医療**: 保険契約や医療給付の前に本人を確認します。

## 公式ソースと信頼性

ペルーの公的な政府ソース（RENIEC）と直接接続し、検証済みかつ最新の情報を提供します。
すべての照会は厳格なセキュリティおよび規制基準に基づいて処理されます。

## 主な利点

-   **自動化されたコンプライアンス**: ユーザー体験を損なうことなく KYC チェックを効率化し、不正を防止します。
-   **即時の結果**: 数秒で照会を処理できるため、リアルタイムでのデジタルオンボーディングに最適です。
-   **信頼できるデータ**: 公式記録から直接取得したデータを利用できます。
-   **容易な統合**: REST API または互換 SDK を通じて簡単に接続できます。

## コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS / TLS 1.3）と厳格なプライバシー管理基準を採用し、機密性を確保します。
当サービスは可用性を 24 時間 365 日監視しており、チームのアクセスを安全に保つロールベースのアクセス制御を提供します。

## Verifik について

Verifik は、ラテンアメリカ全域における本人確認、コンプライアンス、不正防止のためのリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体検証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、ウルグアイ、アルゼンチンなどの公式データソースとビジネスを接続します。
