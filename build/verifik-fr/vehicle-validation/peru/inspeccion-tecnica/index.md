# Pérou - Certificat d'inspection technique (CITV)

> Consultez les certificats d'inspection technique (CITV) du MTC du Pérou par plaque via GET /v2/pe/vehiculo/inspeccion-tecnica. Renvoie l'entreprise certificatrice, le numéro, les dates de validité, le résultat et le statut.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/peru/inspeccion-tecnica/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica`

Consultez les certificats d'inspection technique (CITV) enregistrés auprès du ministère des Transports du Pérou (MTC) pour une plaque. La réponse indique si un certificat a été trouvé (found), si l'un est actuellement valide (hasValidCertificate), le certificat le plus récent (latestCertificate) et tous les certificats renvoyés par la…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque du véhicule, 5 à 8 lettres ou chiffres, sans espaces. Exemple : V0R660. |
| `force` | `boolean` | No | — | Facultatif. Envoyez true ou 1 pour ignorer le résultat enregistré et interroger à nouveau le MTC. |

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

### Notes

- Envoyez `plate` sans espaces ni tirets (5 à 8 caractères alphanumériques).
- `hasValidCertificate` vaut `true` lorsqu'au moins un certificat a le statut `VIGENTE`.
- `latestCertificate` est le premier certificat renvoyé par le MTC. `certificates` liste tous les enregistrements de cette plaque. `V0R660` a actuellement deux certificats valides.
- Une plaque sans certificat, ou une plaque qui n'a pas 5 à 8 lettres ou chiffres, renvoie **404**.
- Si la source du MTC est indisponible, l'API renvoie **409** avec `Endpoint_out_of_service`.
- En **mode sandbox**, `ABC10001` renvoie un certificat valide (`VIGENTE`) et `ABC10002` un certificat expiré (`VENCIDO`).

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

- Query params: `plate`, `force`
