# 🇨🇷 Costa Rica — Informations véhicule

> Consultation véhicule au Costa Rica par plaque d'immatriculation via GET /v2/cr/vehicle.
> Canonical docs: https://docs.verifik.co/verifik-fr/vehicle-validation/costa-rica/

Ce service retourne des informations détaillées sur un véhicule immatriculé au Costa Rica à partir de sa **plaque d'immatriculation**. Les données typiques incluent le propriétaire actuel, les caractéristiques du véhicule (cylindrée, valeur fiscale, poids, capacité, puissance, traction), l'historique des **infractions** et celui des **propriétaires précédents** lorsqu'ils sont exposés par la source.

Utilisez-le pour les vérifications de flotte, l'assurance et les flux de conformité.

## Référence de l'API

### Endpoint

```
https://api.verifik.co/v2/cr/vehicle
```

Envoyez une requête GET avec le paramètre **`plate`** (sans espaces ni ponctuation). Une réponse réussie inclut les données structurées du véhicule, les champs propriétaire et les tableaux d'historique lorsqu'ils sont disponibles.

### En-têtes (Headers)

| Nom            | Valeur              |
| -------------- | ------------------- |
| Accept         | `application/json`  |
| Authorization  | `Bearer <token>`    |

### Paramètres

| Nom     | Type   | Requis  | Description                                         | Exemple   |
| ------- | ------ | ------- | --------------------------------------------------- | --------- |
| `plate` | string | **Oui** | Plaque à interroger, sans espaces ni points.        | `AA123BA`  |

### Requête (Request)

#### Node.js

```javascript
import axios from "axios";

const { data } = await axios.get("https://api.verifik.co/v2/cr/vehicle", {
  params: { plate: "AA123BA" },
  headers: { Accept: "application/json", Authorization: `Bearer ${process.env.VERIFIK_TOKEN}` },
});
console.log(data);
```

#### Python

```python
import http.client

conn = http.client.HTTPSConnection("api.verifik.co")
payload = ''
headers = {}
conn.request("GET", "/v2/cr/vehicle?plate=AA123BA", payload, headers)
res = conn.getresponse()
data = res.read()
print(data.decode("utf-8"))
```

#### PHP

```php
<?php
require_once 'HTTP/Request2.php';
$request = new HTTP_Request2();
$request->setUrl('https://api.verifik.co/v2/cr/vehicle?plate=AA123BA');
$request->setMethod(HTTP_Request2::METHOD_GET);
$request->setConfig(array(
  'follow_redirects' => TRUE
));
try {
  $response = $request->send();
  if ($response->getStatus() == 200) {
    echo $response->getBody();
  }
  else {
    echo 'Unexpected HTTP status: ' . $response->getStatus() . ' ' .
    $response->getReasonPhrase();
  }
}
catch(HTTP_Request2_Exception $e) {
  echo 'Error: ' . $e->getMessage();
}
?>
```

#### Swift

```swift
var request = URLRequest(url: URL(string: "https://api.verifik.co/v2/cr/vehicle?plate=AA123BA")!,timeoutInterval: Double.infinity)
request.httpMethod = "GET"

let task = URLSession.shared.dataTask(with: request) { data, response, error in
  guard let data = data else {
    print(String(describing: error))
    return
  }
  print(String(data: data, encoding: .utf8)!)
}

task.resume()
```

### Réponse (Response)

#### 200

```json
{
  "data": {
    "currentOwner": "MARIA ELENA LOPEZ GARCIA",
    "dataVehicle": {
      "engineDisplacement": "1600",
      "estateValue": "$15000000",
      "grossWeight": "1850 kg",
      "netWeight": "1420 kg",
      "noVin": "JTD00000001",
      "occupants": "5",
      "power": "120 HP",
      "traction": "4x2"
    },
    "infractions": [],
    "ownerHistory": [
      {
        "date": "15/01/2020",
        "fullName": "MARIA ELENA LOPEZ GARCIA"
      },
      {
        "date": "10/06/2015",
        "fullName": "JOSE ANTONIO PEREZ RODRIGUEZ"
      }
    ],
    "plate": "AA123BA",
    "vehicle": "TOYOTA COROLLA XLI"
  },
  "signature": {
    "dateTime": "July 27, 2026 3:00 PM",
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

## Fonctionnalités

- **Récupération d'informations véhicule** : obtenez les détails complets depuis le registre automobile costaricien.
- **Validation de plaque** : vérifiez les plaques d'immatriculation au Costa Rica.
- **Propriétaire actuel** : récupérez les coordonnées du propriétaire actuel.
- **Caractéristiques du véhicule** : cylindrée, valeur fiscale, poids, capacité, puissance et traction.
- **Historique des infractions** : accédez à l'historique complet des infractions routières.
- **Historique des propriétaires** : consultez la liste chronologique de tous les propriétaires précédents.
- **Autorité judiciaire** : informations sur l'autorité judiciaire en charge des infractions.
- **Informations de contravention** : numéros de contravention et de dossier pour les infractions.
- **Plusieurs langages de programmation** : exemples en JavaScript, Python, PHP et Swift.
- **Données en temps réel** : informations à jour sur le véhicule.
- **Gestion d'erreurs complète** : réponses d'erreur détaillées pour chaque scénario.
- **Intégration au registre costaricien** : accès direct à la base officielle des véhicules au Costa Rica.
