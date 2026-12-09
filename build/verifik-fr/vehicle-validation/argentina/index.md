# 🇦🇷 Argentine — véhicule

> Consultez les informations de véhicules en Argentine à partir de la plaque d'immatriculation.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/argentina/

Le service d'information véhicule en Argentine fournit des détails sur les véhicules immatriculés via leur plaque, incluant marque, modèle, année, moteur et données d'enregistrement.

### Point d'accès

```
GET https://api.verifik.co/v2/ar/vehicle
```

Consultez un véhicule argentin avec la **`plate`**. Retourne les détails et l'enregistrement pour la **vérification véhicule** et la **conformité**.

### Services véhicule associés en Argentine

- [Argentine Véhicule v3](/verifik-fr/vehicle-validation/argentina/vehicle-v3) renvoie les identifiants du véhicule, le statut de police active et les données de fiche technique lorsqu'elles sont disponibles.
- [Buenos Aires — Infractions routières](/verifik-fr/vehicle-validation/argentina/buenos-aires-traffic-infractions) vérifie les infractions routières par plaque.
- [Buenos Aires — Contrôle technique](/verifik-fr/vehicle-validation/argentina/buenos-aires-technical-inspection) consulte l'historique VTV par plaque.
- [Argentine RTO](/verifik-fr/vehicle-validation/argentina/rto) consulte les enregistrements RTO par plaque.

### En-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Content-Type  | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom    | Type   | Requis | Description                             | Exemple |
| ------ | ------ | ---- | --------------------------------------- | ------- |
| plate  | String | Oui | Format Mercosur `AA-123-BB` (envoyez `AA123BB`, sans espaces ni points). | `AA123BB` |

### Requête

#### JavaScript

```javascript
import axios from 'axios';

const options = {
  method: 'GET',
  url: 'https://api.verifik.co/v2/ar/vehicle',
  params: {plate: 'AA123BB'},
  headers: {
    Accept: 'application/json',
    Authorization: 'Bearer <your_token>'
  }
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### PHP

```php
<?php
$ch = curl_init("https://api.verifik.co/v2/ar/vehicle");
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    "Accept: application/json",
    "Authorization: Bearer " . getenv("VERIFIK_TOKEN")
]);
$query = http_build_query([
    "plate" => "AA123BB"
]);
curl_setopt($ch, CURLOPT_URL, "https://api.verifik.co/v2/ar/vehicle?".$query);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

#### Python

```python
import os, requests

url = "https://api.verifik.co/v2/ar/vehicle"
headers = {"Accept": "application/json", "Authorization": f"Bearer {os.getenv('VERIFIK_TOKEN')}"}
params = {"plate": "AA123BB"}
r = requests.get(url, headers=headers, params=params)
print(r.json())
```

### Réponse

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

## Cas d'usage

- **Assurance** : vérifier les détails du véhicule
- **Concessionnaires** : valider les informations avant achat
- **Gestion de flotte** : gérer les informations des véhicules
- **Conformité** : confirmer immatriculation et titulaire
- **Due diligence** : vérifier les informations avant transaction
