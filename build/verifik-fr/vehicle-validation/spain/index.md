# Espagne

> Consulter les informations véhicule en Espagne par plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/spain/

### Endpoint

**GET** `https://api.verifik.co/v2/es/vehicle`

Retourne les informations d'un véhicule pour une plaque d'immatriculation espagnole, incluant des champs comme la marque, le modèle, l'année et le type de véhicule lorsqu'une correspondance existe.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque d'immatriculation à interroger (sans espaces). Example: `5684CCD`. |

### Example Query

```json
{
  "plate": "5684CCD"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "plate": "5684CCD",
    "brand": "MAKE",
    "model": "MODEL",
    "year": "2020",
    "vehicleType": "SEDAN"
  },
  "signature": {
    "dateTime": "April 8, 2026 11:00 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "VHCL1"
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
  "message": "plate format invalid."
}
```

## Cas d'usage

- **Assurance et souscription** : confirmez les attributs d'un véhicule à partir de sa plaque.
- **Places de marché et logistique** : validez les véhicules de votre flotte ou listés sur votre plateforme.
- **Conformité** : appuyez les contrôles liés aux véhicules immatriculés en Espagne.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/es/vehicle
```

- Paramètres de requête : `plate`
