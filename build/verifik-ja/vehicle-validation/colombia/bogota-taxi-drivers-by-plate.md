# ボゴタ — タクシー運転者（ナンバープレート）

> 車両のナンバープレートで、ボゴタの登録タクシー運転者および運行カード情報を取得します。

> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/colombia/bogota-taxi-drivers-by-plate/
### エンドポイント

```
GET https://api.verifik.co/v2/co/bogota/taxi-drivers/plate
```

ボゴタの登録タクシーについて、運転者情報と運行カードの内容を返します。車両の **plate（ナンバー）** は URL の最後の **パス** として渡します（例：`…/plate/WMN482`）。クエリ文字列ではありません。5～6文字とし、スペースやピリオドは含めません。

### ヘッダー

| 名前 | 値 |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメーター

| 名前 | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `plate` | string | はい | `/plate/` の直後のパス。5～6文字。スペースやピリオドなし。 |

### リクエスト

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/WMN482", {
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/co/bogota/taxi-drivers/plate/WMN482"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
r = requests.get(url, headers=headers)
print(r.json())
```

### レスポンス

#### 200

```json
{
  "data": [
    {
      "arl": "ARP SURA (ANTES SURATEP)",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3018528",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "REINEL",
          "identificationNumber": "80873223",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "AMADO CRUZ"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "16-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "24-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    },
    {
      "arl": "POSITIVA COMPAÑÍA DE SEGUROS",
      "bloodType": "O+",
      "companyName": "TAX EXPRESS S.A.                                            ",
      "companyNit": "8001749098",
      "controlCardNumber": "3002873",
      "controlCardStatus": "0",
      "driverDTO": {
        "bloodGroup": null,
        "foto": null,
        "person": {
          "address": null,
          "birthDate": null,
          "cellPhone": null,
          "documentIssueDate": null,
          "firstName": "ADINAEL",
          "identificationNumber": "1232891942",
          "identificationType": null,
          "identificationTypeDesc": null,
          "lastName": "SANCHEZ  MELO"
        },
        "photoUri": null,
        "rhFactor": null
      },
      "effectiveDate": "05-04-2026",
      "eps": "SANITAS",
      "fixedPhoneType": false,
      "foto": "",
      "issueDate": "06-03-2026",
      "operationCardExpirationDate": "19-02-2027",
      "operationCardNumber": "2148724",
      "paymentMethodName": "PLATAFORMA TECNÓLOGICA",
      "plate": "LSZ913",
      "qualityFactor": false,
      "rtmExpirationDate": "18-04-2026",
      "rtmNumber": "1",
      "soatExpirationDate": "16-04-2026",
      "soatNumber": "408004743304000",
      "validityDate": "16-04-2026"
    }
  ],
  "signature": {
    "dateTime": "March 25, 2026 12:09 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "WA9IB"
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "No_result_found_for_the_indicated_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```
