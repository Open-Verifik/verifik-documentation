# 🇨🇱 チリ — 車両 SOAP（ナンバーのみ）

> ナンバープレートのみでチリ車両 SOAP を照会します。ネストされた soap/vehicle オブジェクトとステータス、保険会社、所有者、有効期間を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/chile/vehicle-soap-plate/

**ナンバープレートのみ**でチリの **SOAP**（*Seguro Obligatorio de Accidentes Personales*）を照会します。Boostr で SOAP を取得し、証券番号があれば AACH で enrich、SOAP がない場合は Carvuk から車両属性を返します。

ソースが応答する場合の**ネスト**ペイロード：

- **`plate`** — チリナンバー（Patente）、**4–6** 文字の英数字
- **`message`** — SOAP あり時は空；車両のみでアクティブ SOAP なしは `No_active_SOAP_certificate_found_for_this_plate`
- **`soap`** — 見つかった場合：**`status`**, **`policyNumber`**, **`insuranceCompany`**, **`validFrom`**, **`validTo`**, **`folioNumber`**, **`ownerName`**, **`ownerRut`**, **`premium`**
- **`vehicle`** — **`brand`**, **`model`**, **`year`**, **`type`**, **`engineNumber`**
- Verifik **署名**付きレスポンス

ナンバーのみ判明時の**保険コンプライアンス**、**フリートオンボーディング**、**クレーム**に使用します。

### エンドポイント

```
GET v2/cl/vehicle-soap-plate
```

**ナンバー**（`plate`）のみで照会。**`soap`** の **status**, **insuranceCompany**, **ownerName**, **validFrom**, **validTo** および **`vehicle`** の **brand**, **model**, **year** などが含まれます。

### ヘッダー

| Name | Value |
| --- | --- |
| Accept | `application/json` |
| Authorization | `Bearer <token>` |

### パラメータ

| Name | Type | Required | Description | Example |
| --- | --- | --- | --- | --- |
| `plate` | string | **Yes** | チリナンバー（Patente）、4–6 文字の英数字。 | `HTRT86` |

### リクエスト

#### Node.js

```javascript
const { data } = await axios.get("https://api.verifik.co/v2/cl/vehicle-soap-plate", {
  params: { plate: "HTRT86" },
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${process.env.VERIFIK_TOKEN}`,
  },
});
console.log(data);
```

#### Python

```python
url = "https://api.verifik.co/v2/cl/vehicle-soap-plate"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "HTRT86"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### レスポンス

#### 200 SOAP あり

```json
{
  "data": {
    "plate": "HTRT86",
    "message": "",
    "soap": {
      "status": "CERTIFICADO VALIDO",
      "policyNumber": "94596506",
      "insuranceCompany": "MUTUAL DE SEGUROS DE CHILE",
      "validFrom": "01/04/2026",
      "validTo": "31/03/2027",
      "folioNumber": "FOL789",
      "ownerName": "JUAN PEREZ LOPEZ",
      "ownerRut": "12.345.678-9",
      "premium": "$50.000"
    },
    "vehicle": {
      "brand": "MITSUBISHI",
      "model": "L200 KATANA 2.4",
      "year": "2016",
      "type": "CAMIONETA",
      "engineNumber": "ENG123456"
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 200 アクティブ SOAP なし

```json
{
  "data": {
    "plate": "CSXZ27",
    "message": "No_active_SOAP_certificate_found_for_this_plate",
    "soap": {},
    "vehicle": {
      "brand": "MAHINDRA",
      "model": "PIK UP",
      "year": "2011",
      "type": "",
      "engineNumber": ""
    }
  },
  "signature": {
    "dateTime": "July 7, 2026 11:00 AM",
    "message": "Certified by Verifik.co"
  }
}
```

#### 404

```json
{
  "code": "NotFound",
  "message": "Vehicle_not_found_for_this_plate"
}
```

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing plate\n"
}
```

### 注意

- **アクティブ SOAP なし**は **HTTP 200**、空の **`soap`**、**`message: No_active_SOAP_certificate_found_for_this_plate`** — 404 ではありません。
- **Live プレート:** `CLTK27`, `HTRT86`, `RRWX51`, `THHV64`, `CSXZ52`, `CSXZ57` はアクティブ SOAP；`CSXZ27` は SOAP なしで車両のみ。
- **サンドボックス:** **`BBCC12`**–**`BBCC21`**, **`HTRT86`** は安定ネストプロフィール；**`ERR404`** → **404**。
- ナンバー+証券照会は [車両 SOAP（ナンバー+証券）](/verifik-ja/vehicle-validation/chile/vehicle-soap) を参照。
- レジストリ**可用性**は環境依存；**409** タイムアウトの可能性あり。
