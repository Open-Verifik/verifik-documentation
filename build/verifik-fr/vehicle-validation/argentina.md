# 🇦🇷 Argentine — véhicule

> Consultez les informations de véhicules en Argentine à partir de la plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/argentina/

### Endpoint

**GET** `https://api.verifik.co/v2/ar/vehicle`

Consultez un véhicule argentin avec la plate. Retourne les détails et l'enregistrement pour la vérification véhicule et la conformité.

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `String` | Yes | — | Format Mercosur AA-123-BB (envoyez AA123BB, sans espaces ni points). |

### Example Query

```json
{
  "plate": "AA123BB"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "brand": "HERMANN",
    "codeRegistrySectional": "2097",
    "isPlateMercosur": "true",
    "model": "FURGON",
    "plate": "AA123BB",
    "recordAddress": "AV. CORRIENTES 2063  PISO: 1 DPTO: 35",
    "registrationDenomination": "CAPITAL FEDERAL N° 097",
    "registrationLocality": "CABA",
    "registrationProvince": "",
    "type": "MOTOVEHICULO",
    "version": "S.FP.3E.98 2+1",
    "year": "2021"
  },
  "signature": {
    "dateTime": "October 10, 2025 6:21 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "2SJOD"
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
  "message": "missing plate\n"
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Le service d'information véhicule en Argentine fournit des détails sur les véhicules immatriculés via leur plaque, incluant marque, modèle, année, moteur et données d'enregistrement.

### Services véhicule associés en Argentine

- [Argentine Véhicule v3](/verifik-fr/vehicle-validation/argentina/vehicle-v3) renvoie les identifiants du véhicule, le statut de police active et les données de fiche technique lorsqu'elles sont disponibles.
- [Buenos Aires — Infractions routières](/verifik-fr/vehicle-validation/argentina/buenos-aires-traffic-infractions) vérifie les infractions routières par plaque.
- [Buenos Aires — Contrôle technique](/verifik-fr/vehicle-validation/argentina/buenos-aires-technical-inspection) consulte l'historique VTV par plaque.
- [Argentine RTO](/verifik-fr/vehicle-validation/argentina/rto) consulte les enregistrements RTO par plaque.

## Cas d'usage

- **Assurance** : vérifier les détails du véhicule
- **Concessionnaires** : valider les informations avant achat
- **Gestion de flotte** : gérer les informations des véhicules
- **Conformité** : confirmer immatriculation et titulaire
- **Due diligence** : vérifier les informations avant transaction

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/ar/vehicle
```

- Paramètres de requête : `plate`
