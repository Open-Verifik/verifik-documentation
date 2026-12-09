# エクアドルの法人検証

> Verifik の KYB API を使用してエクアドル企業を検証します。公式ソースに直接接続し、企業データを数秒で確認できます。
> Canonical docs: https://docs.verifik.co/verifik-ja/business-validation/ecuador/

Verifik の法人検証 API は、公的な政府データを利用してエクアドルの企業を認証します。KYB（Know Your Business）プロセスの効率化、不正防止、規制要件への対応を支援します。

企業、パートナー、ベンダーの正当性を迅速・安全・自動で確認する必要があるビジネス向けに構築されています。

## この API は何を検証しますか？

本 API は公式記録と直接接続し、以下を検証します。

-   **商号・RUCEC**: *Registro Único de Contribuyentes del Ecuador*（RUCEC）に対応します。
-   **企業情報**: 商号、ステータス、納税者種別、制度、主要経済活動、会計・源泉徴収フラグ、納税者日付、法定代理人を返します。
-   **企業の一致**: 入力情報が RUCEC 番号と一致するかを確認します。

これらを検証することで、不正リスクの低減とコンプライアンス運用を支援できます。

## API リファレンス

### エンドポイント

```
GET https://api.verifik.co/v3/ec/company
```

**`documentType`** `RUCEC` と **`documentNumber`**（13 桁・区切りなし）でエクアドル法人を照会します。経済活動、制度、法定代理人など登記ベースのフィールドを返し、**KYB**、**取引先審査**、**コンプライアンス**に利用できます。

### ヘッダー（Headers）

| 名前           | 値                  |
| -------------- | ------------------- |
| Content-Type   | `application/json`  |
| Authorization  | `Bearer <token>`    |

### パラメータ（Parameters）

| 名前             | 型     | 必須 | 説明                                           | 例              |
| ---------------- | ------ | ---- | ---------------------------------------------- | --------------- |
| `documentType`   | string | はい | 書類種別。許可値: `RUCEC`。                    | `RUCEC`         |
| `documentNumber` | string | はい | スペースやピリオドなしの 13 桁 RUCEC。         | `1793197955001` |

### リクエスト（Request）

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v3/ec/company", {
  params: { documentType: "RUCEC", documentNumber: "1793197955001" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v3/ec/company");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "documentType" => "RUCEC",
    "documentNumber" => "1793197955001"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v3/ec/company?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v3/ec/company"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"documentType": "RUCEC", "documentNumber": "1793197955001"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

#### Go

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    url := "https://api.verifik.co/v3/ec/company?documentType=RUCEC&documentNumber=1793197955001"
    req, _ := http.NewRequest("GET", url, nil)
    req.Header.Set("Accept", "application/json")
    req.Header.Set("Authorization", "Bearer "+getenv("VERIFIK_TOKEN"))
    resp, _ := http.DefaultClient.Do(req)
    defer resp.Body.Close()
    fmt.Println(resp.Status)
}
```

### レスポンス（Response）

#### 200

```json
{
  "data": {
    "accountingRequired": "SI",
    "businessName": "PANADERÍA Y PASTELERIA 227 S.A.S.",
    "cancellationSuspensionReason": null,
    "category": null,
    "contributorDates": {
      "startOfActivities": "2022-07-19 00:00:00.0",
      "cessation": "",
      "restartOfActivities": "",
      "lastUpdate": "2023-08-09 08:34:14.0"
    },
    "documentNumber": "1793197955001",
    "documentType": "RUCEC",
    "ghostTaxpayer": "NO",
    "legalRepresentatives": [
      {
        "identification": "1708262132",
        "name": "LIZARZABURU CASTILLO PABLO ANDRES"
      }
    ],
    "mainEconomicActivity": "ACTIVIDADES DE PREPARACIÓN Y SERVICIO DE BEBIDAS PARA SU CONSUMO INMEDIATO EN: CAFÉS, TIENDAS DE JUGOS DE FRUTA, VENDEDORES AMBULANTES DE BEBIDAS, ETCÉTERA.",
    "nonexistentTransactions": "NO",
    "regime": "GENERAL",
    "ruc": "1793197955001",
    "specialTaxpayer": "NO",
    "status": "ACTIVO",
    "taxpayerType": "SOCIEDAD",
    "withholdingAgent": "SI"
  },
  "signature": {
    "dateTime": "July 17, 2026 6:15 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "CMPY1"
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
  "message": "documentType must be one of: [RUCEC]"
}
```

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 401

```json
{
  "message": "Authentication required",
  "code": "UNAUTHORIZED"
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

- `documentNumber` は区切り文字なしの正確に 13 桁である必要があります。
- サンドボックスデモ RUC: `1790008959001`（ACERO COMERCIAL ECUATORIANO S.A.）。
- ライブ例: `1793197955001`、`1191795453001`。
- レガシー `GET /v2/ec/company` は、より簡潔なレスポンス形式で引き続き利用可能です。

---

## 一般的なユースケース

-   **B2B オンボーディング**: パートナーまたはベンダー登録時に企業を即座に検証します。
-   **金融サービス**: 口座開設や取引処理の前に企業を認証します。
-   **コンプライアンスとデューデリジェンス**: KYC/KYB ワークフローの一環として企業情報を検証します。
-   **E コマースとマーケットプレイス**: プラットフォームでの販売を許可する前に企業の正当性を確認します。

## 公式ソースと信頼性

エクアドル政府の公式ソースと直接接続し、検証済みで最新の情報を提供します。
すべての照会は、セキュリティおよび規制基準を厳守して処理されます。

## 主なメリット

-   **自動化されたコンプライアンス**: 取引先に摩擦を増やさず不正を防ぐため、KYB チェックを合理化します。
-   **即時結果**: リアルタイムの企業オンボーディングに適した、数秒での検証処理。
-   **信頼できるデータ**: 公式記録から直接取得したデータに依拠できます。
-   **簡単な統合**: REST API で簡単に接続するか、互換 SDK を利用できます。

## コンプライアンスとセキュリティ

データの安全性を最優先します。Verifik は高度な暗号化（HTTPS/TLS 1.3）と厳格なプライバシー管理基準により機密性を確保します。
サービスは可用性のため 24 時間 365 日監視され、ロールベースのアクセス制御でチームのアクセスを安全に保ちます。

## Verifik について

Verifik は、ラテンアメリカ全域における本人確認、コンプライアンス、不正防止のリーディングプラットフォームです。
当社の API は KYC、KYB、AML、生体認証プロセスを自動化し、コロンビア、メキシコ、ペルー、チリ、エクアドル、アルゼンチン、ブラジルなどの公式データソースと企業を接続します。
