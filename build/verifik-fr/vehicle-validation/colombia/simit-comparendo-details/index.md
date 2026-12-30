# 🇨🇴 SIMIT - Détail comparendo

> Détail d'un comparendo SIMIT via GET /v2/co/simit/comparendo.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-comparendo-details/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendo`

Ce service renvoie le détail d'un comparendo SIMIT lorsque vous fournissez le document, le numéro de comparendo et l'identifiant de l'organisme de transit. Il complète l'endpoint de liste SIMIT - Amendes (GET /v2/co/simit/comparendos).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | CC, CE, PA, PPT, NIT, RC, TI. |
| `documentNumber` | `string` | Yes | — | Numéro de document sans espaces. Example: `10000001`. |
| `numeroComparendo` | `string` | Yes | — | Numéro de comparendo SIMIT. Example: `2561200100010000000001`. |
| `idOrganismoTransito` | `string` | Yes | — | Identifiant organismo de tránsito. Example: `25612100`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "10000001",
  "numeroComparendo": "2561200100010000000001",
  "idOrganismoTransito": "25612100"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "numeroComparendo": "2561200100010000000001",
    "idOrganismoTransito": "25612100",
    "direccionComparendo": "CARRERA 43A CON CALLE 10 EL POBLADO",
    "infractorComparendo": "ANDRES ACOSTA",
    "tipoVehiculo": "AUTOMOVIL",
    "servicioVehiculo": "Particular"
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
  "message": "Record not found."
}
```

### Remarques

- Pour **lister** les comparendos : [SIMIT - Amendes](/vehicle-validation/colombia/simit-fines).
- Sandbox : CC `10000001`–`10000010` ; `90040401` → 404.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendo
```

- Paramètres de requête : `documentType`, `documentNumber`, `numeroComparendo`, `idOrganismoTransito`
