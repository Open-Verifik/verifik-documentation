# 🇧🇷 Brésil — Informations véhicule

> Consultation par plaque brésilienne : attributs véhicule type registre (marque, modèle, années, VIN/châssis, codes FIPE le cas échéant) pour flottes, assurances, garanties et places de marché.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/brazil/

## Recherche d'informations véhicule

### Endpoint

```
GET https://api.verifik.co/v2/br/vehicle
```

À partir d'une **plaque** brésilienne, **Verifik** renvoie en une seule requête des données véhicule structurées pour rattacher un actif physique à des attributs vérifiés et normalisés. Elle s'adresse aux **mises en service flotte et mobilité**, **devis et sinistres d'assurance**, **finance garantie et examen des collatéraux**, et **contrôles sur marketplace ou chez le concessionnaire** lorsque la plaque est l'identifiant principal.

L'API Verifik renvoie un **enregistrement véhicule normalisé** pour cette plaque, incluant **plaque**, **marque**, **modèle**, **année modèle** et **année de fabrication**, **châssis (VIN)**, **moteur**, **couleur**, **type de carrosserie**, **carburant**, **transmission**, **portes**, **constructeur ou usine**, **codes FIPE** lorsqu'ils s'appliquent au véhicule, et **indicateurs d'irrégularités ou de restrictions** lorsqu'ils existent pour ce dossier. Utilisez-la pour confirmer que l'unité correspond à la fiche officielle avant de poursuivre.

### En-têtes

| Nom           | Valeur             |
| ------------- | ------------------ |
| Accept        | `application/json` |
| Authorization | `Bearer <token>`   |

### Paramètres

| Nom     | Type   | Requis    | Description |
| ------- | ------ | --------- | ----------- |
| `plate` | string | **Oui**   | Plaque à interroger (lettres et chiffres ; la casse est normalisée). Exemple : `PZY7H82`. |

### Requête

#### JavaScript

```javascript
import axios from "axios";

const options = {
  method: "GET",
  url: "https://api.verifik.co/v2/br/vehicle",
  params: { plate: "PZY7H82" },
  headers: {
    Accept: "application/json",
    Authorization: "Bearer <your_token>",
  },
};

try {
  const { data } = await axios.request(options);
  console.log(data);
} catch (error) {
  console.error(error);
}
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
headers = {
    "Accept": "application/json",
    "Authorization": "Bearer <your_token>",
}
conn.request("GET", "/v2/br/vehicle?plate=PZY7H82", "", headers)
res = conn.getresponse()
print(res.read().decode("utf-8"))
```

#### PHP

```php
<?php
$client = new \GuzzleHttp\Client();
$response = $client->request('GET', 'https://api.verifik.co/v2/br/vehicle', [
  'query' => ['plate' => 'PZY7H82'],
  'headers' => [
    'Accept' => 'application/json',
    'Authorization' => 'Bearer <your_token>',
  ],
]);
echo $response->getBody();
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/br/vehicle?plate=PZY7H82")!)
request.httpMethod = "GET"
request.setValue("application/json", forHTTPHeaderField: "Accept")
request.setValue("Bearer <your_token>", forHTTPHeaderField: "Authorization")
let task = URLSession.shared.dataTask(with: request) { data, _, _ in
  print(String(data: data ?? Data(), encoding: .utf8) ?? "")
}
task.resume()
```

### Réponse

#### 200

```json
{
  "data": {
    "bodyType": "AU - HATCH PEQUENO",
    "brand": "HYUNDAI",
    "chassis": "9BHBG51CAJP791679",
    "color": "BRANCA",
    "country": "Brasil",
    "denatranWarning": "",
    "doors": "0",
    "engine": "998",
    "factory": "NACIONAL",
    "fipeCodes": [],
    "fuelType": "ALCOOL / GASOLINA",
    "irregularitiesCount": 0,
    "irregularityCode": "",
    "manufacturer": "HYUNDAI",
    "model": "HYUNDAI/HB20 1.0M COMFOR",
    "modelYear": "2018",
    "plate": "PZY7H82",
    "transmission": "",
    "vehicle": "AUTOMOVEL",
    "version": "HB20",
    "yearOfManufacture": "2017"
  },
  "signature": {
    "dateTime": "June 30, 2026 3:10 PM",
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

### Champs de réponse

| Champ | Type | Description |
| ----- | ---- | ----------- |
| `bodyType` | string | Libellé du type de véhicule retourné par le registre. |
| `brand` | string | Marque du véhicule. |
| `chassis` | string | Châssis ou VIN retourné par le registre. |
| `color` | string | Couleur enregistrée du véhicule. |
| `country` | string | Pays de l'enregistrement du véhicule. |
| `denatranWarning` | string | Statut ou avis Denatran lorsqu'il est disponible ; souvent une chaîne vide. |
| `doors` | string | Capacité passagers du registre ; peut être `"0"` lorsque la source ne la fournit pas. |
| `engine` | string | Cylindrée ou référence moteur du registre. |
| `factory` | string | Origine ou région de fabrication. |
| `fipeCodes` | string[] | Codes de référence FIPE liés au véhicule lorsqu'ils sont disponibles. |
| `fuelType` | string | Type de carburant enregistré. |
| `irregularitiesCount` | number | Nombre de restrictions ou irrégularités actives trouvées. |
| `irregularityCode` | string | Libellés des restrictions actives réunis dans une chaîne ; vide lorsqu'il n'y a aucune restriction. |
| `manufacturer` | string | Nom du fabricant retourné par le registre. |
| `model` | string | Description du modèle enregistré. |
| `modelYear` | string | Année modèle. |
| `plate` | string | Plaque normalisée retournée par la requête. |
| `transmission` | string | Transmission lorsqu'elle est disponible ; les enregistrements issus de la source de registre peuvent retourner une chaîne vide. |
| `vehicle` | string | Catégorie du véhicule dans le registre. |
| `version` | string | Meilleure correspondance modèle/version FIPE lorsqu'elle est disponible. |
| `yearOfManufacture` | string | Année de fabrication. |

### Remarques

- Seul **`plate`** est obligatoire dans la chaîne de requête.
- Les enregistrements issus de la source de registre peuvent retourner **`transmission`** ou **`denatranWarning`** sous forme de chaîne vide.
- **`doors`** peut être `"0"` lorsque la source de registre ne renvoie pas la capacité passagers.
- **`fipeCodes`** peut être un tableau vide lorsqu'aucune correspondance FIPE n'existe.
- Les fournisseurs de secours peuvent retourner une couverture de champs légèrement différente lorsque la source principale ne trouve aucune donnée.
- Certains comptes activent une **fiche technique étendue par plaque** ; utilisez l'URL indiquée dans votre catalogue AppFeature lorsque cette fonctionnalité est active.
