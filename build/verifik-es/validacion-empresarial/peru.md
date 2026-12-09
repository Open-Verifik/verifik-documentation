# Verificación Empresarial Peruana v3

> Servicio de validación empresarial peruano
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/peru/

### Endpoint

**GET** `https://api.verifik.co/v3/pe/company`

Consulta una empresa peruana por RUC con documentType=RUC y documentNumber. Devuelve razón social, estado, dirección y condición del contribuyente desde registros oficiales (KYB y debida diligencia).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Tipo de documento. Parámetro permitido: RUC. |
| `documentNumber` | `string` | Yes | — | Identificador de empresa. Example: `20605980008`. |

### Example Query

```json
{
  "documentType": "RUC",
  "documentNumber": "20605980008"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "address": "AV. VICTOR ANDRES BELAUNDE NRO. 332 INT. 702 URB. EL ROSARIO - LIMA LIMA SAN ISIDRO",
    "businessName": "MERCADOLIBRE PERU S.R.L.",
    "conditionTaxpayer": "HABIDO",
    "district": "SAN ISIDRO",
    "documentNumber": "20605980008",
    "documentType": "RUC",
    "nameVia": "VICTOR ANDRES BELAUNDE",
    "province": "LIMA",
    "simpleaddress": "AV. VICTOR ANDRES BELAUNDE NRO. 332 INT. 702 URB. EL ROSARIO",
    "state": "LIMA",
    "stateTaxpayer": "ACTIVO",
    "zoneCode": "URB.",
    "zoneType": "EL ROSARIO"
  },
  "signature": {
    "dateTime": "October 10, 2025 5:35 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "RLS8G"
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
  "message": "documentType must be one of: [RUC]"
}
```

#### 409 (2)

```json
{
  "code": "MissingParameter",
  "message": "missing documentNumber\n"
}
```

#### 409 (3)

```json
{
  "code": "MissingParameter",
  "message": "missing documentType\n"
}
```

### Notas

- Contacta al soporte para campos completos del dataset.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v3/pe/company
```

- Query params: `documentType`, `documentNumber`
