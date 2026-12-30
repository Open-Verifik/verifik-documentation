# RUNT — Propriétaires du véhicule par plaque

> Consultez un véhicule colombien et ses historiques de propriété uniquement avec la plaque.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/colombia/runt-vehicle-owners/

### Endpoint

**GET** `https://api.verifik.co/v2/co/runt/propietarios`

La réponse contient plate, brand, line, model et un tableau owners avec l’identité, la période de propriété, le financement, le gage et l’immatriculation lorsqu’ils sont disponibles. GET /v2/co/runt/vehiculo/owners est un alias historique du même handler ; les nouvelles intégrations doivent utiliser propietarios.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Accept` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | No | — | Plaque colombienne composée de 5 à 9 caractères alphanumériques. Example: `CRL299`. |

### Example Query

```json
{
  "plate": "CRL299"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "CRL299",
    "brand": "CHEVROLET",
    "line": "CRUZE",
    "model": "2012",
    "owners": [
      {
        "documentIssueDate": null,
        "documentNumber": "********",
        "documentType": "CC",
        "entity": "ENTITE FINANCIERE",
        "financingTime": 42.03,
        "financingType": "Prenda",
        "firstName": "PROPRIETAIRE",
        "fullName": "PROPRIETAIRE EXEMPLE",
        "lastName": "EXEMPLE",
        "ownerId": 10000001,
        "ownershipDuration": {
          "days": 23,
          "months": 6,
          "years": 8
        },
        "ownershipEndDate": "2020-02-13T05:00:00.000+0000",
        "ownershipStartDate": "2011-07-21T05:00:00.000+0000",
        "pledge": "Prenda levantada",
        "registraduriaStatus": null,
        "vehicleRegistryNumber": "15514772"
      }
    ]
  },
  "signature": {
    "dateTime": "September 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "ABCDE"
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
  "message": "missing plate"
}
```

#### 403 Forbidden

```json
{
  "code": "FORBIDDEN",
  "reason": "subscription_required",
  "message": "This premium endpoint requires an active Verifik subscription, starting with the Basic plan at USD 129/month, and access approval from Verifik. Subscribe at https://ai.verifik.co and request activation with a support ticket."
}
```

Consultez les données de base d’un véhicule colombien et ses historiques de propriété uniquement avec sa plaque. Ce service convient à la vérification de propriété, à l’intégration et aux contrôles préalables.

### Remarques

- Le code AppFeature est **`colombia_api_runt_owners`**.
- Utilisez **`CRL299`** dans le sandbox.
- Les propriétés d’un propriétaire peuvent être `null` et `owners` peut contenir plusieurs historiques.
- **`GET /v2/co/runt/vehiculo/owners`** est un alias historique du même endpoint ; il ne change ni le résultat ni la facturation.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/co/runt/propietarios
```

- Paramètres de requête : `plate`
