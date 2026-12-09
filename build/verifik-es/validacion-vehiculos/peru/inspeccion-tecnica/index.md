# Perú - Certificado de Inspección Técnica Vehicular

> Consulta los certificados de inspección técnica vehicular (CITV) del MTC de Perú por placa mediante GET /v2/pe/vehiculo/inspeccion-tecnica. Devuelve la empresa certificadora, el número de certificado, la vigencia, el resultado y el estado.
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-vehiculos/peru/inspeccion-tecnica/

### Endpoint

**GET** `https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica`

Consulta los certificados de inspección técnica vehicular (CITV) registrados en el Ministerio de Transportes (MTC) de Perú para una placa. La respuesta indica si hay certificado (found), si alguno está vigente (hasValidCertificate), el certificado más reciente (latestCertificate) y todos los certificados que devuelve la fuente (certifi…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Placa del vehículo, de 5 a 8 letras o dígitos, sin espacios. Ejemplo: V0R660. |
| `force` | `boolean` | No | — | Opcional. Envía true o 1 para omitir el resultado guardado y consultar de nuevo al MTC. |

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

### Notas

- Envía `plate` sin espacios ni guiones (de 5 a 8 caracteres alfanuméricos).
- `hasValidCertificate` es `true` cuando al menos un certificado tiene estado `VIGENTE`.
- `latestCertificate` es el primer certificado que devuelve el MTC. `certificates` lista todos los registros de esa placa. `V0R660` tiene hoy dos certificados vigentes.
- Una placa sin certificado, o una placa que no tenga de 5 a 8 letras o dígitos, responde **404**.
- Si la fuente del MTC no está disponible, la API responde **409** con `Endpoint_out_of_service`.
- En **modo sandbox**, `ABC10001` devuelve un certificado vigente (`VIGENTE`) y `ABC10002` devuelve un certificado vencido (`VENCIDO`).

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/pe/vehiculo/inspeccion-tecnica
```

- Query params: `plate`, `force`
