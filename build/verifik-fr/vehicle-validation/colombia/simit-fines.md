# SIMIT - Amendes

> Service d'amendes et de contraventions routières SIMIT
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/simit-fines/

### Endpoint

**GET** `https://api.verifik.co/v2/co/simit/comparendos`

Le service Contraventions routières fournit des informations détaillées sur les contraventions associées à un véhicule en Colombie. En saisissant le numéro de plaque, vous accédez à des détails complets sur chaque contravention : statut, date, lieu et type d'infraction.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `documentType` | `string` | Yes | — | Type de document. Valeurs autorisées : CC, PA, CE, TI, RC. |
| `documentNumber` | `string` | Yes | — | Numéro de document à interroger, sans espaces ni points. Example: `123456789`. |

### Example Query

```json
{
  "documentType": "CC",
  "documentNumber": "123456789"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "comparendos": [
      {
        "tipovehiculo": "AUTOMOVIL",
        "estadoComparendo": "Pendiente",
        "fechaComparendo": "2016/02/23",
        "fotodeteccion": false,
        "NúmeroComparendo": "2561200100015264662173",
        "placavehiculo": "AAA123",
        "secretariaComparendo": "Ricaurte",
        "total": 344730,
        "idOrganismoTransito": "25612123",
        "codigoInfraccion": "C35",
        "descripcionInfraccion": "No realizar la revisión técnico-mecánica en el plazo legal establecido o cuando el vehiculo no se encuentre en adecuadas condiciones técnico-mecánicas o de emisión de gases, aun cuando porte los certificados correspondientes.",
        "direccionComparendo": "CARRERA 9 CON CALLE 10 AGUA DE DIOS",
        "infractorComparendo": "CAR BER",
        "serviciovehiculo": "Particular"
      }
    ]
  },
  "signature": {
    "message": "Certified by Verifik.co",
    "dateTime": "February 13, 2023 6:17 AM"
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

#### 409

```json
{
  "code": "MissingParameter",
  "message": "missing documentType. missing documentNumber"
}
```

### Remarques

- SIMIT est le système intégré d'infractions routières de la Colombie.
- « Comparendo » est le terme espagnol pour contravention.
- Les amendes sont exprimées en pesos colombiens (COP).
- Le statut « Pendiente » indique que la contravention est en attente de paiement.
- Les infractions détectées par photo sont signalées avec `fotodeteccion: true`.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/simit/comparendos
```

- Paramètres de requête : `documentType`, `documentNumber`
