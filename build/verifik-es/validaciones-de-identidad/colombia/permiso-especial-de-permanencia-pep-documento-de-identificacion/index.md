# 🇨🇴 Colombia - ID PEP

> Servicio de validación de Permiso Especial de Permanencia (PEP) colombiano para verificar permisos de ciudadanos venezolanos en Colombia
> Canonical docs: https://docs.verifik.co/verifik-es/validaciones-de-identidad/colombia/permiso-especial-de-permanencia-pep-documento-de-identificacion/

### Endpoint

**GET** `https://api.verifik.co/v2/co/foreigner-id/pep`

Servicio de validación de Permiso Especial de Permanencia (PEP) colombiano para verificar permisos de ciudadanos venezolanos en Colombia

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentNumber` | `string` | Yes | — | Número de documento sin espacios ni puntos. Example: `123456789`. |
| `expeditionDate` | `string` | Yes | — | Fecha cuando se generó el documento. Example: `10/10/2024`. |

### Example Query

```json
{
  "expeditionDate": "10/10/2024",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "arrayName": [
      "MATEO",
      "VERIFIK"
    ],
    "documentNumber": "123456789012345",
    "documentType": "PEP",
    "expirationDate": "08/08/2018",
    "firstName": "MATEO",
    "fullName": "MATEO VERIFIK",
    "identification": "17609583",
    "lastName": "VERIFIK",
    "status": "VENCIDO"
  },
  "signature": {
    "dateTime": "August 22, 2023 8:02 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "tnlkb"
}
```

Validar el Permiso Especial de Permanencia (PEP) para ciudadanos venezolanos en Colombia. Este endpoint de API recupera datos autenticados del PEP, incluyendo el nombre completo del titular del permiso, número de documento, fecha de vencimiento y estado, simplificando la verificación de identidad para cumplimiento, verificaciones de elegibilidad o provisión de servicios.

Ideal para organizaciones que necesitan verificar el estatus legal de nacionales venezolanos en Colombia, como para empleo, servicios financieros o programas humanitarios.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/co/foreigner-id/pep
```

- Query params: `documentNumber`, `expeditionDate`
