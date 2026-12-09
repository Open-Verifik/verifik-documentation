# ペルー - 車両技術検査証明書 (CITV)

> GET /v2/pe/vehiculo/inspeccion-tecnica でペルー運輸省（MTC）の車両技術検査証明書（CITV）をナンバープレートから照会します。認証事業者、証明書番号、有効期限、結果、状態を返します。
> Canonical docs: https://docs.verifik.co/verifik-ja/vehicle-validation/peru/inspeccion-tecnica/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica`

ペルー運輸省（MTC）に登録された車両技術検査証明書（CITV）をナンバー plate で照会します。証明書の有無（found）、有効な証明書の有無（hasValidCertificate）、最新の証明書（latestCertificate）、ソースが返すすべての証明書（certificates）を含みます。

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | 車両ナンバー。5〜8文字の英数字、スペースなし。例: V0R660。 |
| `force` | `boolean` | No | — | 任意。true または 1 を送ると保存済みの結果を使わず、MTC を再照会します。 |

### Example Query

```json
{
  "plate": "V0R660",
  "force": "true"
}
```

### Sample Responses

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

プレーンテキスト Markdown リファレンス

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

- Query params: `plate`, `force`
