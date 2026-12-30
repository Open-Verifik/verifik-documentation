# 🇺🇸 États-Unis - Véhicule par VIN

> Validation de véhicules américains par VIN à 17 caractères (décodage NHTSA)
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/united-states/vehicle-by-vin/

### Endpoint

**GET** `https://api.verifik.co/v2/usa/vehicle-by-vin`

Décodez un véhicule américain par VIN avec le paramètre de requête vin (exactement 17 caractères).

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `vin` | `string` | Yes | — | VIN à 17 caractères (lettres et chiffres, sans espaces). Example: `1G3AK47A7CM535209`. |

### Example Query

```json
{
  "vin": "1G3AK47A7CM535209"
}
```

### Sample Responses

#### 200

```json
{
  "data": {
    "make": "OLDSMOBILE",
    "model": "Cutlass",
    "modelYear": "1982",
    "vehicleType": "PASSENGER CAR",
    "vin": "1G3AK47A7CM535209"
  },
  "signature": {
    "dateTime": "October 10, 2025 7:10 PM",
    "message": "Certified by Verifik.co"
  },
  "id": "KFOFL"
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
  "message": "Validation error message for VIN."
}
```

#### 500

```json
{
  "code": "InternalServerError",
  "message": "Server error."
}
```

Ce service décode un **numéro d'identification de véhicule (VIN) à 17 caractères** pour un véhicule du marché américain et renvoie des attributs structurés (marque, modèle, année-modèle, moteur, type de carrosserie et champs associés) issus de données de type NHTSA VPIC.

## Fonctionnalités

- **Décodage du VIN** : validation et décodage d'un VIN à 17 caractères
- **Données conformes à la NHTSA** : champs techniques et descriptifs structurés lorsqu'ils sont disponibles
- **Cohérence avec la recherche par plaque** : même structure d'objet véhicule normalisé que l'endpoint américain par plaque, le cas échéant

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/usa/vehicle-by-vin
```

- Paramètres de requête : `vin`
