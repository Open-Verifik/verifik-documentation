# 🇧🇷 ブラジル — 車両情報

> ブラジルのナンバープレート照会：登記スタイルの車両属性（メーカー、モデル、年式、VIN/シャーシ、該当時は FIPE コード）をフリート、保険、担保、マーケットプレイス向けに提供します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/brazil/

## 車両情報照会

### エンドポイント

```
GET https://api.verifik.co/v2/br/vehicle
```

ブラジルの**ナンバープレート**を指定すると、**Verifik** は1回のリクエストで構造化された車両データを返し、実物の資産を検証済みの正規化された属性に紐づけられます。**フリート・モビリティのオンボーディング**、**保険の見積もり・事故対応**、**担保付き融資・担保審査**、ナンバーが主な識別子となる**マーケットプレイスやディーラーでの確認**などを想定しています。

Verifik API はそのナンバーに対する**正規化された車両レコード**を返します。**ナンバー**、**メーカー**、**モデル**、**モデル年式**と**製造年**、**シャーシ（VIN）**、**エンジン**、**色**、**ボディタイプ**、**燃料種別**、**トランスミッション**、**ドア数**、**製造元または工場**、該当する場合は **FIPE コード**、登記に**不備や制限の指標**がある場合はその指標などを含みます。処理を続ける前に、目の前の車両が公式のラインと一致するか確認するために使用します。

### ヘッダー

| 名前          | 値                 |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| ---- | ---- | ---- | ---- |
| `plate` | string | **はい** | 照会するナンバープレート（英数字。大文字・小文字は正規化されます）。例: `PZY7H82`。 |

### リクエスト

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/br/vehicle",
  params: { plate: "PZY7H82" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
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
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
conn.request("GET", "/v2/br/vehicle?plate=PZY7H82", "", headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### PHP

```php
<?php
$client = new \GuzzleHttp\Client();
$response = $client->request('GET', 'https://api.verifik.co/v2/br/vehicle', [
  'query' => ['plate' => 'PZY7H82'],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ],
]);
echo $response->getBody();
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/br/vehicle?plate=PZY7H82")!)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")
let task = URLSession.shared.dataTask(with: request) { data, _, _ in
  print(String(data: data ?? Data(), encoding: .utf8) ?? "")
}
task.resume()
```

### レスポンス

#### 200

```json
{
  "data": {
    "bodyType": "AU - HATCH PEQUENO",
    "brand": "HYUNDAI",
    "chassis": "9BHBG51CAJP791679",
    "color": "BRANCA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "0",
    "engine": "998",
    "factory": "NACIONAL",
    "fipeCodes": [],
    "fuelType": "ALCOOL / GASOLINA",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "HYUNDAI",
    "model": "HYUNDAI/HB20 1.0M COMFOR",
    "modelYear": "2018",
    "plate": "PZY7H82",
    "transmission": "",
    "vehicle": "AUTOMOVEL",
    "version": "HB20",
    "yearOfManufacture": "2017"
  },
  "signature": {
    "dateTime": "June 30, 2026 3:10 PM",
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

### レスポンスフィールド

| フィールド | 型 | 説明 |
| ---------- | -- | ---- |
| `bodyType` | string | 登録機関から返される車両タイプのラベルです。 |
| `brand` | string | 車両ブランドです。 |
| `chassis` | string | 登録機関から返されるシャーシ番号または VIN です。 |
| `color` | string | 登録されている車両色です。 |
| `country` | string | 車両レコードの国です。 |
| `denatranWarning` | string | 利用可能な場合の Denatran または登録ステータス通知です。空文字になることが多いです。 |
| `doors` | string | 登録ソースの乗車定員です。ソースが提供しない場合は `"0"` になることがあります。 |
| `engine` | string | 登録上の排気量またはエンジン参照値です。 |
| `factory` | string | 原産地または製造地域です。 |
| `fipeCodes` | string[] | 利用可能な場合の車両に関連する FIPE 参照コードです。 |
| `fuelType` | string | 登録されている燃料タイプです。 |
| `irregularitiesCount` | number | 検出された有効な制限または異常の数です。 |
| `irregularityCode` | string | 有効な制限ラベルを 1 つの文字列にまとめた値です。制限がない場合は空です。 |
| `manufacturer` | string | 登録機関から返されるメーカー名です。 |
| `model` | string | 登録されているモデル説明です。 |
| `modelYear` | string | モデル年です。 |
| `plate` | string | 照会結果として返される正規化済みナンバープレートです。 |
| `transmission` | string | 利用可能な場合のトランスミッション値です。登録ソース由来のレコードでは空文字になることがあります。 |
| `vehicle` | string | 登録上の車両カテゴリです。 |
| `version` | string | 利用可能な場合の最適な FIPE モデル/バージョン一致です。 |
| `yearOfManufacture` | string | 製造年です。 |

### メモ

- クエリ文字列で **必須** なのは **`plate`** のみです。
- 登録ソース由来のレコードでは **`transmission`** または **`denatranWarning`** が空文字で返されることがあります。
- 登録ソースが乗車定員を返さない場合、**`doors`** は `"0"` になることがあります。
- FIPE の一致がない場合、**`fipeCodes`** は空配列になることがあります。
- プライマリソースで一致がない場合、fallback プロバイダーでは返されるフィールド範囲が少し異なることがあります。
- 一部のアカウントでは **ナンバープレート別の拡張データシート** プロダクトが有効になります。その機能が有効なときは AppFeature カタログに記載の URL を使用してください。
