# Mexique

> Vérifier les informations véhicule au Mexique par plaque d'immatriculation
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/mexico/

### Endpoint

**GET** `https://api.verifik.co/v2/mx/vehiculo/placa`

Le service Informations véhicule fournit des informations détaillées sur un véhicule au Mexique à partir de son numéro de plaque d'immatriculation. Ce service retourne notamment la marque, le modèle, l'année, le VIN et d'autres détails associés. Transmettez la plaque via le paramètre plate sur une requête GET ; les réponses contiennent…

### Headers

| Name | Value | Required |
| :--- | :--- | :--- |
| `Content-Type` | `application/json` | Yes |
| `Authorization` | `Bearer <token>` | Yes |

### Query Parameters

| Parameter | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `plate` | `string` | Yes | — | Plaque d'immatriculation à interroger. Example: `ABC1234`. |

### Example Query

```json
{
  "plate": "ABC1234"
}
```

### Sample Responses

#### 200

```json
{
  "success": true,
  "data": {
    "plate": "ABC1234",
    "make": "Nissan",
    "model": "Sentra",
    "year": "2021",
    "engine": "2.0L",
    "transmission": "CVT",
    "fuelType": "Gasoline",
    "vin": "1N4AL3AP8JC123456",
    "registrationDate": "10/08/2021",
    "status": "active",
    "owner": "Carlos Rodríguez",
    "state": "Jalisco",
    "city": "Guadalajara"
  }
}
```

#### 400

```json
{
  "success": false,
  "error": "Vehicle not found",
  "code": "VEHICLE_NOT_FOUND"
}
```

## Cas d'usage

- **Vérification d'assurance** : confirmez les détails d'un véhicule à des fins d'assurance.
- **Concessionnaires** : validez les informations d'un véhicule avant achat.
- **Gestion de flotte** : suivez les informations des véhicules de l'entreprise.
- **Forces de l'ordre** : vérifiez l'immatriculation et la propriété d'un véhicule.
- **Diligence raisonnable** : confirmez les informations d'un véhicule pour des transactions.

Référence Markdown en texte brut

### Endpoint

```
GET https://api.verifik.co/v2/mx/vehiculo/placa
```

- Paramètres de requête : `plate`
