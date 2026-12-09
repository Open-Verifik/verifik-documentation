# Verificación Empresarial Mexicana

> Verificar empresas mexicanas usando FME (Folio Mercantil Electrónico)
> Canonical docs: https://docs.verifik.co/verifik-es/validacion-empresarial/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/company`

Nombre en catálogo: Mexico - Mexican Business Verification (mexico_api_company). Este punto de acceso consulta una persona moral mexicana por su identificador FME (*Folio Mercantil Electrónico*). documentType debe ser FME (no RFC). Usa GET con documentType=FME y documentNumber para obtener la razón social y la ciudad. Precio de lista $…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Permitido: FME. |
| `documentNumber` | `string` | Yes | — | Identificador FME (ej: N-2021007002). |

### Example Query

```json
{
  "documentType": "FME",
  "documentNumber": "N-2021007002"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "business": "AMASIJO INSUMOS",
    "city": "CHIHUAHUA",
    "detail": {
      "acts": [
        {
          "act": "Constitución de Sociedad por Acciones Simplificada",
          "documentNumber": "",
          "entryDate": "09/02/2021",
          "modality": "Inscripción vía web inmediata",
          "nci": "202100022232",
          "preCodedForm": "M47 - Constitución de Sociedad por Acciones Simplificada",
          "registrationDate": "09/02/2021"
        }
      ],
      "businessLine": "",
      "companyDuration": "INDEFINIDA",
      "corporatePurpose": "Comercio al por mayor de pan y pasteles y otros productos de panadería",
      "curp": "",
      "federalEntity": "Chihuahua",
      "fme": "N-2021007002",
      "fmeStatus": "Open",
      "legalName": "AMASIJO INSUMOS",
      "legalRegime": "Sociedad por Acciones Simplificada",
      "mainPartner": "LYDIA ESPARZA VARELA",
      "municipality": "Chihuahua",
      "nationality": "Mexican",
      "personType": "Legal entity",
      "registrationBackground": "",
      "registrationDate": "09/02/2021",
      "registrationOffice": "Chihuahua",
      "rfc": "",
      "socialAddress": "COLEGIO SAN MARCOS  1631,  , MISIONES UNIVERSIDAD, CHIHUAHUA, C. P. 31124"
    },
    "documentNumber": "N-2021007002",
    "documentType": "FME"
  },
  "signature": {
    "dateTime": "June 2, 2026 5:11 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "DG5PL"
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
  "message": "documentType must be one of: [FME]"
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

- `documentNumber` debe coincidir con un registro FME existente.

Referencia Markdown en texto plano

### Endpoint

```
GET https://api.verifik.co/v2/mx/company
```

- Query params: `documentType`, `documentNumber`
