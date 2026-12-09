# ペルー - 車両技術検査証明書 (CITV)

> GET /v2/pe/vehiculo/inspeccion-tecnica でペルー運輸省（MTC）の車両技術検査証明書（CITV）をナンバープレートから照会します。認証事業者、証明書番号、有効期限、結果、状態を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/inspeccion-tecnica/

### エンドポイント

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

ペルー運輸省（**MTC**）に登録された車両技術検査証明書（**CITV**）をナンバー **`plate`** で照会します。証明書の有無（`found`）、有効な証明書の有無（`hasValidCertificate`）、最新の証明書（`latestCertificate`）、ソースが返すすべての証明書（`certificates`）を含みます。

### ヘッダー

| 名前          | 値              |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### パラメータ

| 名前    | 型   | 必須 | 説明                                                                 | 例  |
| ------- | ------ | -------- | --------------------------------------------------------------------------- | -------- |
| `plate` | string | はい      | 車両ナンバー。5〜8文字の英数字、スペースなし。例: `V0R660`。  | `V0R660` |
| `force` | boolean | いいえ      | 任意。`true` または `1` を送ると保存済みの結果を使わず、MTC を再照会します。  | `true` |

### リクエスト

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica',
  params: { plate: 'V0R660' },
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <あなたのトークン>',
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
    "Authorization": "Bearer <あなたのトークン>",
}
conn.request("GET", "/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660", headers=headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### Swift

```swift
var request = URLRequest(
  url: URL(string: "https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660")!,
  timeoutInterval: Double.infinity
)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <あなたのトークン>", forHTTPHeaderField: "Authorization")

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else { return }
  print(String(data: data, encoding: .utf8)!)
}
task.resume()
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica?plate=V0R660');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setHeader('Accept', 'application/json');
$request->setHeader('Authorization', 'Bearer <あなたのトークン>');
$response = $request->send();
echo $response->getBody();
```

### レスポンス

#### 200

```json
{
  "data": {
    "certificates": [
      {
        "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
        "certificateNumber": "C-2026-365-657-000392",
        "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
        "documentType": "NRO DE CERTIFICADO",
        "observations": "Sin observaciones",
        "plate": "V0R660",
        "result": "APROBADO",
        "scope": "NINGUNO",
        "serviceType": "PARTICULAR",
        "status": "VIGENTE",
        "validFrom": "08/03/2026",
        "validUntil": "08/03/2027"
      }
    ],
    "found": true,
    "hasValidCertificate": true,
    "latestCertificate": {
      "address": "AV.NICOLAS DE PIEROLA N° 375 - SANTA CLARA - LIMA - LIMA - ATE",
      "certificateNumber": "C-2026-365-657-000392",
      "certifyingCompany": "CENTRO DE INSPECCIONES TECNICO VEHICULARES J&L SOCIEDAD ANÓNIMA CERRADA - C.I.T.V GRUPO J&L S.A.C.",
      "documentType": "NRO DE CERTIFICADO",
      "observations": "Sin observaciones",
      "plate": "V0R660",
      "result": "APROBADO",
      "scope": "NINGUNO",
      "serviceType": "PARTICULAR",
      "status": "VIGENTE",
      "validFrom": "08/03/2026",
      "validUntil": "08/03/2027"
    },
    "plate": "V0R660"
  },
  "signature": {
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Placa no encontrada"
}
```

#### 409

```json
{
  "code": "Endpoint_out_of_service",
  "message": "Endpoint_out_of_service"
}
```

### 注意

- `plate` はスペースやハイフンなしの 5〜8 文字の英数字で送ってください。
- `hasValidCertificate` は、少なくとも 1 件の状態が `VIGENTE` のときに `true` です。
- `latestCertificate` は MTC が返す最初の証明書です。`certificates` はそのプレートの全件です。`V0R660` には現在、有効な証明書が 2 件あります。
- 証明書がないプレート、または 5〜8 文字の英数字でないプレートは **404** です。
- MTC のソースが使えないときは **409** と `Endpoint_out_of_service` を返します。
- **サンドボックス**では、`ABC10001` が有効（`VIGENTE`）、`ABC10002` が期限切れ（`VENCIDO`）の証明書を返します。
